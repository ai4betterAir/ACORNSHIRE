(()=>{var Uo=[{track:0,title:"Beacon relay",laps:4,place:3,weather:"Clear",front:"Rain",time:"Day",finish:"Sunset"},{track:9,title:"Autumn ascent",laps:4,place:3,weather:"Mist",front:"Clear",time:"Day",finish:"Sunset"},{track:10,title:"Redgum marathon",laps:5,place:2,weather:"Clear",front:"Dust",time:"Sunset",finish:"Night"},{track:11,title:"Harbour six",laps:6,place:1,weather:"Clear",front:"Rain",time:"Sunset",finish:"Night"}].map((i,t)=>({...i,id:-2-t,goal:(i.place===1?"Win":i.place===2?"Top two":"Podium")+" \xB7 1 pit stop"})),gr=i=>Uo[-2-i],iu=i=>[0,10,7,5,3][i]||0;function su(i,t,e,n){if(!gr(t)||!n.done||!n.pit?.stops)return!1;let s=-t-2;return i[s]=Math.max(i[s],iu(e)),e<=gr(t).place}function ol(i){return Uo.every((t,e)=>i[e]>=iu(t.place))}var Lo=i=>(i=Math.max(0,Math.min(1,i)),i*i*(3-2*i));function al(i,t,e){let n=i.front==="Rain",s=Lo((t-14)/14)*(1-Lo((t-i.laps*21)/22)),r={},o=e[i.weather],a=e[i.front];for(let c in o)r[c]=o[c]+(a[c]-o[c])*s;r.rain=n?s:0,r.dust=i.front==="Dust"?s:0;let l=Lo(t/(i.laps*29));return{mix:s,road:r,sun:l,rain:r.rain,weather:s>.5?i.front:i.weather,time:l>.63?i.finish:i.time,event:i}}function cl(){return{stops:0,phase:"road",remaining:0,target:0,wear:0,tyre:"Road",choice:"Auto",exit:0}}function ll(i,t,e,n=0){let s=i.pit;if(!s||s.phase!=="road"||i.done)return!1;let r=t*(Math.floor((i.d+165+n*8)/t)+1);return r>=e?!1:(s.target=r-29-n*8,s.phase="booked",!0)}function ru(i,t,e){let n=i.pit;if(!n||i.done)return!1;if(n.exit=Math.max(0,n.exit-e),n.phase==="road"||n.phase==="booked"){if(n.wear=Math.min(1,n.wear+i.v*e*(1+.9*i.slip+(i.brake?.45:0))/12500),n.phase==="road"||n.target-i.d>126)return!1;n.phase="in",n.v=i.v,n.x=i.x,n.distance=n.target-i.d,n.duration=2*n.distance/Math.max(14,i.v),n.clock=0,i.accel=0,i.boost=i.hit=i.turn=i.dx=i.slip=i.contact=0,i.gear.yaw=i.gear.rate=i.gear.pressure=i.gear.chain=0,i.gear.sliding=!1}if(n.phase==="in"){n.clock+=e;let s=Math.min(1,n.clock/n.duration);return i.x=n.x+(4.64-n.x)*Lo(s*1.42),i.v=Math.max(14,n.v)*(1-s),i.brake=!0,i.throttle=0,i.d=n.target-n.distance*(1-s)**2,s>=1&&(n.phase="service",n.remaining=5,n.fit=n.choice==="Auto"?t.rain>.35||t.grip<=.75?"Wet":"Road":n.choice),!0}return n.remaining=Math.max(0,n.remaining-e),n.remaining||(n.phase="road",n.exit=2,n.stops++,n.wear=0,n.tyre=n.fit,i.gear.damage=0,i.gear.panels.fill(0),i.gear.shock=0,i.tyres.temperature=55,i.tyres.rotor=75,i.tyres.fade=0,i.tyres.ratio=1,i.brake=!1,i.accel=0),!0}function ou(i,t){let e=i.pit;if(!e)return 1;let n=t.rain??(t.grip<=.75?1:0);return(1-.165*e.wear**1.6)*(e.tyre==="Wet"?.93+.185*n:1-.038*n)}var X0=new Set([2,5,8,11]),q0=new Set([1,4,7,10]);function au(){return{temperature:46,rotor:40,grip:1,fade:0,water:0,downforce:0,ratio:1,shift:0}}var xr=(i,t,e)=>Math.max(t,Math.min(e,i));function cu(i,t,e,n,s){let r=i.tyres,o=X0.has(i.car),a=q0.has(i.car),l=t.rain!=null?t.rain>.4:t.grip<.75,c=t.dust!=null?t.dust>.55:t.grip>.8&&t.grip<.85,h=i.v,u=h*h,m=Math.min(1.4,Math.abs(e*u+1.5*i.dx)/25),d=i.brake?Math.min(1,h/15):0,x=(d*.84+m*.78+Math.min(1,i.slip)*2.2+.29*i.throttle)*Math.min(1,h/19),g=l?15:c?31:21,p=(.013+26e-5*h)*(l?1.8:1);r.temperature=xr(r.temperature+n*(x*2.37-(r.temperature-g)*p),g,127),r.rotor=xr(r.rotor+n*(d*h*3.2-(r.rotor-g)*(.059+h*.002)*(l?1.37:1)),g,821),r.fade=xr((r.rotor-(o?520:382))/790,0,.24);let f=o?74:a?54:64,M=xr(Math.abs(r.temperature-f)-13,0,69)*.0019;r.downforce=u*(o?3e-5:a?6e-6:16e-6),r.water=l?xr((h-23)/42,0,1)*(Math.abs(i.x)>5.12?.138:.043)*(a?.65:1):0,r.grip=1-M-r.water+r.downforce+(c&&a?.042:0),r.grip*=ou(i,t);let y=[.205,.352,.51,.68,.843,1.12].findIndex(v=>h<=s*v),_=y<0?6:y+1;r.shift=Math.max(0,r.shift-n),_>r.ratio&&i.throttle>.4&&(r.shift=o?.046:.092),r.ratio=_}var ys=(i,t,e)=>Math.min(e,Math.max(t,i));function lu(){return{yaw:0,rate:0,pressure:0,sliding:!1,chain:0,best:0,damage:0,shock:0,zone:0,panels:[0,0,0,0],heat:0,rearSlipDistance:0}}function hu(i,t,e,n,s,r){let o=i.gear;o.shock=Math.max(0,o.shock-s*2.2);let a=ys((i.v-9)/14,0,1),l=t.drift&&!i.brake&&!i.hit?a:0;o.pressure+=(l-o.pressure)*(1-Math.exp(-s*(l?11:5.8*n))),o.pressure<.001&&(o.pressure=0);let c=ys(i.turn+e*i.v*i.v*.023,-1,1),h=c*o.yaw<0,u=h?0:ys(c*o.pressure*(.44+.13/n)*2.78/r,-.62,.62),m=6.7*n+(h?5:0);return o.rate+=((u-o.yaw)*m*m-1.64*m*o.rate)*s,o.yaw=ys(o.yaw+o.rate*s,-.64,.64),Math.abs(o.rate)+Math.abs(o.yaw)<1e-4&&!o.pressure&&(o.yaw=o.rate=0),o.sliding=Math.abs(o.yaw)>.115&&i.v>11&&!i.hit&&!i.contact,o.sliding?(o.chain+=i.v*s,o.best=Math.max(o.best,o.chain)):o.chain=0,o.heat+=s*((i.brake?1.15:0)+o.pressure*.68-o.heat*.63),o.heat=ys(o.heat,0,1),o.rearSlipDistance+=i.v*s*o.pressure*(t.gas?-.48:.84),Math.max(o.pressure*.73,Math.abs(o.yaw)*1.48)}function No(i,t,e){if(!i.gear||e<=1.5||i.done)return;let n=i.gear,s=ys((e-1.5)*.052,.05,.68);n.shock=Math.min(1,s*1.8),n.zone=t,n.panels[t]+=s*(1-n.panels[t]),n.damage=Math.min(1,n.panels.reduce((r,o)=>r+o,0)*.7),n.rate*=.35,n.yaw*=.68,n.chain=0,n.sliding=!1}var _r=[[2.81,.96,13,1430,4.54],[2.52,.94,12,1200,4.06],[2.81,.99,16,1110,4.86],[2.68,.95,14,1230,4.4],[3.06,.99,10,2190,4.98],[2.86,1,18,980,4.65],[2.77,.97,12,1620,4.67],[2.68,.94,11,1505,4.49],[2.93,1,17,1040,4.88],[2.79,.97,13.6,1485,4.78],[2.64,.96,11.4,1700,4.38],[2.94,1.03,18.6,1025,4.99]],yn=(i,t,e)=>Math.min(e,Math.max(t,i));function uu(){return{pitch:0,roll:0,heave:0,load:1,stroke:[0,0,0,0],velocity:[0,0,0,0],road:[0,0,0,0],yaw:0,yawRate:0}}function fu(i,t,e,n=0){let[s,r,o]=_r[i.car],a=i.suspension,l=i.v,c=yn(i.accel,-22,21),h=yn(t*l*l+1.3*i.dx,-32,32),u=13/o,m=yn(n*l*l,-6,6),d=0,x=0,g=0,p=0;for(let f=0;f<4;f++){let M=f%2?1:-1,y=f<2?-1:1,_=i.d-y*s/2,v=yn((Math.abs(i.x+M*r)-6.17)*5,0,1),b=.003*Math.sin(_*1.14+M)+v*(.058+.025*Math.cos(Math.PI*_));a.road[f]=b;let E=b+u*(M*h*.00155-y*c*.0022-m*.004)-a.stroke[f],S=o*o*E-1.43*o*a.velocity[f];a.velocity[f]+=S*e;let T=a.stroke[f]=yn(a.stroke[f]+a.velocity[f]*e,-.107,.122);x+=M*T,g-=y*T,d+=T,p+=Math.max(0,T-b-.024)}a.roll=x/(4*r),a.pitch=g/(2*s),a.heave=d/4,a.load=yn(1+m*.019-p*.46-.35*Math.abs(a.roll),.79,1.09),a.yawRate+=(-97*a.yaw-13*a.yawRate)*e,a.yaw=yn(a.yaw+a.yawRate*e,-.115,.115)}function du(i,t,e){for(let n=0;n<i.length;n++)for(let s=n+1;s<i.length;s++){let r=i[n],o=i[s];if(r.done||o.done)continue;let a=o.d-r.d-Math.round((o.d-r.d)/t)*t;if(Math.abs(a)>5.8)continue;let l=o.x-r.x,c=_r[r.car],h=_r[o.car],u=c[1]+h[1]+.13,m=(c[4]+h[4])*.5,d=u-Math.abs(l),x=m-Math.abs(a),g=Math.sign(l)||1,p=Math.sign(a)||1,f=(r.v-o.v)*p;if(d<=0||x+Math.max(0,f*e)<=0)continue;let M=h[3]/(c[3]+h[3]),y=1-M,_=x>d,v;if(_){let b=Math.max(0,(r.dx-o.dx)*g),w=b*1.18;r.dx-=g*w*M,o.dx+=g*w*y;let E=Math.min(.32,d+.012);r.x=yn(r.x-g*E*M,-5.8,5.8),o.x=yn(o.x+g*E*y,-5.8,5.8);let S=Math.min(1.8,b*.28);r.v=Math.max(0,r.v-S*M),o.v=Math.max(0,o.v-S*y),v=b}else{if(f<=0)continue;let b=f*1.14;r.v=yn(r.v-p*b*M,0,65),o.v=yn(o.v+p*b*y,0,65);let w=yn(l*f*.17,-3.8,3.8);r.dx-=w*M,o.dx+=w*y,v=f}if(v>1.1)for(let b of[r,o]){if(b.contact<=0){b.contacts++;let E=b===r?1:-1;No(b,_?g*E>0?3:2:p*E>0?0:1,v)}b.contact=.39;let w=yn(v*.135,0,1.65);b.suspension.yawRate+=(b===r?-1:1)*g*p*w,v>5&&(b.boost=0)}}}var Mn=[{name:"Lighthouse Loop",scene:"bay",length:1200,tag:"Coastal bends",points:[[0,0,0],[0,0,-95],[45,3,-166],[153,8,-169],[208,10,-84],[302,5,-59],[360,2,18],[307,0,95],[207,1,99],[114,4,163],[14,2,114]]},{name:"Alpine Crest",scene:"alps",length:1400,tag:"Mountain switchbacks",points:[[0,1,0],[12,6,-97],[80,14,-159],[152,19,-126],[157,14,-44],[234,9,-39],[293,13,-116],[361,15,-95],[370,9,12],[301,4,85],[218,1,92],[138,2,48],[62,0,103],[4,0,75]]},{name:"Copper Canyon",scene:"mesa",length:1600,tag:"Sweeping desert turns",points:[[0,0,0],[-54,3,-123],[-9,6,-196],[104,3,-173],[199,2,-206],[261,6,-158],[217,11,-47],[275,12,15],[373,8,25],[388,3,104],[298,0,173],[162,5,189],[47,7,147],[41,4,67]]},{name:"Midnight Quay",scene:"night",length:1800,tag:"City lights and chicanes",points:[[0,0,0],[0,0,-132],[50,2,-182],[212,2,-182],[265,1,-126],[240,0,-48],[289,1,0],[405,5,0],[457,4,54],[450,0,161],[380,0,206],[300,1,145],[221,0,148],[151,1,205],[55,0,205],[0,0,149],[51,2,78]]},{name:"Skyspan Bay",scene:"span",biome:0,length:1680,tag:"Cable bridges and marinas",points:[[0,2,0],[0,5,-175],[37,5,-260],[155,1,-284],[225,0,-208],[306,2,-163],[415,4,-202],[502,7,-127],[488,5,-7],[396,4,53],[222,4,53],[147,0,126],[44,1,116],[0,2,62]]},{name:"Cedar Pass",scene:"cedar",biome:1,length:1840,tag:"Forest climbs and galleries",points:[[0,1,0],[0,10,-146],[55,17,-214],[145,24,-189],[172,27,-93],[220,23,-32],[308,17,-82],[360,15,-195],[444,9,-205],[508,4,-127],[486,1,-15],[394,6,81],[284,12,92],[196,9,167],[111,4,149],[48,2,84]]},{name:"Sunstone Circuit",scene:"sunstone",biome:2,length:1960,tag:"Pit straight and desert esses",points:[[0,0,0],[0,0,-212],[64,3,-283],[205,5,-272],[266,10,-192],[358,15,-178],[439,11,-247],[536,8,-207],[594,5,-98],[564,1,66],[480,4,124],[400,5,74],[332,2,13],[194,0,61],[75,0,123],[0,0,76]]},{name:"Prism Marina",scene:"prism",biome:3,length:2040,tag:"Illuminated waterfront",points:[[0,3,0],[0,3,-183],[69,3,-257],[162,4,-231],[237,6,-123],[356,2,-116],[440,3,-215],[562,3,-184],[615,1,-90],[592,2,38],[518,5,87],[387,5,92],[286,2,173],[200,2,162],[154,2,80],[60,3,80]]},{name:"Chalkwater Run",scene:"chalk",biome:0,expanse:!0,length:1880,tag:"Sea arches and sailboats",gaps:[[40,287],[807,955],[1492,1646]],points:[[0,0,0],[0,0,-163],[68,1,-242],[187,2,-220],[256,6,-145],[354,8,-155],[475,3,-239],[579,1,-212],[602,0,-110],[487,2,-20],[427,6,89],[331,8,100],[230,3,32],[117,1,90],[21,0,72]]},{name:"Emberleaf Ridge",scene:"ember",biome:1,expanse:!0,length:2090,tag:"Autumn climbs and timber spans",gaps:[[321,448],[1120,1230],[1694,1804]],points:[[0,4,0],[0,9,-187],[61,20,-270],[148,25,-222],[189,22,-102],[254,17,-62],[330,16,-115],[396,24,-270],[491,29,-283],[562,23,-180],[533,17,-48],[577,13,68],[484,8,173],[350,4,152],[229,2,80],[95,1,149],[11,3,96]]},{name:"Redgum Range",scene:"redgum",biome:2,expanse:!0,length:2210,tag:"Radio dishes and fast sweepers",gaps:[[485,607],[1296,1406]],points:[[0,1,0],[0,2,-230],[89,3,-336],[237,10,-322],[327,13,-224],[425,5,-239],[564,3,-339],[692,6,-250],[661,10,-102],[522,5,-28],[524,3,105],[414,7,185],[293,9,109],[195,5,50],[83,3,114],[11,2,71]]},{name:"Docklight GP",scene:"dock",biome:3,expanse:!0,length:2380,tag:"Freight cranes and floodlights",gaps:[[57,268],[891,1026],[1728,1962]],points:[[0,0,0],[0,0,-219],[79,1,-309],[259,1,-324],[351,3,-207],[473,2,-186],[579,1,-284],[732,0,-272],[797,0,-149],[744,2,-35],[601,2,-9],[539,3,71],[419,2,169],[263,0,150],[144,0,226],[34,0,176]]}],hl=[["Wheels","Factory","Graphite","Bronze","Champion gold","Silver","Glacier blue","Crimson","Emerald","Copper rose","Polar white","Burnished brass","Obsidian"],["Stripes","Factory","Clean","Ice white","Sunset","Ocean","Ember","Crown gold","Circuit checks","Aurora","Sunflare","Diamond twin"],["Rear aero","Factory","Carbon lip","Race wing","Twin wing"],["Lights","Clear","Ice blue","Amber","Violet","Mint","Rose","Lemon","Apricot","Arctic"],["Trim","Standard","Tow loops","Rally lamps","Carbon fins","Aero fences","Pod lamps"],["Spokes","Original","Six spoke","Cross mesh","Turbine","Star ten","Split eight","Fan sixteen"]],pu={9:["Roof panel","Obsidian","Body colour","Champagne"],10:["Expedition","Roof lights","Twin rails","Smooth"],11:["Engine cover","Louvres","Painted vents","Glass"],6:["Roof","Body colour","Black lacquer","Ivory"],7:["Roof rack","Rails","Touring basket","Clean"],8:["Dorsal fin","Carbon","Body colour","Smooth"],1:["Roof","Rally scoop","Smooth","Painted scoop"],2:["Accents","Sunburst","Ice white","Copper"],3:["Seats","Caramel","Espresso","Ivory"]};function Bo(i){return pu[i]?[...hl,pu[i]]:hl}var Y0=[[0,2],[3,2],[2,2],[1,2],[4,2],[3,3],[4,3],[0,3],[0,5],[1,4],[3,4],[0,6],[1,5],[3,5],[0,7],[1,6],[5,4],[0,8],[4,4],[1,7],[3,6],[4,5],[0,9],[1,8],[0,10],[3,7],[5,5],[1,9],[0,11],[3,8],[5,6],[1,10]],Zn=[{track:0,laps:1,title:"First flag",goal:"Finish one lap"},{track:1,laps:1,title:"Peak boost",goal:"Hit one boost strip",boosts:1},{track:2,laps:1,title:"Desert sprint",goal:"Finish within 49 seconds",limit:49},{track:3,laps:1,title:"City podium",goal:"Finish in the top three",place:3},{track:0,laps:2,title:"Clean coast",goal:"Hit the rails at most twice",hits:2},{track:1,laps:2,title:"Summit run",goal:"Collect four boosts",boosts:4},{track:2,laps:2,title:"Copper chase",goal:"Finish in the top two",place:2},{track:3,laps:2,title:"Harbour final",goal:"Win the night race",place:1},{track:0,laps:1,title:"Coastal shower",weather:"Rain",time:"Day",goal:"Finish with no rail hits",hits:0},{track:1,laps:2,title:"Cloud line",weather:"Mist",time:"Day",goal:"Set a lap under 36 s",fast:36},{track:2,laps:2,title:"Dust runner",weather:"Dust",time:"Sunset",goal:"Reach 185 km/h and finish",peak:185},{track:3,laps:2,title:"Neon spray",weather:"Rain",time:"Night",goal:"Top three with four boosts",place:3,boosts:4},{track:0,laps:3,title:"Golden hour",weather:"Clear",time:"Sunset",goal:"Three laps within 88 s",limit:88},{track:1,laps:3,title:"Mountain storm",weather:"Rain",time:"Day",goal:"Six boosts, at most four hits",boosts:6,hits:4},{track:2,laps:3,title:"Canyon rally",weather:"Dust",time:"Day",goal:"Top two and a lap under 43 s",place:2,fast:43},{track:3,laps:3,title:"Midnight crown",weather:"Rain",time:"Night",goal:"Win \xB7 6 boosts \xB7 max 3 hits",place:1,boosts:6,hits:3},{track:4,title:"Bridge sprint",weather:"Clear",time:"Day",laps:2,goal:"Top three \xB7 195 km/h",place:3,peak:195},{track:5,title:"Forest ascent",weather:"Clear",time:"Day",laps:2,goal:"Two laps \xB7 max one rail hit",hits:1},{track:6,title:"Slipstream cup",weather:"Clear",time:"Sunset",laps:2,goal:"Top two \xB7 6 boosts",place:2,boosts:6},{track:7,title:"Prism pursuit",weather:"Clear",time:"Night",laps:2,goal:"Podium \xB7 lap under 48 s",place:3,fast:48},{track:4,title:"Crosswind",weather:"Rain",time:"Sunset",laps:3,goal:"At least 2 boosts each lap",each:2},{track:5,title:"Cloud forest",weather:"Mist",time:"Day",laps:3,goal:"Top two \xB7 max 3 rail hits",place:2,hits:3},{track:6,title:"Dust endurance",weather:"Dust",time:"Day",laps:3,goal:"Beat 143 s \xB7 8 boosts",limit:143,boosts:8},{track:7,title:"Marina masters",weather:"Rain",time:"Night",laps:3,goal:"Win \xB7 8 boosts \xB7 max 3 hits",place:1,boosts:8,hits:3},{track:8,title:"Cliff sprint",weather:"Clear",time:"Day",laps:2,goal:"Podium \xB7 4 boosts",place:3,boosts:4},{track:9,title:"Copper leaves",weather:"Clear",time:"Day",laps:2,goal:"Lap under 55 s \xB7 max 2 hits",fast:55,hits:2},{track:10,title:"Signal chase",weather:"Clear",time:"Sunset",laps:2,goal:"Reach 210 km/h \xB7 top two",peak:210,place:2},{track:11,title:"Freight lights",weather:"Clear",time:"Night",laps:2,goal:"Top two \xB7 3 boosts per lap",place:2,each:3},{track:8,title:"Rising tide",weather:"Rain",time:"Day",laps:3,goal:"Podium \xB7 no rail hits",place:3,hits:0},{track:9,title:"Ridge pursuit",weather:"Mist",time:"Day",laps:3,goal:"Top two \xB7 lap under 53 s",place:2,fast:53},{track:10,title:"Red horizon",weather:"Dust",time:"Day",laps:3,goal:"Beat 160 s \xB7 3 boosts per lap",limit:160,each:3},{track:11,title:"Docklight crown",weather:"Rain",time:"Night",laps:3,goal:"Win \xB7 10 boosts \xB7 max 2 hits",place:1,boosts:10,hits:2}];function mu(i,t,e){return t.done>0&&(!i.each||t.lapBoosts?.length===i.laps&&t.lapBoosts.every(n=>n>=i.each))&&e<=(i.place??4)&&t.done<=(i.limit??1/0)&&t.boosts>=(i.boosts??0)&&t.hits<=(i.hits??1/0)&&(!i.fast||t.fastest<i.fast)&&(!i.peak||t.peak>=i.peak)}function vr(i,t){if(i===6||t<2||i===0&&t===4)return 0;if(i===5&&t<4)return t===2?2:5;let e=Y0.findIndex(([n,s])=>i===n&&t===s);return e<0?i===1?3:6:e+1}function gu(i){let t=[];return hl.forEach(([e,...n],s)=>n.forEach((r,o)=>{i>0&&vr(s,o)===i&&t.push(e.toLowerCase()+" \xB7 "+r)})),t.join(" and ")}function ul(i,t,e){let n=[];return i.each&&n.push(t.lapBoosts.some(s=>s<i.each)?"Lap target missed":"Lap boosts "+(t.boosts-t.lastBoosts)+"/"+i.each),i.place&&n.push(i.place===1?"Win":"Top "+i.place),i.boosts&&n.push("Boosts "+t.boosts+"/"+i.boosts),i.hits===0?n.push(t.hits?"Rail touched":"Keep clear of rails"):i.hits!=null&&n.push("Hits "+t.hits+"/"+i.hits),i.peak&&n.push("Peak "+t.peak+"/"+i.peak+" km/h"),i.fast&&n.push("Lap "+(Number.isFinite(t.fastest)?t.fastest.toFixed(2):"\u2013")+" / "+i.fast+" s"),i.limit&&n.push(Math.max(0,i.limit-Math.max(0,e)).toFixed(1)+" s left"),n.join(" \xB7 ")||i.goal}function fl(i,t,e,n){return n>=0?"cup-"+n:i+"-"+t+(e==="Clear"?"":"-"+e)}function xu(i){let t={completed:0,times:{},drivers:[]},e={};try{e=JSON.parse(i)||{}}catch{}Number.isInteger(e.completed)&&e.completed>=0&&e.completed<=Zn.length&&(t.completed=e.completed),t.endurance=Array.from({length:4},(r,o)=>[3,5,7,10].includes(e.endurance?.[o])?e.endurance[o]:0);for(let[r,o]of Object.entries(e.times||{}))/^(?:(?:[0-9]|1[01])-[12](?:-Rain|-Dust|-Mist)?|endurance-[0-3]|cup-(?:[0-9]|[12][0-9]|3[01]))$/.test(r)&&Number.isFinite(o)&&o>0&&(t.times[r]=o);let n=r=>Number.isInteger(r)&&r>=0&&r<Fo.length;function s(r,o){return{color:n(r?.color)?r.color:Fo[o],kit:Bo(o).map((a,l)=>{let c=r?.kit?.[l];return Number.isInteger(c)&&c>=0&&c<a.length-1&&vr(l,c)<=t.completed?c:0})}}for(let r=0;r<2;r++){let o=e.drivers?.[r],a=n(o?.car)?o.car:r,l={};for(let c=0;c<Fo.length;c++)c!==a&&o?.setups?.[c]&&(l[c]=s(o.setups[c],c));t.drivers.push({car:a,...s(o,a),setups:l})}return t}var Fo=[0,1,2,5,3,4,6,7,8,9,10,11];function dl(i){return{color:Fo[i],kit:Bo(i).map(()=>0)}}function _u(i,t){i.car!==t&&(i.setups[i.car]={color:i.color,kit:i.kit},Object.assign(i,{car:t},i.setups[t]??dl(t)),delete i.setups[t])}var Je=[{name:"Marlin GT",type:"All-round coup\xE9",max:53,acc:11,grip:1.02},{name:"Kestrel R",type:"Agile rally hatch",max:49,acc:13,grip:1.22},{name:"Skyrill S",type:"Long-tail racer",max:57,acc:9,grip:.88},{name:"Solara RS",type:"Open speedster",max:54,acc:12,grip:1.08},{name:"Ridgeline X",type:"4\xD74 rally truck",max:48,acc:14,grip:1.31},{name:"Vortex P1",type:"Track prototype",max:60,acc:8,grip:.93},{name:"Sable V8",type:"Heritage fastback",max:56,acc:11.5,grip:.97},{name:"Tern XR",type:"Rally estate",max:51,acc:13.4,grip:1.24},{name:"Lucent LM",type:"Endurance prototype",max:61,acc:8.8,grip:.95},{name:"Brisa GT",type:"Grand tourer",max:58,acc:10.8,grip:1.06},{name:"Torren RX",type:"All-terrain rally",max:52,acc:13.6,grip:1.19},{name:"Velune X",type:"Ground-effect racer",max:63,acc:9.6,grip:.96}],ci=["#be1026","#1262c8","#ffb91c","#007774","#e2e5eb","#812894","#ff591b","#90cc22","#14dce5","#c42367","#ffda31","#a694ff"],zt=1200,Nn=zt*2,Ii=[[88,-3],[271,3],[492,-2.8],[698,3],[901,-3],[1082,2.5]],vu=Ii;function yr(i,t=2){zt=Mn[i].length,Nn=zt*t,Ii=i===0?vu:vu.map(([e,n],s)=>[Math.round((e+s*4)*zt/1200),n*(i%2?-1:1)])}var $e=(i,t,e)=>Math.max(t,Math.min(e,i));function Ms(i,t,e){return{car:i,color:t,x:e?2.6:-2.6,d:0,v:0,dx:0,boost:0,hit:0,turn:0,done:0,brake:!1,boosts:0,hits:0,throttle:0,slip:0,accel:0,draft:0,contacts:0,contact:0,suspension:uu(),gear:lu(),tyres:au(),peak:0,splits:[],lapBoosts:[],lastBoosts:0,last:0,fastest:1/0,passLane:0,passUntil:-1/0}}var bs={Clear:{grip:1,drive:1,stop:1,sight:115,pace:1},Rain:{grip:.72,drive:.81,stop:.71,sight:83,pace:.916},Mist:{grip:.91,drive:.95,stop:.91,sight:58,pace:.962},Dust:{grip:.81,drive:.86,stop:.82,sight:75,pace:.944}},pl=[{name:"Apex",pace:48.8,line:1.1,vision:1,attack:.95,pads:[0,2,3,5]},{name:"Comet",pace:47.5,line:-1.9,vision:.84,attack:1.12,pads:[1,2,4]},{name:"Reef",pace:44.6,line:2.3,vision:1.1,attack:.86,pads:[0,3,4]}];function yu(i,t="Club"){return i<0?{Rookie:-10,Club:0,Expert:7}[t]??0:i<8?-8+i*1.3:i<16?-4+(i-8)*1.35:i<24?1.6+(i-16)*.65:2.4+(i-24)*.56}function Mu(i,t){return t.grip*i.suspension.load*i.tyres.grip*(1+(Je[i.car].grip-1)*.55)*(Math.abs(i.x)>5.19?.8:1)}function bu(i,t,e){return Math.sqrt(31*Mu(i,e)/Math.max(.001,Math.abs(t)))}function ml(i,t,e,n=1){let s=72,r=0,o=0,a=Math.min(t.sight,14+i.v*1.72*n);for(let l=0;l<=a;l+=9){let c=e(i.d+l),h=bu(i,c,t),u=Math.sqrt(h*h+28*t.stop*Math.max(0,l-i.v*.19));u<s&&(s=u,r=c,o=l)}return{speed:s,curve:r,distance:o}}function Z0(i,t){if(i.v<16)return 0;let e=0;for(let n of t){let s=n.d-i.d;n.done||s<4.6||s>22||(e=Math.max(e,(1-Math.abs(n.x-i.x)/1.65)*(1-(s-4.6)/17.4)))}return e}function $0(i,t,e,n,s,r=bs.Clear,o=0,a=0){if(i.done)return;cu(i,r,e,n,Je[i.car].max);let l=Je[i.car],c=i.v,h=Mu(i,r);i.draft=a,i.contact=Math.max(0,i.contact-n),i.boost=Math.max(0,i.boost-n),i.hit=Math.max(0,i.hit-n),i.brake=!!t.brake,i.brake&&(i.boost=0);let u=t.steer??+!!t.right-+!!t.left;i.turn+=(u-i.turn)*(1-Math.exp(-n*(12-c*.085)*r.grip));let m=hu(i,t,e,h,n,_r[i.car][0]);i.gear.pressure>.1&&(i.boost=0);let d=bu(i,e,r),x=c/d,g=$e(.59*x*x+.18*Math.abs(i.turn),0,.93),p=Math.sqrt(1-g*g),f=i.boost?65:l.max*r.pace*(t.gas?1:.6),M=t.gas||i.boost?1:.59;i.throttle=i.brake?0:i.throttle+(M-i.throttle)*(1-Math.exp(-n*10));let y=.34+c*c*.00131*(1-.55*a),_=l.acc*i.throttle*(i.tyres.shift>0?.48:1)*(1-.16*c/l.max)+(i.boost?11:0)+a*1.55,v=Math.min(_,(i.boost?24:14)*r.drive*p),b=20.5*r.stop*(1-i.tyres.fade)*(.42+.58*p),w=$e((x-1)*1.4,0,1),E=Math.abs(i.x)>5.19,S=(i.brake?-b:c>f+.01?-4.8:v)-y-o*9.81-w*9-m*(t.gas?9:15)-Math.max(0,i.gear.damage-.48)*c*.058-(E?2.65:0);i.v=$e(c+(i.hit>0?Math.min(-3,S):S)*n,0,Math.max(c,f)),i.accel=(i.v-c)/n,i.slip=Math.max(w,m),i.peak=Math.max(i.peak,Math.round(i.v*3.6));let T=$e(-e*c*c*(.063+.039*w)/h,-8,8),I=(1-.39*w)*(i.brake?.81:1),C=Math.abs(u)<.01?$e(i.x*(c<35?.89:.43),-4,4):0,N=(i.turn*9.9*h*I-C)*Math.min(1,i.v/7)+T;if(i.dx+=(N*(1-m*.63)+3.1*i.gear.yaw-i.dx)*(1-Math.exp(-n*7.8*h*(1-m*.74))),i.x+=i.dx*n,Math.abs(i.x)>5.8){if(!i.hit){let U=Math.abs(i.dx);i.v*=$e(.965-.049*U-.25*U/Math.max(12,c),.49,.935),i.suspension.yawRate+=Math.sign(i.x)*Math.min(1.8,U*.28),No(i,i.x>0?3:2,U+c*.115),i.hits++,i.hit=.29+.06*Math.min(9,U)}i.x=Math.sign(i.x)*5.64,i.dx=-Math.sign(i.x)*Math.min(4,1.9+Math.abs(i.dx)*.22),i.boost=0}let D=i.d;i.d+=n*(i.v+c)*.5;for(let[U,G]of Ii){let F=U+Math.floor(D/zt)*zt;D<F&&i.d>=F&&Math.abs(G-i.x)<1.85&&(!i.brake&&!t.drift&&(i.boost=2.15),i.boosts++)}let L=(i.splits.length+1)*zt;if(i.d>=L){let U=s-(i.d-L)/Math.max(.1,(c+i.v)*.5),G=U-i.last;i.splits.push(G),i.lapBoosts.push(i.boosts-i.lastBoosts),i.lastBoosts=i.boosts,i.fastest=Math.min(i.fastest,G),i.last=U,i.d>=Nn&&(i.done=U,i.d=Nn,i.v=0)}}function J0(i,t,e,n=0,s=bs.Clear,r=()=>e,o=[]){let a=pl[t],l=ml(i,s,r,a.vision),c=(i.d%zt+zt)%zt,h=Ii.findIndex(([w])=>w>c),u=h<0?0:h,m=Ii[u][0]-c+(h<0?zt:0),d=$e(r(i.d+9)*115,-2.65,2.65),x=a.line*.58+d;l.distance>30&&(x=a.line*.42-Math.sign(l.curve)*2.3),m<62&&(a.pads.includes(u)||n>2&&t===0)&&l.speed>24&&(x=Ii[u][1]);let g=zt>=1880&&o.length?Je[o[0].car].max:65,p=Math.min(a.pace+n,Je[i.car].max,g-1)*s.pace,f=null,M=1/0;for(let w of o){if(w===i||w.done)continue;let E=w.d-i.d;E>0&&E<M&&E<22&&Math.abs(w.x-i.x)<2.45&&(f=w,M=E)}if(f&&i.d>=i.passUntil&&(i.v>f.v-.8||M<10)){let w=[f.x-2.93,f.x+2.93].filter(E=>Math.abs(E)<4.83&&!o.some(S=>S!==i&&!S.done&&Math.abs(S.d-i.d)<13&&Math.abs(E-S.x)<2.32));w.length?(i.passLane=w.sort((E,S)=>Math.abs(x-E)-Math.abs(x-S))[0],i.passUntil=i.d+Math.max(25,i.v*1.24)):p=Math.min(p,Math.max(0,f.v+(M-8)*.73))}i.d<i.passUntil&&(x=i.passLane);for(let w of o)w===i||w.done||Math.abs(w.d-i.d)>5.3||Math.abs(w.x-x)>2.42||(x=$e(w.x+(i.x>=w.x?2.55:-2.55),-4.85,4.85));let y=x-i.x-i.dx*.23+e*i.v*i.v*.016/s.grip,_=l.speed*(a.attack+.17+n*.026),v=Math.min(p,_),b=i.v>_+2.1||f&&M<7&&i.v>p+2;return{steer:$e(y*.56,-1,1),gas:!b&&i.v<v,brake:b}}function Su(i,t,e,n,s,r,o,a,l=!1){let c=l?i.slice(0,1):i,h=c.map((d,x)=>t[x]||J0(d,x-1,e(d.d),a,o,e,i)),u=c.map(d=>ru(d,o,s));l||du(u.some(Boolean)?c.filter((d,x)=>!u[x]):c,zt,s);let m=c.map(d=>l?0:Z0(d,i));c.forEach((d,x)=>{u[x]||($0(d,h[x],e(d.d),s,r,o,n(d.d),m[x]),fu(d,e(d.d),s,(n(d.d+2)-n(d.d-2))/4))})}var Mr=["Chase","Cinematic","Bonnet","Cockpit"];function br(i,t=!1){let e={camera:"Chase",skill:"Club",quality:"Auto",weather:"Clear",time:"Circuit",volume:35,motion:!t},n;try{n=JSON.parse(i)}catch{return e}if(!n)return e;for(let[s,r]of Object.entries({camera:Mr,skill:["Rookie","Club","Expert"],quality:["Auto","Economy","Balanced","High"],weather:["Clear","Rain","Mist","Dust"],time:["Circuit","Day","Sunset","Night"],motion:[!0,!1]}))r.includes(n[s])&&(e[s]=n[s]);return Number.isInteger(n.volume)&&(e.volume=$e(n.volume,0,100)),e}var K0=[[860,7300,6,.43],[1050,7950,4,.71],[1130,8950,10,.35],[920,8100,8,.53],[680,5400,8,.84],[1240,9700,6,.26],[760,6950,8,.66],[975,7850,5,.53],[1160,9390,10,.31],[725,7650,8,1.07],[920,7180,5,.94],[1080,9480,10,1.24]];function gl(i){let[t,e,n,s]=K0[i.car],r=i.v/Je[i.car].max,o=[.205,.352,.51,.68,.843,1.12],a=o.findIndex(u=>r<u),l=a<0?5:a,c=$e(r/o[l],0,1),h=Math.round(t+(e-t)*c);return{rpm:h,gear:l+1,rev:c,frequency:h*n/120,edge:s}}function wu(){let i,t,e=[],n,s;function r(){i=new AudioContext,t=i.createGain(),t.gain.value=0,t.connect(i.destination);let a=i.createBuffer(1,i.sampleRate*2,i.sampleRate),l=a.getChannelData(0);for(let u=0;u<l.length;u++)l[u]=Math.random()*2-1;function c(u,m,d){let x=i.createBiquadFilter(),g=i.createGain();return x.type=m,x.frequency.value=d,g.gain.value=0,u.connect(x).connect(g).connect(t),u.start(),{source:u,level:g.gain,hz:x.frequency}}let h=u=>{let m=i.createBufferSource();return m.buffer=a,m.loop=!0,c(m,"bandpass",u)};n=h(3100),e=[0,1].map(()=>{let u=i.createOscillator(),m=i.createOscillator();return u.setPeriodicWave(i.createPeriodicWave(new Float32Array(9),new Float32Array([0,1,.56,.31,.2,.3,.1,.11,.04]))),m.type="triangle",{high:c(u,"lowpass",800),low:c(m,"lowpass",360),tyre:h(1600)}})}function o(a,l,c=.045){a.setTargetAtTime(l,i.currentTime,c)}return{start(a){if(clearTimeout(s),!!a)try{i||r(),i.state==="suspended"&&i.resume().catch(()=>{})}catch{t=null}},quiet(){t&&(o(t.gain,0,.012),clearTimeout(s),s=setTimeout(()=>i.suspend().catch(()=>{}),320))},update(a,l,c){if(!t)return;let h=document.hidden||!document.hasFocus()?0:c.volume;o(t.gain,h/(l.length===2?160:100),.025),o(n.level,(c.front?.rain??+(c.weather==="Rain"))*.068),e.forEach(({high:u,low:m,tyre:d},x)=>{let g=l[x],p=a[x];if(!g||p.done){for(let v of[u,m,d])o(v.level,0);return}let{frequency:f,edge:M,rev:y}=gl(p),_=p.brake?.13:p.boost?1.1:g.gas?1:.55;o(u.source.frequency,f),o(m.source.frequency,f*.5),o(u.hz,200+y*1150+_*M*1650),o(u.level,.042+_*(.07+.09*y)),o(m.level,.12*M+.085*_),o(d.hz,p.gear?.sliding?1350+y*870:p.brake?1170+y*470:p.boost?2700:630),o(d.level,Math.min(1,p.v/11)*(p.gear?.sliding?.22+.23*Math.abs(p.gear.yaw):p.brake?.31:p.hit?.27:p.boost?.18:.03+Math.abs(p.turn)*.08+p.slip*.13))})}}}var tf=0,Kl=1,ef=2;var po=1,nf=2,Kn=3,xi=0,en=1,ce=2,yi=0,ts=1,Mi=2,jl=3,Ql=4,sf=5,Oi=100,rf=101,of=102,af=103,cf=104,lf=200,hf=201,uf=202,ff=203,ua=204,fa=205,df=206,pf=207,mf=208,gf=209,xf=210,_f=211,vf=212,yf=213,Mf=214,Ha=0,Wa=1,Xa=2,es=3,qa=4,Ya=5,Za=6,$a=7,Ja=0,bf=1,Sf=2,bi=0,wf=1,Tf=2,Ef=3,Af=4,Cf=5,Rf=6,If=7;var th=300,os=301,as=302,er=303,Ka=304,mo=306,ki=1e3,Bi=1001,Gs=1002,on=1003,Pf=1004;var go=1005;var un=1006,ja=1007;var Wi=1008;var Hn=1009,eh=1010,nh=1011,nr=1012,Qa=1013,Xi=1014,Wn=1015,ir=1016,tc=1017,ec=1018,sr=1020,ih=35902,sh=35899,rh=1021,oh=1022,Dn=1023,Hs=1026,rr=1027,nc=1028,ic=1029,ah=1030,sc=1031;var rc=1033,xo=33776,_o=33777,vo=33778,yo=33779,oc=35840,ac=35841,cc=35842,lc=35843,hc=36196,uc=37492,fc=37496,dc=37808,pc=37809,mc=37810,gc=37811,xc=37812,_c=37813,vc=37814,yc=37815,Mc=37816,bc=37817,Sc=37818,wc=37819,Tc=37820,Ec=37821,Ac=36492,Cc=36494,Rc=36495,Ic=36283,Pc=36284,Dc=36285,Lc=36286;var Br=2300,da=2301,la=2302,Wl=2400,Xl=2401,ql=2402;var Df=3200,Lf=3201;var Uc=0,Uf=1,Si="",Ae="srgb",ns="srgb-linear",Or="linear",pe="srgb";var Qi=7680;var Yl=519,Nf=512,Ff=513,Bf=514,ch=515,Of=516,kf=517,zf=518,Vf=519,pa=35044,Mo=35048;var lh="300 es",zn=2e3,kr=2001;var _i=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Tu=1234567,Lr=Math.PI/180,Ws=180/Math.PI;function mi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]+"-"+sn[t&255]+sn[t>>8&255]+"-"+sn[t>>16&15|64]+sn[t>>24&255]+"-"+sn[e&63|128]+sn[e>>8&255]+"-"+sn[e>>16&255]+sn[e>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function ee(i,t,e){return Math.max(t,Math.min(e,i))}function hh(i,t){return(i%t+t)%t}function j0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Q0(i,t,e){return i!==t?(e-i)/(t-i):0}function Ur(i,t,e){return(1-e)*i+e*t}function tp(i,t,e,n){return Ur(i,t,1-Math.exp(-e*n))}function ep(i,t=1){return t-Math.abs(hh(i,t*2)-t)}function np(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function ip(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function sp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function rp(i,t){return i+Math.random()*(t-i)}function op(i){return i*(.5-Math.random())}function ap(i){i!==void 0&&(Tu=i);let t=Tu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function cp(i){return i*Lr}function lp(i){return i*Ws}function hp(i){return(i&i-1)===0&&i!==0}function up(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function fp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function dp(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),m=o((t-n)/2),d=r((n-t)/2),x=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*m,a*c);break;case"YZY":i.set(l*m,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*m,a*h,a*c);break;case"XZX":i.set(a*h,l*x,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*x,a*c);break;case"ZYZ":i.set(l*x,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function kn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function de(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var cs={DEG2RAD:Lr,RAD2DEG:Ws,generateUUID:mi,clamp:ee,euclideanModulo:hh,mapLinear:j0,inverseLerp:Q0,lerp:Ur,damp:tp,pingpong:ep,smoothstep:np,smootherstep:ip,randInt:sp,randFloat:rp,randFloatSpread:op,seededRandom:ap,degToRad:cp,radToDeg:lp,isPowerOfTwo:hp,ceilPowerOfTwo:up,floorPowerOfTwo:fp,setQuaternionFromProperEuler:dp,normalize:de,denormalize:kn},It=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],m=r[o+0],d=r[o+1],x=r[o+2],g=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=m,t[e+1]=d,t[e+2]=x,t[e+3]=g;return}if(u!==g||l!==m||c!==d||h!==x){let p=1-a,f=l*m+c*d+h*x+u*g,M=f>=0?1:-1,y=1-f*f;if(y>Number.EPSILON){let v=Math.sqrt(y),b=Math.atan2(v,f*M);p=Math.sin(p*b)/v,a=Math.sin(a*b)/v}let _=a*M;if(l=l*p+m*_,c=c*p+d*_,h=h*p+x*_,u=u*p+g*_,p===1-a){let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],m=r[o+1],d=r[o+2],x=r[o+3];return t[e]=a*x+h*u+l*d-c*m,t[e+1]=l*x+h*m+c*u-a*d,t[e+2]=c*x+h*d+a*m-l*u,t[e+3]=h*x-a*u-l*m-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),m=l(n/2),d=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=m*h*u+c*d*x,this._y=c*d*u-m*h*x,this._z=c*h*x+m*d*u,this._w=c*h*u-m*d*x;break;case"YXZ":this._x=m*h*u+c*d*x,this._y=c*d*u-m*h*x,this._z=c*h*x-m*d*u,this._w=c*h*u+m*d*x;break;case"ZXY":this._x=m*h*u-c*d*x,this._y=c*d*u+m*h*x,this._z=c*h*x+m*d*u,this._w=c*h*u-m*d*x;break;case"ZYX":this._x=m*h*u-c*d*x,this._y=c*d*u+m*h*x,this._z=c*h*x-m*d*u,this._w=c*h*u+m*d*x;break;case"YZX":this._x=m*h*u+c*d*x,this._y=c*d*u+m*h*x,this._z=c*h*x-m*d*u,this._w=c*h*u-m*d*x;break;case"XZY":this._x=m*h*u-c*d*x,this._y=c*d*u-m*h*x,this._z=c*h*x+m*d*u,this._w=c*h*u+m*d*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],m=n+a+u;if(m>0){let d=.5/Math.sqrt(m+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,m=Math.sin(e*h)/c;return this._w=o*u+this._w*m,this._x=n*u+this._x*m,this._y=s*u+this._y*m,this._z=r*u+this._z*m,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Eu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Eu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return xl.copy(this).projectOnVector(t),this.sub(xl)}reflect(t){return this.sub(xl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xl=new O,Eu=new fn,Qt=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],m=n[2],d=n[5],x=n[8],g=s[0],p=s[3],f=s[6],M=s[1],y=s[4],_=s[7],v=s[2],b=s[5],w=s[8];return r[0]=o*g+a*M+l*v,r[3]=o*p+a*y+l*b,r[6]=o*f+a*_+l*w,r[1]=c*g+h*M+u*v,r[4]=c*p+h*y+u*b,r[7]=c*f+h*_+u*w,r[2]=m*g+d*M+x*v,r[5]=m*p+d*y+x*b,r[8]=m*f+d*_+x*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,m=a*l-h*r,d=c*r-o*l,x=e*u+n*m+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return t[0]=u*g,t[1]=(s*c-h*n)*g,t[2]=(a*n-s*o)*g,t[3]=m*g,t[4]=(h*e-s*l)*g,t[5]=(s*r-a*e)*g,t[6]=d*g,t[7]=(n*l-c*e)*g,t[8]=(o*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(_l.makeScale(t,e)),this}rotate(t){return this.premultiply(_l.makeRotation(-t)),this}translate(t,e){return this.premultiply(_l.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},_l=new Qt;function uh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Xs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Gf(){let i=Xs("canvas");return i.style.display="block",i}var Au={};function qs(i){i in Au||(Au[i]=!0,console.warn(i))}function Hf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Cu=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ru=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pp(){let i={enabled:!0,workingColorSpace:ns,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===pe&&(s.r=gi(s.r),s.g=gi(s.g),s.b=gi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pe&&(s.r=Vs(s.r),s.g=Vs(s.g),s.b=Vs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Si?Or:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return qs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return qs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ns]:{primaries:t,whitePoint:n,transfer:Or,toXYZ:Cu,fromXYZ:Ru,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ae},outputColorSpaceConfig:{drawingBufferColorSpace:Ae}},[Ae]:{primaries:t,whitePoint:n,transfer:pe,toXYZ:Cu,fromXYZ:Ru,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ae}}}),i}var le=pp();function gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Vs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ss,ma=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ss===void 0&&(Ss=Xs("canvas")),Ss.width=t.width,Ss.height=t.height;let s=Ss.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ss}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Xs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=gi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(gi(e[n]/255)*255):e[n]=gi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},mp=0,Ys=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=mi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(vl(s[o].image)):r.push(vl(s[o]))}else r=vl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function vl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ma.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var gp=0,yl=new O,Qe=class i extends _i{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Bi,s=Bi,r=un,o=Wi,a=Dn,l=Hn,c=i.DEFAULT_ANISOTROPY,h=Si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=mi(),this.name="",this.source=new Ys(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new It(0,0),this.repeat=new It(1,1),this.center=new It(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(yl).x}get height(){return this.source.getSize(yl).y}get depth(){return this.source.getSize(yl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==th)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ki:t.x=t.x-Math.floor(t.x);break;case Bi:t.x=t.x<0?0:1;break;case Gs:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ki:t.y=t.y-Math.floor(t.y);break;case Bi:t.y=t.y<0?0:1;break;case Gs:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Qe.DEFAULT_IMAGE=null;Qe.DEFAULT_MAPPING=th;Qe.DEFAULT_ANISOTROPY=1;var xe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],m=l[1],d=l[5],x=l[9],g=l[2],p=l[6],f=l[10];if(Math.abs(h-m)<.01&&Math.abs(u-g)<.01&&Math.abs(x-p)<.01){if(Math.abs(h+m)<.1&&Math.abs(u+g)<.1&&Math.abs(x+p)<.1&&Math.abs(c+d+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,_=(d+1)/2,v=(f+1)/2,b=(h+m)/4,w=(u+g)/4,E=(x+p)/4;return y>_&&y>v?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=b/n,r=w/n):_>v?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=b/s,r=E/s):v<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(v),n=w/r,s=E/r),this.set(n,s,r,e),this}let M=Math.sqrt((p-x)*(p-x)+(u-g)*(u-g)+(m-h)*(m-h));return Math.abs(M)<.001&&(M=1),this.x=(p-x)/M,this.y=(u-g)/M,this.z=(m-h)/M,this.w=Math.acos((c+d+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ga=class extends _i{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Qe(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:un,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ys(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends ga{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},zr=class extends Qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var xa=class extends Qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Jn=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Fn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Fn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Fn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Fn):Fn.fromBufferAttribute(r,o),Fn.applyMatrix4(t.matrixWorld),this.expandByPoint(Fn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Oo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Oo.copy(n.boundingBox)),Oo.applyMatrix4(t.matrixWorld),this.union(Oo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Fn),Fn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Sr),ko.subVectors(this.max,Sr),ws.subVectors(t.a,Sr),Ts.subVectors(t.b,Sr),Es.subVectors(t.c,Sr),Pi.subVectors(Ts,ws),Di.subVectors(Es,Ts),$i.subVectors(ws,Es);let e=[0,-Pi.z,Pi.y,0,-Di.z,Di.y,0,-$i.z,$i.y,Pi.z,0,-Pi.x,Di.z,0,-Di.x,$i.z,0,-$i.x,-Pi.y,Pi.x,0,-Di.y,Di.x,0,-$i.y,$i.x,0];return!Ml(e,ws,Ts,Es,ko)||(e=[1,0,0,0,1,0,0,0,1],!Ml(e,ws,Ts,Es,ko))?!1:(zo.crossVectors(Pi,Di),e=[zo.x,zo.y,zo.z],Ml(e,ws,Ts,Es,ko))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},li=[new O,new O,new O,new O,new O,new O,new O,new O],Fn=new O,Oo=new Jn,ws=new O,Ts=new O,Es=new O,Pi=new O,Di=new O,$i=new O,Sr=new O,ko=new O,zo=new O,Ji=new O;function Ml(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ji.fromArray(i,r);let a=s.x*Math.abs(Ji.x)+s.y*Math.abs(Ji.y)+s.z*Math.abs(Ji.z),l=t.dot(Ji),c=e.dot(Ji),h=n.dot(Ji);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var xp=new Jn,wr=new O,bl=new O,vi=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):xp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;wr.subVectors(t,this.center);let e=wr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(wr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(bl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(wr.copy(t.center).add(bl)),this.expandByPoint(wr.copy(t.center).sub(bl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},hi=new O,Sl=new O,Vo=new O,Li=new O,wl=new O,Go=new O,Tl=new O,Vr=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(hi.copy(this.origin).addScaledVector(this.direction,e),hi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Sl.copy(t).add(e).multiplyScalar(.5),Vo.copy(e).sub(t).normalize(),Li.copy(this.origin).sub(Sl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Vo),a=Li.dot(this.direction),l=-Li.dot(Vo),c=Li.lengthSq(),h=Math.abs(1-o*o),u,m,d,x;if(h>0)if(u=o*l-a,m=o*a-l,x=r*h,u>=0)if(m>=-x)if(m<=x){let g=1/h;u*=g,m*=g,d=u*(u+o*m+2*a)+m*(o*u+m+2*l)+c}else m=r,u=Math.max(0,-(o*m+a)),d=-u*u+m*(m+2*l)+c;else m=-r,u=Math.max(0,-(o*m+a)),d=-u*u+m*(m+2*l)+c;else m<=-x?(u=Math.max(0,-(-o*r+a)),m=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+m*(m+2*l)+c):m<=x?(u=0,m=Math.min(Math.max(-r,-l),r),d=m*(m+2*l)+c):(u=Math.max(0,-(o*r+a)),m=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+m*(m+2*l)+c);else m=o>0?-r:r,u=Math.max(0,-(o*m+a)),d=-u*u+m*(m+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Sl).addScaledVector(Vo,m),d}intersectSphere(t,e){hi.subVectors(t.center,this.origin);let n=hi.dot(this.direction),s=hi.dot(hi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,m=this.origin;return c>=0?(n=(t.min.x-m.x)*c,s=(t.max.x-m.x)*c):(n=(t.max.x-m.x)*c,s=(t.min.x-m.x)*c),h>=0?(r=(t.min.y-m.y)*h,o=(t.max.y-m.y)*h):(r=(t.max.y-m.y)*h,o=(t.min.y-m.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-m.z)*u,l=(t.max.z-m.z)*u):(a=(t.max.z-m.z)*u,l=(t.min.z-m.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,hi)!==null}intersectTriangle(t,e,n,s,r){wl.subVectors(e,t),Go.subVectors(n,t),Tl.crossVectors(wl,Go);let o=this.direction.dot(Tl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Li.subVectors(this.origin,t);let l=a*this.direction.dot(Go.crossVectors(Li,Go));if(l<0)return null;let c=a*this.direction.dot(wl.cross(Li));if(c<0||l+c>o)return null;let h=-a*Li.dot(Tl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},re=class i{constructor(t,e,n,s,r,o,a,l,c,h,u,m,d,x,g,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,m,d,x,g,p)}set(t,e,n,s,r,o,a,l,c,h,u,m,d,x,g,p){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=m,f[3]=d,f[7]=x,f[11]=g,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/As.setFromMatrixColumn(t,0).length(),r=1/As.setFromMatrixColumn(t,1).length(),o=1/As.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let m=o*h,d=o*u,x=a*h,g=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+x*c,e[5]=m-g*c,e[9]=-a*l,e[2]=g-m*c,e[6]=x+d*c,e[10]=o*l}else if(t.order==="YXZ"){let m=l*h,d=l*u,x=c*h,g=c*u;e[0]=m+g*a,e[4]=x*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-x,e[6]=g+m*a,e[10]=o*l}else if(t.order==="ZXY"){let m=l*h,d=l*u,x=c*h,g=c*u;e[0]=m-g*a,e[4]=-o*u,e[8]=x+d*a,e[1]=d+x*a,e[5]=o*h,e[9]=g-m*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let m=o*h,d=o*u,x=a*h,g=a*u;e[0]=l*h,e[4]=x*c-d,e[8]=m*c+g,e[1]=l*u,e[5]=g*c+m,e[9]=d*c-x,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let m=o*l,d=o*c,x=a*l,g=a*c;e[0]=l*h,e[4]=g-m*u,e[8]=x*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+x,e[10]=m-g*u}else if(t.order==="XZY"){let m=o*l,d=o*c,x=a*l,g=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=m*u+g,e[5]=o*h,e[9]=d*u-x,e[2]=x*u-d,e[6]=a*h,e[10]=g*u+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(_p,t,vp)}lookAt(t,e,n){let s=this.elements;return bn.subVectors(t,e),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Ui.crossVectors(n,bn),Ui.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Ui.crossVectors(n,bn)),Ui.normalize(),Ho.crossVectors(bn,Ui),s[0]=Ui.x,s[4]=Ho.x,s[8]=bn.x,s[1]=Ui.y,s[5]=Ho.y,s[9]=bn.y,s[2]=Ui.z,s[6]=Ho.z,s[10]=bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],m=n[9],d=n[13],x=n[2],g=n[6],p=n[10],f=n[14],M=n[3],y=n[7],_=n[11],v=n[15],b=s[0],w=s[4],E=s[8],S=s[12],T=s[1],I=s[5],C=s[9],N=s[13],D=s[2],L=s[6],U=s[10],G=s[14],F=s[3],Y=s[7],it=s[11],ht=s[15];return r[0]=o*b+a*T+l*D+c*F,r[4]=o*w+a*I+l*L+c*Y,r[8]=o*E+a*C+l*U+c*it,r[12]=o*S+a*N+l*G+c*ht,r[1]=h*b+u*T+m*D+d*F,r[5]=h*w+u*I+m*L+d*Y,r[9]=h*E+u*C+m*U+d*it,r[13]=h*S+u*N+m*G+d*ht,r[2]=x*b+g*T+p*D+f*F,r[6]=x*w+g*I+p*L+f*Y,r[10]=x*E+g*C+p*U+f*it,r[14]=x*S+g*N+p*G+f*ht,r[3]=M*b+y*T+_*D+v*F,r[7]=M*w+y*I+_*L+v*Y,r[11]=M*E+y*C+_*U+v*it,r[15]=M*S+y*N+_*G+v*ht,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],m=t[10],d=t[14],x=t[3],g=t[7],p=t[11],f=t[15];return x*(+r*l*u-s*c*u-r*a*m+n*c*m+s*a*d-n*l*d)+g*(+e*l*d-e*c*m+r*o*m-s*o*d+s*c*h-r*l*h)+p*(+e*c*u-e*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+f*(-s*a*h-e*l*u+e*a*m+s*o*u-n*o*m+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],m=t[10],d=t[11],x=t[12],g=t[13],p=t[14],f=t[15],M=u*p*c-g*m*c+g*l*d-a*p*d-u*l*f+a*m*f,y=x*m*c-h*p*c-x*l*d+o*p*d+h*l*f-o*m*f,_=h*g*c-x*u*c+x*a*d-o*g*d-h*a*f+o*u*f,v=x*u*l-h*g*l-x*a*m+o*g*m+h*a*p-o*u*p,b=e*M+n*y+s*_+r*v;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/b;return t[0]=M*w,t[1]=(g*m*r-u*p*r-g*s*d+n*p*d+u*s*f-n*m*f)*w,t[2]=(a*p*r-g*l*r+g*s*c-n*p*c-a*s*f+n*l*f)*w,t[3]=(u*l*r-a*m*r-u*s*c+n*m*c+a*s*d-n*l*d)*w,t[4]=y*w,t[5]=(h*p*r-x*m*r+x*s*d-e*p*d-h*s*f+e*m*f)*w,t[6]=(x*l*r-o*p*r-x*s*c+e*p*c+o*s*f-e*l*f)*w,t[7]=(o*m*r-h*l*r+h*s*c-e*m*c-o*s*d+e*l*d)*w,t[8]=_*w,t[9]=(x*u*r-h*g*r-x*n*d+e*g*d+h*n*f-e*u*f)*w,t[10]=(o*g*r-x*a*r+x*n*c-e*g*c-o*n*f+e*a*f)*w,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*d-e*a*d)*w,t[12]=v*w,t[13]=(h*g*s-x*u*s+x*n*m-e*g*m-h*n*p+e*u*p)*w,t[14]=(x*a*s-o*g*s-x*n*l+e*g*l+o*n*p-e*a*p)*w,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*m+e*a*m)*w,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,m=r*c,d=r*h,x=r*u,g=o*h,p=o*u,f=a*u,M=l*c,y=l*h,_=l*u,v=n.x,b=n.y,w=n.z;return s[0]=(1-(g+f))*v,s[1]=(d+_)*v,s[2]=(x-y)*v,s[3]=0,s[4]=(d-_)*b,s[5]=(1-(m+f))*b,s[6]=(p+M)*b,s[7]=0,s[8]=(x+y)*w,s[9]=(p-M)*w,s[10]=(1-(m+g))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=As.set(s[0],s[1],s[2]).length(),o=As.set(s[4],s[5],s[6]).length(),a=As.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Bn.copy(this);let c=1/r,h=1/o,u=1/a;return Bn.elements[0]*=c,Bn.elements[1]*=c,Bn.elements[2]*=c,Bn.elements[4]*=h,Bn.elements[5]*=h,Bn.elements[6]*=h,Bn.elements[8]*=u,Bn.elements[9]*=u,Bn.elements[10]*=u,e.setFromRotationMatrix(Bn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=zn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),m=(e+t)/(e-t),d=(n+s)/(n-s),x,g;if(l)x=r/(o-r),g=o*r/(o-r);else if(a===zn)x=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===kr)x=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=m,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=zn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),m=-(e+t)/(e-t),d=-(n+s)/(n-s),x,g;if(l)x=1/(o-r),g=o/(o-r);else if(a===zn)x=-2/(o-r),g=-(o+r)/(o-r);else if(a===kr)x=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=m,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=x,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},As=new O,Bn=new re,_p=new O(0,0,0),vp=new O(1,1,1),Ui=new O,Ho=new O,bn=new O,Iu=new re,Pu=new fn,Cn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],m=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(m,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ee(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ee(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(m,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Iu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Iu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Pu.setFromEuler(this),this.setFromQuaternion(Pu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cn.DEFAULT_ORDER="XYZ";var Gr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},yp=0,Du=new O,Cs=new fn,ui=new re,Wo=new O,Tr=new O,Mp=new O,bp=new fn,Lu=new O(1,0,0),Uu=new O(0,1,0),Nu=new O(0,0,1),Fu={type:"added"},Sp={type:"removed"},Rs={type:"childadded",child:null},El={type:"childremoved",child:null},Re=class i extends _i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new O,e=new Cn,n=new fn,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new Qt}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Cs.setFromAxisAngle(t,e),this.quaternion.multiply(Cs),this}rotateOnWorldAxis(t,e){return Cs.setFromAxisAngle(t,e),this.quaternion.premultiply(Cs),this}rotateX(t){return this.rotateOnAxis(Lu,t)}rotateY(t){return this.rotateOnAxis(Uu,t)}rotateZ(t){return this.rotateOnAxis(Nu,t)}translateOnAxis(t,e){return Du.copy(t).applyQuaternion(this.quaternion),this.position.add(Du.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Lu,t)}translateY(t){return this.translateOnAxis(Uu,t)}translateZ(t){return this.translateOnAxis(Nu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ui.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Wo.copy(t):Wo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ui.lookAt(Tr,Wo,this.up):ui.lookAt(Wo,Tr,this.up),this.quaternion.setFromRotationMatrix(ui),s&&(ui.extractRotation(s.matrixWorld),Cs.setFromRotationMatrix(ui),this.quaternion.premultiply(Cs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Fu),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Sp),El.child=t,this.dispatchEvent(El),El.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ui.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ui.multiply(t.parent.matrixWorld)),t.applyMatrix4(ui),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Fu),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,t,Mp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,bp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),m=o(t.skeletons),d=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),m.length>0&&(n.skeletons=m),d.length>0&&(n.animations=d),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Re.DEFAULT_UP=new O(0,1,0);Re.DEFAULT_MATRIX_AUTO_UPDATE=!0;Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var On=new O,fi=new O,Al=new O,di=new O,Is=new O,Ps=new O,Bu=new O,Cl=new O,Rl=new O,Il=new O,Pl=new xe,Dl=new xe,Ll=new xe,pi=class i{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),On.subVectors(t,e),s.cross(On);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){On.subVectors(s,e),fi.subVectors(n,e),Al.subVectors(t,e);let o=On.dot(On),a=On.dot(fi),l=On.dot(Al),c=fi.dot(fi),h=fi.dot(Al),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let m=1/u,d=(c*l-a*h)*m,x=(o*h-a*l)*m;return r.set(1-d-x,x,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,di)===null?!1:di.x>=0&&di.y>=0&&di.x+di.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,di.x),l.addScaledVector(o,di.y),l.addScaledVector(a,di.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Pl.setScalar(0),Dl.setScalar(0),Ll.setScalar(0),Pl.fromBufferAttribute(t,e),Dl.fromBufferAttribute(t,n),Ll.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Pl,r.x),o.addScaledVector(Dl,r.y),o.addScaledVector(Ll,r.z),o}static isFrontFacing(t,e,n,s){return On.subVectors(n,e),fi.subVectors(t,e),On.cross(fi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return On.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),On.cross(fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Is.subVectors(s,n),Ps.subVectors(r,n),Cl.subVectors(t,n);let l=Is.dot(Cl),c=Ps.dot(Cl);if(l<=0&&c<=0)return e.copy(n);Rl.subVectors(t,s);let h=Is.dot(Rl),u=Ps.dot(Rl);if(h>=0&&u<=h)return e.copy(s);let m=l*u-h*c;if(m<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Is,o);Il.subVectors(t,r);let d=Is.dot(Il),x=Ps.dot(Il);if(x>=0&&d<=x)return e.copy(r);let g=d*c-l*x;if(g<=0&&c>=0&&x<=0)return a=c/(c-x),e.copy(n).addScaledVector(Ps,a);let p=h*x-d*u;if(p<=0&&u-h>=0&&d-x>=0)return Bu.subVectors(r,s),a=(u-h)/(u-h+(d-x)),e.copy(s).addScaledVector(Bu,a);let f=1/(p+g+m);return o=g*f,a=m*f,e.copy(n).addScaledVector(Is,o).addScaledVector(Ps,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Wf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ni={h:0,s:0,l:0},Xo={h:0,s:0,l:0};function Ul(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ut=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ae){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=le.workingColorSpace){if(t=hh(t,1),e=ee(e,0,1),n=ee(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ul(o,r,t+1/3),this.g=Ul(o,r,t),this.b=Ul(o,r,t-1/3)}return le.colorSpaceToWorking(this,s),this}setStyle(t,e=Ae){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ae){let n=Wf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gi(t.r),this.g=gi(t.g),this.b=gi(t.b),this}copyLinearToSRGB(t){return this.r=Vs(t.r),this.g=Vs(t.g),this.b=Vs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ae){return le.workingToColorSpace(rn.copy(this),t),Math.round(ee(rn.r*255,0,255))*65536+Math.round(ee(rn.g*255,0,255))*256+Math.round(ee(rn.b*255,0,255))}getHexString(t=Ae){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(rn.copy(this),e);let n=rn.r,s=rn.g,r=rn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(rn.copy(this),e),t.r=rn.r,t.g=rn.g,t.b=rn.b,t}getStyle(t=Ae){le.workingToColorSpace(rn.copy(this),t);let e=rn.r,n=rn.g,s=rn.b;return t!==Ae?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ni),this.setHSL(Ni.h+t,Ni.s+e,Ni.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ni),t.getHSL(Xo);let n=Ur(Ni.h,Xo.h,e),s=Ur(Ni.s,Xo.s,e),r=Ur(Ni.l,Xo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new Ut;Ut.NAMES=Wf;var wp=0,Vn=class extends _i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=mi(),this.name="",this.type="Material",this.blending=ts,this.side=xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ua,this.blendDst=fa,this.blendEquation=Oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qi,this.stencilZFail=Qi,this.stencilZPass=Qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ts&&(n.blending=this.blending),this.side!==xi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ua&&(n.blendSrc=this.blendSrc),this.blendDst!==fa&&(n.blendDst=this.blendDst),this.blendEquation!==Oi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==es&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Yl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Qi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Qi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},se=class extends Vn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=Ja,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ze=new O,qo=new It,Tp=0,Oe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Tp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=pa,this.updateRanges=[],this.gpuType=Wn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)qo.fromBufferAttribute(this,e),qo.applyMatrix3(t),this.setXY(e,qo.x,qo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix3(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=kn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=kn(e,this.array)),e}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=kn(e,this.array)),e}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=kn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=kn(e,this.array)),e}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array),r=de(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==pa&&(t.usage=this.usage),t}};var Hr=class extends Oe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Wr=class extends Oe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var $t=class extends Oe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ep=0,An=new re,Nl=new Re,Ds=new O,Sn=new Jn,Er=new Jn,Ke=new O,ae=class i extends _i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=mi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(uh(t)?Wr:Hr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return An.makeRotationFromQuaternion(t),this.applyMatrix4(An),this}rotateX(t){return An.makeRotationX(t),this.applyMatrix4(An),this}rotateY(t){return An.makeRotationY(t),this.applyMatrix4(An),this}rotateZ(t){return An.makeRotationZ(t),this.applyMatrix4(An),this}translate(t,e,n){return An.makeTranslation(t,e,n),this.applyMatrix4(An),this}scale(t,e,n){return An.makeScale(t,e,n),this.applyMatrix4(An),this}lookAt(t){return Nl.lookAt(t),Nl.updateMatrix(),this.applyMatrix4(Nl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ds).negate(),this.translate(Ds.x,Ds.y,Ds.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $t(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ke.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(Ke),Ke.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(Ke)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Er.setFromBufferAttribute(a),this.morphTargetsRelative?(Ke.addVectors(Sn.min,Er.min),Sn.expandByPoint(Ke),Ke.addVectors(Sn.max,Er.max),Sn.expandByPoint(Ke)):(Sn.expandByPoint(Er.min),Sn.expandByPoint(Er.max))}Sn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ke.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ke));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ke.fromBufferAttribute(a,c),l&&(Ds.fromBufferAttribute(t,c),Ke.add(Ds)),s=Math.max(s,n.distanceToSquared(Ke))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Oe(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let E=0;E<n.count;E++)a[E]=new O,l[E]=new O;let c=new O,h=new O,u=new O,m=new It,d=new It,x=new It,g=new O,p=new O;function f(E,S,T){c.fromBufferAttribute(n,E),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,T),m.fromBufferAttribute(r,E),d.fromBufferAttribute(r,S),x.fromBufferAttribute(r,T),h.sub(c),u.sub(c),d.sub(m),x.sub(m);let I=1/(d.x*x.y-x.x*d.y);isFinite(I)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(u,-d.y).multiplyScalar(I),p.copy(u).multiplyScalar(d.x).addScaledVector(h,-x.x).multiplyScalar(I),a[E].add(g),a[S].add(g),a[T].add(g),l[E].add(p),l[S].add(p),l[T].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let E=0,S=M.length;E<S;++E){let T=M[E],I=T.start,C=T.count;for(let N=I,D=I+C;N<D;N+=3)f(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let y=new O,_=new O,v=new O,b=new O;function w(E){v.fromBufferAttribute(s,E),b.copy(v);let S=a[E];y.copy(S),y.sub(v.multiplyScalar(v.dot(S))).normalize(),_.crossVectors(b,S);let I=_.dot(l[E])<0?-1:1;o.setXYZW(E,y.x,y.y,y.z,I)}for(let E=0,S=M.length;E<S;++E){let T=M[E],I=T.start,C=T.count;for(let N=I,D=I+C;N<D;N+=3)w(t.getX(N+0)),w(t.getX(N+1)),w(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Oe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let m=0,d=n.count;m<d;m++)n.setXYZ(m,0,0,0);let s=new O,r=new O,o=new O,a=new O,l=new O,c=new O,h=new O,u=new O;if(t)for(let m=0,d=t.count;m<d;m+=3){let x=t.getX(m+0),g=t.getX(m+1),p=t.getX(m+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let m=0,d=e.count;m<d;m+=3)s.fromBufferAttribute(e,m+0),r.fromBufferAttribute(e,m+1),o.fromBufferAttribute(e,m+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(m+0,h.x,h.y,h.z),n.setXYZ(m+1,h.x,h.y,h.z),n.setXYZ(m+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ke.fromBufferAttribute(t,e),Ke.normalize(),t.setXYZ(e,Ke.x,Ke.y,Ke.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,m=new c.constructor(l.length*h),d=0,x=0;for(let g=0,p=l.length;g<p;g++){a.isInterleavedBufferAttribute?d=l[g]*a.data.stride+a.offset:d=l[g]*h;for(let f=0;f<h;f++)m[x++]=c[d++]}return new Oe(m,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let m=c[h],d=t(m,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,m=c.length;u<m;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let m=0,d=u.length;m<d;m++)h.push(u[m].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ou=new re,Ki=new Vr,Yo=new vi,ku=new O,Zo=new O,$o=new O,Jo=new O,Fl=new O,Ko=new O,zu=new O,jo=new O,Ge=class extends Re{constructor(t=new ae,e=new se){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ko.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Fl.fromBufferAttribute(u,t),o?Ko.addScaledVector(Fl,h):Ko.addScaledVector(Fl.sub(e),h))}e.add(Ko)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Yo.copy(n.boundingSphere),Yo.applyMatrix4(r),Ki.copy(t.ray).recast(t.near),!(Yo.containsPoint(Ki.origin)===!1&&(Ki.intersectSphere(Yo,ku)===null||Ki.origin.distanceToSquared(ku)>(t.far-t.near)**2))&&(Ou.copy(r).invert(),Ki.copy(t.ray).applyMatrix4(Ou),!(n.boundingBox!==null&&Ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ki)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,m=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,g=m.length;x<g;x++){let p=m[x],f=o[p.materialIndex],M=Math.max(p.start,d.start),y=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let _=M,v=y;_<v;_+=3){let b=a.getX(_),w=a.getX(_+1),E=a.getX(_+2);s=Qo(this,f,t,n,c,h,u,b,w,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let p=x,f=g;p<f;p+=3){let M=a.getX(p),y=a.getX(p+1),_=a.getX(p+2);s=Qo(this,o,t,n,c,h,u,M,y,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,g=m.length;x<g;x++){let p=m[x],f=o[p.materialIndex],M=Math.max(p.start,d.start),y=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let _=M,v=y;_<v;_+=3){let b=_,w=_+1,E=_+2;s=Qo(this,f,t,n,c,h,u,b,w,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let p=x,f=g;p<f;p+=3){let M=p,y=p+1,_=p+2;s=Qo(this,o,t,n,c,h,u,M,y,_),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Ap(i,t,e,n,s,r,o,a){let l;if(t.side===en?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===xi,a),l===null)return null;jo.copy(a),jo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(jo);return c<e.near||c>e.far?null:{distance:c,point:jo.clone(),object:i}}function Qo(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Zo),i.getVertexPosition(l,$o),i.getVertexPosition(c,Jo);let h=Ap(i,t,e,n,Zo,$o,Jo,zu);if(h){let u=new O;pi.getBarycoord(zu,Zo,$o,Jo,u),s&&(h.uv=pi.getInterpolatedAttribute(s,a,l,c,u,new It)),r&&(h.uv1=pi.getInterpolatedAttribute(r,a,l,c,u,new It)),o&&(h.normal=pi.getInterpolatedAttribute(o,a,l,c,u,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let m={a,b:l,c,normal:new O,materialIndex:0};pi.getNormal(Zo,$o,Jo,m.normal),h.face=m,h.barycoord=u}return h}var Rn=class i extends ae{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],m=0,d=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(u,2));function x(g,p,f,M,y,_,v,b,w,E,S){let T=_/w,I=v/E,C=_/2,N=v/2,D=b/2,L=w+1,U=E+1,G=0,F=0,Y=new O;for(let it=0;it<U;it++){let ht=it*I-N;for(let xt=0;xt<L;xt++){let Ot=xt*T-C;Y[g]=Ot*M,Y[p]=ht*y,Y[f]=D,c.push(Y.x,Y.y,Y.z),Y[g]=0,Y[p]=0,Y[f]=b>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(xt/w),u.push(1-it/E),G+=1}}for(let it=0;it<E;it++)for(let ht=0;ht<w;ht++){let xt=m+ht+L*it,Ot=m+ht+L*(it+1),Rt=m+(ht+1)+L*(it+1),Zt=m+(ht+1)+L*it;l.push(xt,Ot,Zt),l.push(Ot,Rt,Zt),F+=6}a.addGroup(d,F,S),d+=F,m+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ls(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function cn(i){let t={};for(let e=0;e<i.length;e++){let n=ls(i[e]);for(let s in n)t[s]=n[s]}return t}function Cp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function fh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}var Xf={clone:ls,merge:cn},Rp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ip=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,tn=class extends Vn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rp,this.fragmentShader=Ip,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ls(t.uniforms),this.uniformsGroups=Cp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Xr=class extends Re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Fi=new O,Vu=new It,Gu=new It,Ve=class extends Xr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ws*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Lr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ws*2*Math.atan(Math.tan(Lr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fi.x,Fi.y).multiplyScalar(-t/Fi.z),Fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fi.x,Fi.y).multiplyScalar(-t/Fi.z)}getViewSize(t,e){return this.getViewBounds(t,Vu,Gu),e.subVectors(Gu,Vu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Lr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ls=-90,Us=1,_a=class extends Re{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ve(Ls,Us,t,e);s.layers=this.layers,this.add(s);let r=new Ve(Ls,Us,t,e);r.layers=this.layers,this.add(r);let o=new Ve(Ls,Us,t,e);o.layers=this.layers,this.add(o);let a=new Ve(Ls,Us,t,e);a.layers=this.layers,this.add(a);let l=new Ve(Ls,Us,t,e);l.layers=this.layers,this.add(l);let c=new Ve(Ls,Us,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),m=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,m,d),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},qr=class extends Qe{constructor(t=[],e=os,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},va=class extends gn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new qr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Rn(5,5,5),r=new tn({name:"CubemapFromEquirect",uniforms:ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:yi});r.uniforms.tEquirect.value=e;let o=new Ge(s,r),a=e.minFilter;return e.minFilter===Wi&&(e.minFilter=un),new _a(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},ne=class extends Re{constructor(){super(),this.isGroup=!0,this.type="Group"}},Pp={type:"move"},Zs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ne,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ne,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ne,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let g of t.hand.values()){let p=e.getJointPose(g,n),f=this._getHandJoint(c,g);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],m=h.position.distanceTo(u.position),d=.02,x=.005;c.inputState.pinching&&m>d+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&m<=d-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Pp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ne;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Yr=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ut(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var is=class extends Re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Zr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=pa,this.updateRanges=[],this.version=0,this.uuid=mi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},hn=new O,$s=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix4(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyNormalMatrix(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.transformDirection(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=kn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=kn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=kn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=kn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=kn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array),r=de(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Oe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Js=class extends Vn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ns,Ar=new O,Fs=new O,Bs=new O,Os=new It,Cr=new It,qf=new re,ta=new O,Rr=new O,ea=new O,Hu=new It,Bl=new It,Wu=new It,$r=class extends Re{constructor(t=new Js){if(super(),this.isSprite=!0,this.type="Sprite",Ns===void 0){Ns=new ae;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Zr(e,5);Ns.setIndex([0,1,2,0,2,3]),Ns.setAttribute("position",new $s(n,3,0,!1)),Ns.setAttribute("uv",new $s(n,2,3,!1))}this.geometry=Ns,this.material=t,this.center=new It(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Fs.setFromMatrixScale(this.matrixWorld),qf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Bs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Fs.multiplyScalar(-Bs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;na(ta.set(-.5,-.5,0),Bs,o,Fs,s,r),na(Rr.set(.5,-.5,0),Bs,o,Fs,s,r),na(ea.set(.5,.5,0),Bs,o,Fs,s,r),Hu.set(0,0),Bl.set(1,0),Wu.set(1,1);let a=t.ray.intersectTriangle(ta,Rr,ea,!1,Ar);if(a===null&&(na(Rr.set(-.5,.5,0),Bs,o,Fs,s,r),Bl.set(0,1),a=t.ray.intersectTriangle(ta,ea,Rr,!1,Ar),a===null))return;let l=t.ray.origin.distanceTo(Ar);l<t.near||l>t.far||e.push({distance:l,point:Ar.clone(),uv:pi.getInterpolation(Ar,ta,Rr,ea,Hu,Bl,Wu,new It),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function na(i,t,e,n,s,r){Os.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Cr.x=r*Os.x-s*Os.y,Cr.y=s*Os.x+r*Os.y):Cr.copy(Os),i.copy(t),i.x+=Cr.x,i.y+=Cr.y,i.applyMatrix4(qf)}var ya=class extends Qe{constructor(t=null,e=1,n=1,s,r,o,a,l,c=on,h=on,u,m){super(null,o,a,l,c,h,s,r,u,m),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zi=class extends Oe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ks=new re,Xu=new re,ia=[],qu=new Jn,Dp=new re,Ir=new Ge,Pr=new vi,an=class extends Ge{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new zi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Dp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Jn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ks),qu.copy(t.boundingBox).applyMatrix4(ks),this.boundingBox.union(qu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new vi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ks),Pr.copy(t.boundingSphere).applyMatrix4(ks),this.boundingSphere.union(Pr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ir.geometry=this.geometry,Ir.material=this.material,Ir.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pr.copy(this.boundingSphere),Pr.applyMatrix4(n),t.ray.intersectsSphere(Pr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ks),Xu.multiplyMatrices(n,ks),Ir.matrixWorld=Xu,Ir.raycast(t,ia);for(let o=0,a=ia.length;o<a;o++){let l=ia[o];l.instanceId=r,l.object=this,e.push(l)}ia.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new zi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ya(new Float32Array(s*this.count),s,this.count,nc,Wn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ol=new O,Lp=new O,Up=new Qt,$n=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ol.subVectors(n,e).cross(Lp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ol),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Up.getNormalMatrix(t),s=this.coplanarPoint(Ol).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ji=new vi,Np=new It(.5,.5),sa=new O,Ks=class{constructor(t=new $n,e=new $n,n=new $n,s=new $n,r=new $n,o=new $n){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=zn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],m=r[6],d=r[7],x=r[8],g=r[9],p=r[10],f=r[11],M=r[12],y=r[13],_=r[14],v=r[15];if(s[0].setComponents(c-o,d-h,f-x,v-M).normalize(),s[1].setComponents(c+o,d+h,f+x,v+M).normalize(),s[2].setComponents(c+a,d+u,f+g,v+y).normalize(),s[3].setComponents(c-a,d-u,f-g,v-y).normalize(),n)s[4].setComponents(l,m,p,_).normalize(),s[5].setComponents(c-l,d-m,f-p,v-_).normalize();else if(s[4].setComponents(c-l,d-m,f-p,v-_).normalize(),e===zn)s[5].setComponents(c+l,d+m,f+p,v+_).normalize();else if(e===kr)s[5].setComponents(l,m,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ji.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ji.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ji)}intersectsSprite(t){ji.center.set(0,0,0);let e=Np.distanceTo(t.center);return ji.radius=.7071067811865476+e,ji.applyMatrix4(t.matrixWorld),this.intersectsSphere(ji)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(sa.x=s.normal.x>0?t.max.x:t.min.x,sa.y=s.normal.y>0?t.max.y:t.min.y,sa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(sa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var js=class extends Vn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ut(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ma=new O,ba=new O,Yu=new re,Dr=new Vr,ra=new vi,kl=new O,Zu=new O,Sa=class extends Re{constructor(t=new ae,e=new js){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ma.fromBufferAttribute(e,s-1),ba.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ma.distanceTo(ba);t.setAttribute("lineDistance",new $t(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ra.copy(n.boundingSphere),ra.applyMatrix4(s),ra.radius+=r,t.ray.intersectsSphere(ra)===!1)return;Yu.copy(s).invert(),Dr.copy(t.ray).applyMatrix4(Yu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,m=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),x=Math.min(h.count,o.start+o.count);for(let g=d,p=x-1;g<p;g+=c){let f=h.getX(g),M=h.getX(g+1),y=oa(this,t,Dr,l,f,M,g);y&&e.push(y)}if(this.isLineLoop){let g=h.getX(x-1),p=h.getX(d),f=oa(this,t,Dr,l,g,p,x-1);f&&e.push(f)}}else{let d=Math.max(0,o.start),x=Math.min(m.count,o.start+o.count);for(let g=d,p=x-1;g<p;g+=c){let f=oa(this,t,Dr,l,g,g+1,g);f&&e.push(f)}if(this.isLineLoop){let g=oa(this,t,Dr,l,x-1,d,x-1);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function oa(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Ma.fromBufferAttribute(a,s),ba.fromBufferAttribute(a,r),e.distanceSqToSegment(Ma,ba,kl,Zu)>n)return;kl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(kl);if(!(c<t.near||c>t.far))return{distance:c,point:Zu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var $u=new O,Ju=new O,Jr=class extends Sa{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)$u.fromBufferAttribute(e,s),Ju.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+$u.distanceTo(Ju);t.setAttribute("lineDistance",new $t(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Kr=class extends Qe{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=on,this.minFilter=on,this.generateMipmaps=!1,this.needsUpdate=!0}};var Xe=class extends Qe{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},jr=class extends Qe{constructor(t,e,n=Xi,s,r,o,a=on,l=on,c,h=Hs,u=1){if(h!==Hs&&h!==rr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:t,height:e,depth:u};super(m,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ys(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Qr=class extends Qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var In=class i extends ae{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],m=[],d=[],x=0,g=[],p=n/2,f=0;M(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(m,3)),this.setAttribute("uv",new $t(d,2));function M(){let _=new O,v=new O,b=0,w=(e-t)/n;for(let E=0;E<=r;E++){let S=[],T=E/r,I=T*(e-t)+t;for(let C=0;C<=s;C++){let N=C/s,D=N*l+a,L=Math.sin(D),U=Math.cos(D);v.x=I*L,v.y=-T*n+p,v.z=I*U,u.push(v.x,v.y,v.z),_.set(L,w,U).normalize(),m.push(_.x,_.y,_.z),d.push(N,1-T),S.push(x++)}g.push(S)}for(let E=0;E<s;E++)for(let S=0;S<r;S++){let T=g[S][E],I=g[S+1][E],C=g[S+1][E+1],N=g[S][E+1];(t>0||S!==0)&&(h.push(T,I,N),b+=3),(e>0||S!==r-1)&&(h.push(I,C,N),b+=3)}c.addGroup(f,b,0),f+=b}function y(_){let v=x,b=new It,w=new O,E=0,S=_===!0?t:e,T=_===!0?1:-1;for(let C=1;C<=s;C++)u.push(0,p*T,0),m.push(0,T,0),d.push(.5,.5),x++;let I=x;for(let C=0;C<=s;C++){let D=C/s*l+a,L=Math.cos(D),U=Math.sin(D);w.x=S*U,w.y=p*T,w.z=S*L,u.push(w.x,w.y,w.z),m.push(0,T,0),b.x=L*.5+.5,b.y=U*.5*T+.5,d.push(b.x,b.y),x++}for(let C=0;C<s;C++){let N=v+C,D=I+C;_===!0?h.push(D,D+1,N):h.push(D+1,D,N),E+=3}c.addGroup(f,E,_===!0?1:2),f+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var to=class i extends ae{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(r.slice(),3)),this.setAttribute("uv",new $t(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let y=new O,_=new O,v=new O;for(let b=0;b<e.length;b+=3)d(e[b+0],y),d(e[b+1],_),d(e[b+2],v),l(y,_,v,M)}function l(M,y,_,v){let b=v+1,w=[];for(let E=0;E<=b;E++){w[E]=[];let S=M.clone().lerp(_,E/b),T=y.clone().lerp(_,E/b),I=b-E;for(let C=0;C<=I;C++)C===0&&E===b?w[E][C]=S:w[E][C]=S.clone().lerp(T,C/I)}for(let E=0;E<b;E++)for(let S=0;S<2*(b-E)-1;S++){let T=Math.floor(S/2);S%2===0?(m(w[E][T+1]),m(w[E+1][T]),m(w[E][T])):(m(w[E][T+1]),m(w[E+1][T+1]),m(w[E+1][T]))}}function c(M){let y=new O;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(M),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function h(){let M=new O;for(let y=0;y<r.length;y+=3){M.x=r[y+0],M.y=r[y+1],M.z=r[y+2];let _=p(M)/2/Math.PI+.5,v=f(M)/Math.PI+.5;o.push(_,1-v)}x(),u()}function u(){for(let M=0;M<o.length;M+=6){let y=o[M+0],_=o[M+2],v=o[M+4],b=Math.max(y,_,v),w=Math.min(y,_,v);b>.9&&w<.1&&(y<.2&&(o[M+0]+=1),_<.2&&(o[M+2]+=1),v<.2&&(o[M+4]+=1))}}function m(M){r.push(M.x,M.y,M.z)}function d(M,y){let _=M*3;y.x=t[_+0],y.y=t[_+1],y.z=t[_+2]}function x(){let M=new O,y=new O,_=new O,v=new O,b=new It,w=new It,E=new It;for(let S=0,T=0;S<r.length;S+=9,T+=6){M.set(r[S+0],r[S+1],r[S+2]),y.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),b.set(o[T+0],o[T+1]),w.set(o[T+2],o[T+3]),E.set(o[T+4],o[T+5]),v.copy(M).add(y).add(_).divideScalar(3);let I=p(v);g(b,T+0,M,I),g(w,T+2,y,I),g(E,T+4,_,I)}}function g(M,y,_,v){v<0&&M.x===1&&(o[y]=M.x-1),_.x===0&&_.z===0&&(o[y]=v/2/Math.PI+.5)}function p(M){return Math.atan2(M.z,-M.x)}function f(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},eo=class i extends to{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],m=n[s+1]-h,d=(o-h)/m;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new It:new O);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new O,s=[],r=[],o=[],a=new O,l=new re;for(let d=0;d<=t;d++){let x=d/t;s[d]=this.getTangentAt(x,new O)}r[0]=new O,o[0]=new O;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),m=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),m<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(ee(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,x))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ee(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let x=1;x<=t;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],d*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},no=class extends Pn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new It){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),m=l-this.aX,d=c-this.aY;l=m*h-d*u+this.aX,c=m*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},wa=class extends no{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function dh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let m=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;m*=h,d*=h,s(o,a,m,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var aa=new O,zl=new dh,Vl=new dh,Gl=new dh,Vi=class extends Pn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new O){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(aa.subVectors(s[0],s[1]).add(s[0]),c=aa);let u=s[a%r],m=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(aa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=aa),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(m),d),p=Math.pow(m.distanceToSquared(h),d);g<1e-4&&(g=1),x<1e-4&&(x=g),p<1e-4&&(p=g),zl.initNonuniformCatmullRom(c.x,u.x,m.x,h.x,x,g,p),Vl.initNonuniformCatmullRom(c.y,u.y,m.y,h.y,x,g,p),Gl.initNonuniformCatmullRom(c.z,u.z,m.z,h.z,x,g,p)}else this.curveType==="catmullrom"&&(zl.initCatmullRom(c.x,u.x,m.x,h.x,this.tension),Vl.initCatmullRom(c.y,u.y,m.y,h.y,this.tension),Gl.initCatmullRom(c.z,u.z,m.z,h.z,this.tension));return n.set(zl.calc(l),Vl.calc(l),Gl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ku(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Fp(i,t){let e=1-i;return e*e*t}function Bp(i,t){return 2*(1-i)*i*t}function Op(i,t){return i*i*t}function Nr(i,t,e,n){return Fp(i,t)+Bp(i,e)+Op(i,n)}function kp(i,t){let e=1-i;return e*e*e*t}function zp(i,t){let e=1-i;return 3*e*e*i*t}function Vp(i,t){return 3*(1-i)*i*i*t}function Gp(i,t){return i*i*i*t}function Fr(i,t,e,n,s){return kp(i,t)+zp(i,e)+Vp(i,n)+Gp(i,s)}var Ta=class extends Pn{constructor(t=new It,e=new It,n=new It,s=new It){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new It){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Fr(t,s.x,r.x,o.x,a.x),Fr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ea=class extends Pn{constructor(t=new O,e=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Fr(t,s.x,r.x,o.x,a.x),Fr(t,s.y,r.y,o.y,a.y),Fr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Aa=class extends Pn{constructor(t=new It,e=new It){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new It){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new It){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ca=class extends Pn{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ra=class extends Pn{constructor(t=new It,e=new It,n=new It){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new It){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Nr(t,s.x,r.x,o.x),Nr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},io=class extends Pn{constructor(t=new O,e=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Nr(t,s.x,r.x,o.x),Nr(t,s.y,r.y,o.y),Nr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ia=class extends Pn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new It){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Ku(a,l.x,c.x,h.x,u.x),Ku(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new It().fromArray(s))}return this}},Hp=Object.freeze({__proto__:null,ArcCurve:wa,CatmullRomCurve3:Vi,CubicBezierCurve:Ta,CubicBezierCurve3:Ea,EllipseCurve:no,LineCurve:Aa,LineCurve3:Ca,QuadraticBezierCurve:Ra,QuadraticBezierCurve3:io,SplineCurve:Ia});var so=class i extends to{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},ro=class i extends ae{constructor(t=[new It(0,-.5),new It(.5,0),new It(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ee(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new O,m=new It,d=new O,x=new O,g=new O,p=0,f=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:p=t[M+1].x-t[M].x,f=t[M+1].y-t[M].y,d.x=f*1,d.y=-p,d.z=f*0,g.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(g.x,g.y,g.z);break;default:p=t[M+1].x-t[M].x,f=t[M+1].y-t[M].y,d.x=f*1,d.y=-p,d.z=f*0,x.copy(d),d.x+=g.x,d.y+=g.y,d.z+=g.z,d.normalize(),l.push(d.x,d.y,d.z),g.copy(x)}for(let M=0;M<=e;M++){let y=n+M*h*s,_=Math.sin(y),v=Math.cos(y);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*_,u.y=t[b].y,u.z=t[b].x*v,o.push(u.x,u.y,u.z),m.x=M/e,m.y=b/(t.length-1),a.push(m.x,m.y);let w=l[3*b+0]*_,E=l[3*b+1],S=l[3*b+0]*v;c.push(w,E,S)}}for(let M=0;M<e;M++)for(let y=0;y<t.length-1;y++){let _=y+M*t.length,v=_,b=_+t.length,w=_+t.length+1,E=_+1;r.push(v,b,E),r.push(w,E,b)}this.setIndex(r),this.setAttribute("position",new $t(o,3)),this.setAttribute("uv",new $t(a,2)),this.setAttribute("normal",new $t(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Me=class i extends ae{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,m=e/l,d=[],x=[],g=[],p=[];for(let f=0;f<h;f++){let M=f*m-o;for(let y=0;y<c;y++){let _=y*u-r;x.push(_,-M,0),g.push(0,0,1),p.push(y/a),p.push(1-f/l)}}for(let f=0;f<l;f++)for(let M=0;M<a;M++){let y=M+c*f,_=M+c*(f+1),v=M+1+c*(f+1),b=M+1+c*f;d.push(y,_,b),d.push(_,v,b)}this.setIndex(d),this.setAttribute("position",new $t(x,3)),this.setAttribute("normal",new $t(g,3)),this.setAttribute("uv",new $t(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Gn=class i extends ae{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new O,m=new O,d=[],x=[],g=[],p=[];for(let f=0;f<=n;f++){let M=[],y=f/n,_=0;f===0&&o===0?_=.5/e:f===n&&l===Math.PI&&(_=-.5/e);for(let v=0;v<=e;v++){let b=v/e;u.x=-t*Math.cos(s+b*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(s+b*r)*Math.sin(o+y*a),x.push(u.x,u.y,u.z),m.copy(u).normalize(),g.push(m.x,m.y,m.z),p.push(b+_,1-y),M.push(c++)}h.push(M)}for(let f=0;f<n;f++)for(let M=0;M<e;M++){let y=h[f][M+1],_=h[f][M],v=h[f+1][M],b=h[f+1][M+1];(f!==0||o>0)&&d.push(y,_,b),(f!==n-1||l<Math.PI)&&d.push(_,v,b)}this.setIndex(d),this.setAttribute("position",new $t(x,3)),this.setAttribute("normal",new $t(g,3)),this.setAttribute("uv",new $t(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ue=class i extends ae{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new O,u=new O,m=new O;for(let d=0;d<=n;d++)for(let x=0;x<=s;x++){let g=x/s*r,p=d/n*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(g),u.y=(t+e*Math.cos(p))*Math.sin(g),u.z=e*Math.sin(p),a.push(u.x,u.y,u.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),m.subVectors(u,h).normalize(),l.push(m.x,m.y,m.z),c.push(x/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let x=1;x<=s;x++){let g=(s+1)*d+x-1,p=(s+1)*(d-1)+x-1,f=(s+1)*(d-1)+x,M=(s+1)*d+x;o.push(g,p,M),o.push(p,f,M)}this.setIndex(o),this.setAttribute("position",new $t(a,3)),this.setAttribute("normal",new $t(l,3)),this.setAttribute("uv",new $t(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var oo=class i extends ae{constructor(t=new io(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new O,l=new O,c=new It,h=new O,u=[],m=[],d=[],x=[];g(),this.setIndex(x),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(m,3)),this.setAttribute("uv",new $t(d,2));function g(){for(let y=0;y<e;y++)p(y);p(r===!1?e:0),M(),f()}function p(y){h=t.getPointAt(y/e,h);let _=o.normals[y],v=o.binormals[y];for(let b=0;b<=s;b++){let w=b/s*Math.PI*2,E=Math.sin(w),S=-Math.cos(w);l.x=S*_.x+E*v.x,l.y=S*_.y+E*v.y,l.z=S*_.z+E*v.z,l.normalize(),m.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function f(){for(let y=1;y<=e;y++)for(let _=1;_<=s;_++){let v=(s+1)*(y-1)+(_-1),b=(s+1)*y+(_-1),w=(s+1)*y+_,E=(s+1)*(y-1)+_;x.push(v,b,E),x.push(b,w,E)}}function M(){for(let y=0;y<=e;y++)for(let _=0;_<=s;_++)c.x=y/e,c.y=_/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Hp[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var je=class extends Vn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uc,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ao=class extends je{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new It(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ee(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ut(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ut(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ut(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var dn=class extends Vn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uc,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=Ja,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Pa=class extends Vn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Df,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Da=class extends Vn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ca(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Wp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ss=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},La=class extends ss{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wl,endingEnd:Wl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Xl:r=t,a=2*e-n;break;case ql:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Xl:o=t,l=2*n-e;break;case ql:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,m=this._weightPrev,d=this._weightNext,x=(n-e)/(s-e),g=x*x,p=g*x,f=-m*p+2*m*g-m*x,M=(1+m)*p+(-1.5-2*m)*g+(-.5+m)*x+1,y=(-1-d)*p+(1.5+d)*g+.5*x,_=d*p-d*g;for(let v=0;v!==a;++v)r[v]=f*o[h+v]+M*o[c+v]+y*o[l+v]+_*o[u+v];return r}},Ua=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let m=0;m!==a;++m)r[m]=o[c+m]*u+o[l+m]*h;return r}},Na=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},wn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ca(e,this.TimeBufferType),this.values=ca(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ca(t.times,Array),values:ca(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Na(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ua(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new La(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Br:e=this.InterpolantFactoryMethodDiscrete;break;case da:e=this.InterpolantFactoryMethodLinear;break;case la:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Br;case this.InterpolantFactoryMethodLinear:return da;case this.InterpolantFactoryMethodSmooth:return la}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Wp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===la,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,m=u-n,d=u+n;for(let x=0;x!==n;++x){let g=e[u+x];if(g!==e[m+x]||g!==e[d+x]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,m=o*n;for(let d=0;d!==n;++d)e[m+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};wn.prototype.ValueTypeName="";wn.prototype.TimeBufferType=Float32Array;wn.prototype.ValueBufferType=Float32Array;wn.prototype.DefaultInterpolation=da;var Gi=class extends wn{constructor(t,e,n){super(t,e,n)}};Gi.prototype.ValueTypeName="bool";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Br;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Fa=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}};Fa.prototype.ValueTypeName="color";var Ba=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}};Ba.prototype.ValueTypeName="number";var Oa=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)fn.slerpFlat(r,0,o,c-a,o,c,l);return r}},co=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Oa(this.times,this.values,this.getValueSize(),t)}};co.prototype.ValueTypeName="quaternion";co.prototype.InterpolantFactoryMethodSmooth=void 0;var Hi=class extends wn{constructor(t,e,n){super(t,e,n)}};Hi.prototype.ValueTypeName="string";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=Br;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var ka=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}};ka.prototype.ValueTypeName="vector";var ha={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},za=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,m=c.length;u<m;u+=2){let d=c[u],x=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Yf=new za,Qs=class{constructor(t){this.manager=t!==void 0?t:Yf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Qs.DEFAULT_MATERIAL_NAME="__DEFAULT";var zs=new WeakMap,Va=class extends Qs{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=ha.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=zs.get(o);u===void 0&&(u=[],zs.set(o,u)),u.push({onLoad:e,onError:s})}return o}let a=Xs("img");function l(){h(),e&&e(this);let u=zs.get(this)||[];for(let m=0;m<u.length;m++){let d=u[m];d.onLoad&&d.onLoad(this)}zs.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),ha.remove(`image:${t}`);let m=zs.get(this)||[];for(let d=0;d<m.length;d++){let x=m[d];x.onError&&x.onError(u)}zs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ha.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}};var lo=class extends Qs{constructor(t){super(t)}load(t,e,n,s){let r=new Qe,o=new Va(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},ho=class extends Re{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},uo=class extends ho{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Hl=new re,ju=new O,Qu=new O,Zl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new It(512,512),this.mapType=Hn,this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ks,this._frameExtents=new It(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;ju.setFromMatrixPosition(t.matrixWorld),e.position.copy(ju),Qu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Qu),e.updateMatrixWorld(),Hl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Hl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var rs=class extends Xr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},$l=class extends Zl{constructor(){super(new rs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},tr=class extends ho{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.shadow=new $l}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var fo=class extends ae{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ga=class extends Ve{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var ph="\\[\\]\\.:\\/",Xp=new RegExp("["+ph+"]","g"),mh="[^"+ph+"]",qp="[^"+ph.replace("\\.","")+"]",Yp=/((?:WC+[\/:])*)/.source.replace("WC",mh),Zp=/(WCOD+)?/.source.replace("WCOD",qp),$p=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mh),Jp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mh),Kp=new RegExp("^"+Yp+Zp+$p+Jp+"$"),jp=["material","materials","bones","map"],Jl=class{constructor(t,e,n){let s=n||Ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ee=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Xp,"")}static parseTrackName(t){let e=Kp.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);jp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ee.Composite=Jl;Ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ee.prototype.GetterByBindingType=[Ee.prototype._getValue_direct,Ee.prototype._getValue_array,Ee.prototype._getValue_arrayElement,Ee.prototype._getValue_toArray];Ee.prototype.SetterByBindingTypeAndVersioning=[[Ee.prototype._setValue_direct,Ee.prototype._setValue_direct_setNeedsUpdate,Ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_array,Ee.prototype._setValue_array_setNeedsUpdate,Ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_arrayElement,Ee.prototype._setValue_arrayElement_setNeedsUpdate,Ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_fromArray,Ee.prototype._setValue_fromArray_setNeedsUpdate,Ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vv=new Float32Array(1);function gh(i,t,e,n){let s=Qp(n);switch(e){case rh:return i*t;case nc:return i*t/s.components*s.byteLength;case ic:return i*t/s.components*s.byteLength;case ah:return i*t*2/s.components*s.byteLength;case sc:return i*t*2/s.components*s.byteLength;case oh:return i*t*3/s.components*s.byteLength;case Dn:return i*t*4/s.components*s.byteLength;case rc:return i*t*4/s.components*s.byteLength;case xo:case _o:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case vo:case yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ac:case lc:return Math.max(i,16)*Math.max(t,8)/4;case oc:case cc:return Math.max(i,8)*Math.max(t,8)/2;case hc:case uc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case fc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case dc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case pc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case mc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case gc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case xc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case _c:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case vc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case yc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Mc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case bc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Sc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case wc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Tc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ec:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ac:case Cc:case Rc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ic:case Pc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Dc:case Lc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Qp(i){switch(i){case Hn:case eh:return{byteLength:1,components:1};case nr:case nh:case ir:return{byteLength:2,components:1};case tc:case ec:return{byteLength:2,components:4};case Xi:case Qa:case Wn:return{byteLength:4,components:1};case ih:case sh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function xd(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function sm(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,m=i.createBuffer();i.bindBuffer(l,m),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:m,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,x)=>d.start-x.start);let m=0;for(let d=1;d<u.length;d++){let x=u[m],g=u[d];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++m,u[m]=g)}u.length=m+1;for(let d=0,x=u.length;d<x;d++){let g=u[d];i.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var rm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,om=`#ifdef USE_ALPHAHASH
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
#endif`,am=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,um=`#ifdef USE_AOMAP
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
#endif`,fm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dm=`#ifdef USE_BATCHING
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
#endif`,pm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_m=`#ifdef USE_IRIDESCENCE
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
#endif`,vm=`#ifdef USE_BUMPMAP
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
#endif`,ym=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Tm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Em=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Am=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Cm=`#define PI 3.141592653589793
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
} // validated`,Rm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Im=`vec3 transformedNormal = objectNormal;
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
#endif`,Pm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Um=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Nm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bm=`#ifdef USE_ENVMAP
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
#endif`,Om=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,km=`#ifdef USE_ENVMAP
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
#endif`,zm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vm=`#ifdef USE_ENVMAP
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
#endif`,Gm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qm=`#ifdef USE_GRADIENTMAP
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
}`,Ym=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jm=`uniform bool receiveShadow;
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
#endif`,Km=`#ifdef USE_ENVMAP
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
#endif`,jm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ng=`PhysicalMaterial material;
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
#endif`,ig=`struct PhysicalMaterial {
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
}`,sg=`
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
#endif`,rg=`#if defined( RE_IndirectDiffuse )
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
#endif`,og=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ag=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ug=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pg=`#if defined( USE_POINTS_UV )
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
#endif`,mg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_g=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yg=`#ifdef USE_MORPHTARGETS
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
#endif`,Mg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Eg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ag=`#ifdef USE_NORMALMAP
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
#endif`,Cg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ig=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ug=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ng=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Og=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hg=`float getShadowMask() {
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
}`,Wg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xg=`#ifdef USE_SKINNING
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
#endif`,qg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yg=`#ifdef USE_SKINNING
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
#endif`,Zg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$g=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jg=`#ifdef USE_TRANSMISSION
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
#endif`,Qg=`#ifdef USE_TRANSMISSION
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
#endif`,t1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,s1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,r1=`uniform sampler2D t2D;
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
}`,o1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,c1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h1=`#include <common>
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
}`,u1=`#if DEPTH_PACKING == 3200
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
}`,f1=`#define DISTANCE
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
}`,d1=`#define DISTANCE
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
}`,p1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,m1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g1=`uniform float scale;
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
}`,x1=`uniform vec3 diffuse;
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
}`,_1=`#include <common>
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
}`,v1=`uniform vec3 diffuse;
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
}`,y1=`#define LAMBERT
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
}`,M1=`#define LAMBERT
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
}`,b1=`#define MATCAP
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
}`,S1=`#define MATCAP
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
}`,w1=`#define NORMAL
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
}`,T1=`#define NORMAL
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
}`,E1=`#define PHONG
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
}`,A1=`#define PHONG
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
}`,C1=`#define STANDARD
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
}`,R1=`#define STANDARD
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
}`,I1=`#define TOON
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
}`,P1=`#define TOON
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
}`,D1=`uniform float size;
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
}`,L1=`uniform vec3 diffuse;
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
}`,U1=`#include <common>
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
}`,N1=`uniform vec3 color;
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
}`,F1=`uniform float rotation;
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
}`,B1=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:rm,alphahash_pars_fragment:om,alphamap_fragment:am,alphamap_pars_fragment:cm,alphatest_fragment:lm,alphatest_pars_fragment:hm,aomap_fragment:um,aomap_pars_fragment:fm,batching_pars_vertex:dm,batching_vertex:pm,begin_vertex:mm,beginnormal_vertex:gm,bsdfs:xm,iridescence_fragment:_m,bumpmap_pars_fragment:vm,clipping_planes_fragment:ym,clipping_planes_pars_fragment:Mm,clipping_planes_pars_vertex:bm,clipping_planes_vertex:Sm,color_fragment:wm,color_pars_fragment:Tm,color_pars_vertex:Em,color_vertex:Am,common:Cm,cube_uv_reflection_fragment:Rm,defaultnormal_vertex:Im,displacementmap_pars_vertex:Pm,displacementmap_vertex:Dm,emissivemap_fragment:Lm,emissivemap_pars_fragment:Um,colorspace_fragment:Nm,colorspace_pars_fragment:Fm,envmap_fragment:Bm,envmap_common_pars_fragment:Om,envmap_pars_fragment:km,envmap_pars_vertex:zm,envmap_physical_pars_fragment:Km,envmap_vertex:Vm,fog_vertex:Gm,fog_pars_vertex:Hm,fog_fragment:Wm,fog_pars_fragment:Xm,gradientmap_pars_fragment:qm,lightmap_pars_fragment:Ym,lights_lambert_fragment:Zm,lights_lambert_pars_fragment:$m,lights_pars_begin:Jm,lights_toon_fragment:jm,lights_toon_pars_fragment:Qm,lights_phong_fragment:tg,lights_phong_pars_fragment:eg,lights_physical_fragment:ng,lights_physical_pars_fragment:ig,lights_fragment_begin:sg,lights_fragment_maps:rg,lights_fragment_end:og,logdepthbuf_fragment:ag,logdepthbuf_pars_fragment:cg,logdepthbuf_pars_vertex:lg,logdepthbuf_vertex:hg,map_fragment:ug,map_pars_fragment:fg,map_particle_fragment:dg,map_particle_pars_fragment:pg,metalnessmap_fragment:mg,metalnessmap_pars_fragment:gg,morphinstance_vertex:xg,morphcolor_vertex:_g,morphnormal_vertex:vg,morphtarget_pars_vertex:yg,morphtarget_vertex:Mg,normal_fragment_begin:bg,normal_fragment_maps:Sg,normal_pars_fragment:wg,normal_pars_vertex:Tg,normal_vertex:Eg,normalmap_pars_fragment:Ag,clearcoat_normal_fragment_begin:Cg,clearcoat_normal_fragment_maps:Rg,clearcoat_pars_fragment:Ig,iridescence_pars_fragment:Pg,opaque_fragment:Dg,packing:Lg,premultiplied_alpha_fragment:Ug,project_vertex:Ng,dithering_fragment:Fg,dithering_pars_fragment:Bg,roughnessmap_fragment:Og,roughnessmap_pars_fragment:kg,shadowmap_pars_fragment:zg,shadowmap_pars_vertex:Vg,shadowmap_vertex:Gg,shadowmask_pars_fragment:Hg,skinbase_vertex:Wg,skinning_pars_vertex:Xg,skinning_vertex:qg,skinnormal_vertex:Yg,specularmap_fragment:Zg,specularmap_pars_fragment:$g,tonemapping_fragment:Jg,tonemapping_pars_fragment:Kg,transmission_fragment:jg,transmission_pars_fragment:Qg,uv_pars_fragment:t1,uv_pars_vertex:e1,uv_vertex:n1,worldpos_vertex:i1,background_vert:s1,background_frag:r1,backgroundCube_vert:o1,backgroundCube_frag:a1,cube_vert:c1,cube_frag:l1,depth_vert:h1,depth_frag:u1,distanceRGBA_vert:f1,distanceRGBA_frag:d1,equirect_vert:p1,equirect_frag:m1,linedashed_vert:g1,linedashed_frag:x1,meshbasic_vert:_1,meshbasic_frag:v1,meshlambert_vert:y1,meshlambert_frag:M1,meshmatcap_vert:b1,meshmatcap_frag:S1,meshnormal_vert:w1,meshnormal_frag:T1,meshphong_vert:E1,meshphong_frag:A1,meshphysical_vert:C1,meshphysical_frag:R1,meshtoon_vert:I1,meshtoon_frag:P1,points_vert:D1,points_frag:L1,shadow_vert:U1,shadow_frag:N1,sprite_vert:F1,sprite_frag:B1},At={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new It(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new It(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},jn={basic:{uniforms:cn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:cn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Ut(0)}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:cn([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:cn([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:cn([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Ut(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:cn([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:cn([At.points,At.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:cn([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:cn([At.common,At.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:cn([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:cn([At.sprite,At.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distanceRGBA:{uniforms:cn([At.common,At.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distanceRGBA_vert,fragmentShader:ie.distanceRGBA_frag},shadow:{uniforms:cn([At.lights,At.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};jn.physical={uniforms:cn([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new It(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new It},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new It},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};var Nc={r:0,b:0,g:0},hs=new Cn,O1=new re;function k1(i,t,e,n,s,r,o){let a=new Ut(0),l=r===!0?0:1,c,h,u=null,m=0,d=null;function x(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function g(y){let _=!1,v=x(y);v===null?f(a,l):v&&v.isColor&&(f(v,1),_=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(y,_){let v=x(_);v&&(v.isCubeTexture||v.mapping===mo)?(h===void 0&&(h=new Ge(new Rn(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:ls(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,w,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),hs.copy(_.backgroundRotation),hs.x*=-1,hs.y*=-1,hs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(hs.y*=-1,hs.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(O1.makeRotationFromEuler(hs)),h.material.toneMapped=le.getTransfer(v.colorSpace)!==pe,(u!==v||m!==v.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,m=v.version,d=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Ge(new Me(2,2),new tn({name:"BackgroundMaterial",uniforms:ls(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=le.getTransfer(v.colorSpace)!==pe,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||m!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,m=v.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function f(y,_){y.getRGB(Nc,fh(i)),n.buffers.color.setClear(Nc.r,Nc.g,Nc.b,_,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),l=_,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,f(a,l)},render:g,addToRenderList:p,dispose:M}}function z1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=m(null),r=s,o=!1;function a(T,I,C,N,D){let L=!1,U=u(N,C,I);r!==U&&(r=U,c(r.object)),L=d(T,N,C,D),L&&x(T,N,C,D),D!==null&&t.update(D,i.ELEMENT_ARRAY_BUFFER),(L||o)&&(o=!1,_(T,I,C,N),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return i.createVertexArray()}function c(T){return i.bindVertexArray(T)}function h(T){return i.deleteVertexArray(T)}function u(T,I,C){let N=C.wireframe===!0,D=n[T.id];D===void 0&&(D={},n[T.id]=D);let L=D[I.id];L===void 0&&(L={},D[I.id]=L);let U=L[N];return U===void 0&&(U=m(l()),L[N]=U),U}function m(T){let I=[],C=[],N=[];for(let D=0;D<e;D++)I[D]=0,C[D]=0,N[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:C,attributeDivisors:N,object:T,attributes:{},index:null}}function d(T,I,C,N){let D=r.attributes,L=I.attributes,U=0,G=C.getAttributes();for(let F in G)if(G[F].location>=0){let it=D[F],ht=L[F];if(ht===void 0&&(F==="instanceMatrix"&&T.instanceMatrix&&(ht=T.instanceMatrix),F==="instanceColor"&&T.instanceColor&&(ht=T.instanceColor)),it===void 0||it.attribute!==ht||ht&&it.data!==ht.data)return!0;U++}return r.attributesNum!==U||r.index!==N}function x(T,I,C,N){let D={},L=I.attributes,U=0,G=C.getAttributes();for(let F in G)if(G[F].location>=0){let it=L[F];it===void 0&&(F==="instanceMatrix"&&T.instanceMatrix&&(it=T.instanceMatrix),F==="instanceColor"&&T.instanceColor&&(it=T.instanceColor));let ht={};ht.attribute=it,it&&it.data&&(ht.data=it.data),D[F]=ht,U++}r.attributes=D,r.attributesNum=U,r.index=N}function g(){let T=r.newAttributes;for(let I=0,C=T.length;I<C;I++)T[I]=0}function p(T){f(T,0)}function f(T,I){let C=r.newAttributes,N=r.enabledAttributes,D=r.attributeDivisors;C[T]=1,N[T]===0&&(i.enableVertexAttribArray(T),N[T]=1),D[T]!==I&&(i.vertexAttribDivisor(T,I),D[T]=I)}function M(){let T=r.newAttributes,I=r.enabledAttributes;for(let C=0,N=I.length;C<N;C++)I[C]!==T[C]&&(i.disableVertexAttribArray(C),I[C]=0)}function y(T,I,C,N,D,L,U){U===!0?i.vertexAttribIPointer(T,I,C,D,L):i.vertexAttribPointer(T,I,C,N,D,L)}function _(T,I,C,N){g();let D=N.attributes,L=C.getAttributes(),U=I.defaultAttributeValues;for(let G in L){let F=L[G];if(F.location>=0){let Y=D[G];if(Y===void 0&&(G==="instanceMatrix"&&T.instanceMatrix&&(Y=T.instanceMatrix),G==="instanceColor"&&T.instanceColor&&(Y=T.instanceColor)),Y!==void 0){let it=Y.normalized,ht=Y.itemSize,xt=t.get(Y);if(xt===void 0)continue;let Ot=xt.buffer,Rt=xt.type,Zt=xt.bytesPerElement,X=Rt===i.INT||Rt===i.UNSIGNED_INT||Y.gpuType===Qa;if(Y.isInterleavedBufferAttribute){let j=Y.data,ut=j.stride,Tt=Y.offset;if(j.isInstancedInterleavedBuffer){for(let wt=0;wt<F.locationSize;wt++)f(F.location+wt,j.meshPerAttribute);T.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let wt=0;wt<F.locationSize;wt++)p(F.location+wt);i.bindBuffer(i.ARRAY_BUFFER,Ot);for(let wt=0;wt<F.locationSize;wt++)y(F.location+wt,ht/F.locationSize,Rt,it,ut*Zt,(Tt+ht/F.locationSize*wt)*Zt,X)}else{if(Y.isInstancedBufferAttribute){for(let j=0;j<F.locationSize;j++)f(F.location+j,Y.meshPerAttribute);T.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let j=0;j<F.locationSize;j++)p(F.location+j);i.bindBuffer(i.ARRAY_BUFFER,Ot);for(let j=0;j<F.locationSize;j++)y(F.location+j,ht/F.locationSize,Rt,it,ht*Zt,ht/F.locationSize*j*Zt,X)}}else if(U!==void 0){let it=U[G];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(F.location,it);break;case 3:i.vertexAttrib3fv(F.location,it);break;case 4:i.vertexAttrib4fv(F.location,it);break;default:i.vertexAttrib1fv(F.location,it)}}}}M()}function v(){E();for(let T in n){let I=n[T];for(let C in I){let N=I[C];for(let D in N)h(N[D].object),delete N[D];delete I[C]}delete n[T]}}function b(T){if(n[T.id]===void 0)return;let I=n[T.id];for(let C in I){let N=I[C];for(let D in N)h(N[D].object),delete N[D];delete I[C]}delete n[T.id]}function w(T){for(let I in n){let C=n[I];if(C[T.id]===void 0)continue;let N=C[T.id];for(let D in N)h(N[D].object),delete N[D];delete C[T.id]}}function E(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:S,dispose:v,releaseStatesOfGeometry:b,releaseStatesOfProgram:w,initAttributes:g,enableAttribute:p,disableUnusedAttributes:M}}function V1(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let x=0;x<u;x++)d+=h[x];e.update(d,n,1)}function l(c,h,u,m){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let x=0;x<c.length;x++)o(c[x],h[x],m[x]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,m,0,u);let x=0;for(let g=0;g<u;g++)x+=h[g]*m[g];e.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function G1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==Dn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let E=w===ir&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Hn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Wn&&!E)}function l(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=x>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:m,maxTextures:d,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:v,maxSamples:b}}function H1(i){let t=this,e=null,n=0,s=!1,r=!1,o=new $n,a=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,m){let d=u.length!==0||m||n!==0||s;return s=m,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,m){e=h(u,m,0)},this.setState=function(u,m,d){let x=u.clippingPlanes,g=u.clipIntersection,p=u.clipShadows,f=i.get(u);if(!s||x===null||x.length===0||r&&!p)r?h(null):c();else{let M=r?0:n,y=M*4,_=f.clippingState||null;l.value=_,_=h(x,m,y,d);for(let v=0;v!==y;++v)_[v]=e[v];f.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,m,d,x){let g=u!==null?u.length:0,p=null;if(g!==0){if(p=l.value,x!==!0||p===null){let f=d+g*4,M=m.matrixWorldInverse;a.getNormalMatrix(M),(p===null||p.length<f)&&(p=new Float32Array(f));for(let y=0,_=d;y!==g;++y,_+=4)o.copy(u[y]).applyMatrix4(M,a),o.normal.toArray(p,_),p[_+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,p}}function W1(i){let t=new WeakMap;function e(o,a){return a===er?o.mapping=os:a===Ka&&(o.mapping=as),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===er||a===Ka)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new va(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ar=4,Zf=[.125,.215,.35,.446,.526,.582],ds=20,xh=new rs,$f=new Ut,_h=null,vh=0,yh=0,Mh=!1,fs=(1+Math.sqrt(5))/2,or=1/fs,Jf=[new O(-fs,or,0),new O(fs,or,0),new O(-or,0,fs),new O(or,0,fs),new O(0,fs,-or),new O(0,fs,or),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],X1=new O,Oc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=X1}=r;_h=this._renderer.getRenderTarget(),vh=this._renderer.getActiveCubeFace(),yh=this._renderer.getActiveMipmapLevel(),Mh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(_h,vh,yh),this._renderer.xr.enabled=Mh,t.scissorTest=!1,Fc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===os||t.mapping===as?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),_h=this._renderer.getRenderTarget(),vh=this._renderer.getActiveCubeFace(),yh=this._renderer.getActiveMipmapLevel(),Mh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:un,minFilter:un,generateMipmaps:!1,type:ir,format:Dn,colorSpace:ns,depthBuffer:!1},s=Kf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Kf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=q1(r)),this._blurMaterial=Y1(r,t,e)}return s}_compileMaterial(t){let e=new Ge(this._lodPlanes[0],t);this._renderer.compile(e,xh)}_sceneToCubeUV(t,e,n,s,r){let l=new Ve(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,m=u.autoClear,d=u.toneMapping;u.getClearColor($f),u.toneMapping=bi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let g=new se({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),p=new Ge(new Rn,g),f=!1,M=t.background;M?M.isColor&&(g.color.copy(M),t.background=null,f=!0):(g.color.copy($f),f=!0);for(let y=0;y<6;y++){let _=y%3;_===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):_===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));let v=this._cubeSize;Fc(s,_*v,y>2?v:0,v,v),u.setRenderTarget(s),f&&u.render(p,l),u.render(t,l)}p.geometry.dispose(),p.material.dispose(),u.toneMapping=d,u.autoClear=m,t.background=M}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===os||t.mapping===as;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=jf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ge(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Fc(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,xh)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Jf[(s-r-1)%Jf.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ge(this._lodPlanes[s],c),m=c.uniforms,d=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ds-1),g=r/x,p=isFinite(r)?1+Math.floor(h*g):ds;p>ds&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ds}`);let f=[],M=0;for(let w=0;w<ds;++w){let E=w/g,S=Math.exp(-E*E/2);f.push(S),w===0?M+=S:w<p&&(M+=2*S)}for(let w=0;w<f.length;w++)f[w]=f[w]/M;m.envMap.value=t.texture,m.samples.value=p,m.weights.value=f,m.latitudinal.value=o==="latitudinal",a&&(m.poleAxis.value=a);let{_lodMax:y}=this;m.dTheta.value=x,m.mipInt.value=y-n;let _=this._sizeLods[s],v=3*_*(s>y-ar?s-y+ar:0),b=4*(this._cubeSize-_);Fc(e,v,b,3*_,2*_),l.setRenderTarget(e),l.render(u,xh)}};function q1(i){let t=[],e=[],n=[],s=i,r=i-ar+1+Zf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-ar?l=Zf[o-i+ar-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,m=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,x=6,g=3,p=2,f=1,M=new Float32Array(g*x*d),y=new Float32Array(p*x*d),_=new Float32Array(f*x*d);for(let b=0;b<d;b++){let w=b%3*2/3-1,E=b>2?0:-1,S=[w,E,0,w+2/3,E,0,w+2/3,E+1,0,w,E,0,w+2/3,E+1,0,w,E+1,0];M.set(S,g*x*b),y.set(m,p*x*b);let T=[b,b,b,b,b,b];_.set(T,f*x*b)}let v=new ae;v.setAttribute("position",new Oe(M,g)),v.setAttribute("uv",new Oe(y,p)),v.setAttribute("faceIndex",new Oe(_,f)),t.push(v),s>ar&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Kf(i,t,e){let n=new gn(i,t,e);return n.texture.mapping=mo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Fc(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Y1(i,t,e){let n=new Float32Array(ds),s=new O(0,1,0);return new tn({name:"SphericalGaussianBlur",defines:{n:ds,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ph(),fragmentShader:`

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
		`,blending:yi,depthTest:!1,depthWrite:!1})}function jf(){return new tn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ph(),fragmentShader:`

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
		`,blending:yi,depthTest:!1,depthWrite:!1})}function Qf(){return new tn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ph(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:yi,depthTest:!1,depthWrite:!1})}function Ph(){return`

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
	`}function Z1(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===er||l===Ka,h=l===os||l===as;if(c||h){let u=t.get(a),m=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==m)return e===null&&(e=new Oc(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Oc(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function $1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&qs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function J1(i,t,e,n){let s={},r=new WeakMap;function o(u){let m=u.target;m.index!==null&&t.remove(m.index);for(let x in m.attributes)t.remove(m.attributes[x]);m.removeEventListener("dispose",o),delete s[m.id];let d=r.get(m);d&&(t.remove(d),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function a(u,m){return s[m.id]===!0||(m.addEventListener("dispose",o),s[m.id]=!0,e.memory.geometries++),m}function l(u){let m=u.attributes;for(let d in m)t.update(m[d],i.ARRAY_BUFFER)}function c(u){let m=[],d=u.index,x=u.attributes.position,g=0;if(d!==null){let M=d.array;g=d.version;for(let y=0,_=M.length;y<_;y+=3){let v=M[y+0],b=M[y+1],w=M[y+2];m.push(v,b,b,w,w,v)}}else if(x!==void 0){let M=x.array;g=x.version;for(let y=0,_=M.length/3-1;y<_;y+=3){let v=y+0,b=y+1,w=y+2;m.push(v,b,b,w,w,v)}}else return;let p=new(uh(m)?Wr:Hr)(m,1);p.version=g;let f=r.get(u);f&&t.remove(f),r.set(u,p)}function h(u){let m=r.get(u);if(m){let d=u.index;d!==null&&m.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function K1(i,t,e){let n;function s(m){n=m}let r,o;function a(m){r=m.type,o=m.bytesPerElement}function l(m,d){i.drawElements(n,d,r,m*o),e.update(d,n,1)}function c(m,d,x){x!==0&&(i.drawElementsInstanced(n,d,r,m*o,x),e.update(d,n,x))}function h(m,d,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,m,0,x);let p=0;for(let f=0;f<x;f++)p+=d[f];e.update(p,n,1)}function u(m,d,x,g){if(x===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<m.length;f++)c(m[f]/o,d[f],g[f]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,r,m,0,g,0,x);let f=0;for(let M=0;M<x;M++)f+=d[M]*g[M];e.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function j1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Q1(i,t,e){let n=new WeakMap,s=new xe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,m=n.get(a);if(m===void 0||m.count!==u){let S=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",S)};m!==void 0&&m.texture.dispose();let d=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],y=0;d===!0&&(y=1),x===!0&&(y=2),g===!0&&(y=3);let _=a.attributes.position.count*y,v=1;_>t.maxTextureSize&&(v=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let b=new Float32Array(_*v*4*u),w=new zr(b,_,v,u);w.type=Wn,w.needsUpdate=!0;let E=y*4;for(let T=0;T<u;T++){let I=p[T],C=f[T],N=M[T],D=_*v*4*T;for(let L=0;L<I.count;L++){let U=L*E;d===!0&&(s.fromBufferAttribute(I,L),b[D+U+0]=s.x,b[D+U+1]=s.y,b[D+U+2]=s.z,b[D+U+3]=0),x===!0&&(s.fromBufferAttribute(C,L),b[D+U+4]=s.x,b[D+U+5]=s.y,b[D+U+6]=s.z,b[D+U+7]=0),g===!0&&(s.fromBufferAttribute(N,L),b[D+U+8]=s.x,b[D+U+9]=s.y,b[D+U+10]=s.z,b[D+U+11]=N.itemSize===4?s.w:1)}}m={count:u,texture:w,size:new It(_,v)},n.set(a,m),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let g=0;g<c.length;g++)d+=c[g];let x=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",m.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:r}}function tx(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let m=l.skeleton;s.get(m)!==c&&(m.update(),s.set(m,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var _d=new Qe,td=new jr(1,1),vd=new zr,yd=new xa,Md=new qr,ed=[],nd=[],id=new Float32Array(16),sd=new Float32Array(9),rd=new Float32Array(4);function lr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ed[s];if(r===void 0&&(r=new Float32Array(s),ed[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function qe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ye(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function zc(i,t){let e=nd[t];e===void 0&&(e=new Int32Array(t),nd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ex(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function nx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2fv(this.addr,t),Ye(e,t)}}function ix(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(qe(e,t))return;i.uniform3fv(this.addr,t),Ye(e,t)}}function sx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4fv(this.addr,t),Ye(e,t)}}function rx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;rd.set(n),i.uniformMatrix2fv(this.addr,!1,rd),Ye(e,n)}}function ox(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;sd.set(n),i.uniformMatrix3fv(this.addr,!1,sd),Ye(e,n)}}function ax(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,n))return;id.set(n),i.uniformMatrix4fv(this.addr,!1,id),Ye(e,n)}}function cx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function lx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2iv(this.addr,t),Ye(e,t)}}function hx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;i.uniform3iv(this.addr,t),Ye(e,t)}}function ux(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4iv(this.addr,t),Ye(e,t)}}function fx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function dx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2uiv(this.addr,t),Ye(e,t)}}function px(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;i.uniform3uiv(this.addr,t),Ye(e,t)}}function mx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4uiv(this.addr,t),Ye(e,t)}}function gx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(td.compareFunction=ch,r=td):r=_d,e.setTexture2D(t||r,s)}function xx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||yd,s)}function _x(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Md,s)}function vx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||vd,s)}function yx(i){switch(i){case 5126:return ex;case 35664:return nx;case 35665:return ix;case 35666:return sx;case 35674:return rx;case 35675:return ox;case 35676:return ax;case 5124:case 35670:return cx;case 35667:case 35671:return lx;case 35668:case 35672:return hx;case 35669:case 35673:return ux;case 5125:return fx;case 36294:return dx;case 36295:return px;case 36296:return mx;case 35678:case 36198:case 36298:case 36306:case 35682:return gx;case 35679:case 36299:case 36307:return xx;case 35680:case 36300:case 36308:case 36293:return _x;case 36289:case 36303:case 36311:case 36292:return vx}}function Mx(i,t){i.uniform1fv(this.addr,t)}function bx(i,t){let e=lr(t,this.size,2);i.uniform2fv(this.addr,e)}function Sx(i,t){let e=lr(t,this.size,3);i.uniform3fv(this.addr,e)}function wx(i,t){let e=lr(t,this.size,4);i.uniform4fv(this.addr,e)}function Tx(i,t){let e=lr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ex(i,t){let e=lr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ax(i,t){let e=lr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Cx(i,t){i.uniform1iv(this.addr,t)}function Rx(i,t){i.uniform2iv(this.addr,t)}function Ix(i,t){i.uniform3iv(this.addr,t)}function Px(i,t){i.uniform4iv(this.addr,t)}function Dx(i,t){i.uniform1uiv(this.addr,t)}function Lx(i,t){i.uniform2uiv(this.addr,t)}function Ux(i,t){i.uniform3uiv(this.addr,t)}function Nx(i,t){i.uniform4uiv(this.addr,t)}function Fx(i,t,e){let n=this.cache,s=t.length,r=zc(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||_d,r[o])}function Bx(i,t,e){let n=this.cache,s=t.length,r=zc(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||yd,r[o])}function Ox(i,t,e){let n=this.cache,s=t.length,r=zc(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Md,r[o])}function kx(i,t,e){let n=this.cache,s=t.length,r=zc(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||vd,r[o])}function zx(i){switch(i){case 5126:return Mx;case 35664:return bx;case 35665:return Sx;case 35666:return wx;case 35674:return Tx;case 35675:return Ex;case 35676:return Ax;case 5124:case 35670:return Cx;case 35667:case 35671:return Rx;case 35668:case 35672:return Ix;case 35669:case 35673:return Px;case 5125:return Dx;case 36294:return Lx;case 36295:return Ux;case 36296:return Nx;case 35678:case 36198:case 36298:case 36306:case 35682:return Fx;case 35679:case 36299:case 36307:return Bx;case 35680:case 36300:case 36308:case 36293:return Ox;case 36289:case 36303:case 36311:case 36292:return kx}}var Sh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=yx(e.type)}},wh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=zx(e.type)}},Th=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},bh=/(\w+)(\])?(\[|\.)?/g;function od(i,t){i.seq.push(t),i.map[t.id]=t}function Vx(i,t,e){let n=i.name,s=n.length;for(bh.lastIndex=0;;){let r=bh.exec(n),o=bh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){od(e,c===void 0?new Sh(a,i,t):new wh(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Th(a),od(e,u)),e=u}}}var cr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Vx(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function ad(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Gx=37297,Hx=0;function Wx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var cd=new Qt;function Xx(i){le._getMatrix(cd,le.workingColorSpace,i);let t=`mat3( ${cd.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(i)){case Or:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ld(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Wx(i.getShaderSource(t),a)}else return r}function qx(i,t){let e=Xx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Yx(i,t){let e;switch(t){case wf:e="Linear";break;case Tf:e="Reinhard";break;case Ef:e="Cineon";break;case Af:e="ACESFilmic";break;case Rf:e="AgX";break;case If:e="Neutral";break;case Cf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Bc=new O;function Zx(){le.getLuminanceCoefficients(Bc);let i=Bc.x.toFixed(4),t=Bc.y.toFixed(4),e=Bc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $x(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bo).join(`
`)}function Jx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Kx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function bo(i){return i!==""}function hd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ud(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var jx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Eh(i){return i.replace(jx,t_)}var Qx=new Map;function t_(i,t){let e=ie[t];if(e===void 0){let n=Qx.get(t);if(n!==void 0)e=ie[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Eh(e)}var e_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fd(i){return i.replace(e_,n_)}function n_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function dd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function i_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===po?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===nf?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Kn&&(t="SHADOWMAP_TYPE_VSM"),t}function s_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case os:case as:t="ENVMAP_TYPE_CUBE";break;case mo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function r_(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===as&&(t="ENVMAP_MODE_REFRACTION"),t}function o_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ja:t="ENVMAP_BLENDING_MULTIPLY";break;case bf:t="ENVMAP_BLENDING_MIX";break;case Sf:t="ENVMAP_BLENDING_ADD";break}return t}function a_(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function c_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=i_(e),c=s_(e),h=r_(e),u=o_(e),m=a_(e),d=$x(e),x=Jx(r),g=s.createProgram(),p,f,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(bo).join(`
`),p.length>0&&(p+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(bo).join(`
`),f.length>0&&(f+=`
`)):(p=[dd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bo).join(`
`),f=[dd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==bi?"#define TONE_MAPPING":"",e.toneMapping!==bi?ie.tonemapping_pars_fragment:"",e.toneMapping!==bi?Yx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,qx("linearToOutputTexel",e.outputColorSpace),Zx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(bo).join(`
`)),o=Eh(o),o=hd(o,e),o=ud(o,e),a=Eh(a),a=hd(a,e),a=ud(a,e),o=fd(o),a=fd(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,f=["#define varying in",e.glslVersion===lh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===lh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let y=M+p+o,_=M+f+a,v=ad(s,s.VERTEX_SHADER,y),b=ad(s,s.FRAGMENT_SHADER,_);s.attachShader(g,v),s.attachShader(g,b),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(I){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(g)||"",N=s.getShaderInfoLog(v)||"",D=s.getShaderInfoLog(b)||"",L=C.trim(),U=N.trim(),G=D.trim(),F=!0,Y=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,v,b);else{let it=ld(s,v,"vertex"),ht=ld(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+L+`
`+it+`
`+ht)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(U===""||G==="")&&(Y=!1);Y&&(I.diagnostics={runnable:F,programLog:L,vertexShader:{log:U,prefix:p},fragmentShader:{log:G,prefix:f}})}s.deleteShader(v),s.deleteShader(b),E=new cr(s,g),S=Kx(s,g)}let E;this.getUniforms=function(){return E===void 0&&w(this),E};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(g,Gx)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Hx++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=b,this}var l_=0,Ah=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ch(t),e.set(t,n)),n}},Ch=class{constructor(t){this.id=l_++,this.code=t,this.usedTimes=0}};function h_(i,t,e,n,s,r,o){let a=new Gr,l=new Ah,c=new Set,h=[],u=s.logarithmicDepthBuffer,m=s.vertexTextures,d=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(S){return c.add(S),S===0?"uv":`uv${S}`}function p(S,T,I,C,N){let D=C.fog,L=N.geometry,U=S.isMeshStandardMaterial?C.environment:null,G=(S.isMeshStandardMaterial?e:t).get(S.envMap||U),F=G&&G.mapping===mo?G.image.height:null,Y=x[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let it=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,ht=it!==void 0?it.length:0,xt=0;L.morphAttributes.position!==void 0&&(xt=1),L.morphAttributes.normal!==void 0&&(xt=2),L.morphAttributes.color!==void 0&&(xt=3);let Ot,Rt,Zt,X;if(Y){let fe=jn[Y];Ot=fe.vertexShader,Rt=fe.fragmentShader}else Ot=S.vertexShader,Rt=S.fragmentShader,l.update(S),Zt=l.getVertexShaderID(S),X=l.getFragmentShaderID(S);let j=i.getRenderTarget(),ut=i.state.buffers.depth.getReversed(),Tt=N.isInstancedMesh===!0,wt=N.isBatchedMesh===!0,Kt=!!S.map,De=!!S.matcap,B=!!G,k=!!S.aoMap,ot=!!S.lightMap,rt=!!S.bumpMap,st=!!S.normalMap,mt=!!S.displacementMap,J=!!S.emissiveMap,$=!!S.metalnessMap,_t=!!S.roughnessMap,lt=S.anisotropy>0,R=S.clearcoat>0,A=S.dispersion>0,z=S.iridescence>0,Z=S.sheen>0,et=S.transmission>0,q=lt&&!!S.anisotropyMap,vt=R&&!!S.clearcoatMap,at=R&&!!S.clearcoatNormalMap,Et=R&&!!S.clearcoatRoughnessMap,Pt=z&&!!S.iridescenceMap,ft=z&&!!S.iridescenceThicknessMap,yt=Z&&!!S.sheenColorMap,Vt=Z&&!!S.sheenRoughnessMap,Ft=!!S.specularMap,St=!!S.specularColorMap,Jt=!!S.specularIntensityMap,V=et&&!!S.transmissionMap,gt=et&&!!S.thicknessMap,bt=!!S.gradientMap,Lt=!!S.alphaMap,dt=S.alphaTest>0,ct=!!S.alphaHash,Bt=!!S.extensions,jt=bi;S.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(jt=i.toneMapping);let we={shaderID:Y,shaderType:S.type,shaderName:S.name,vertexShader:Ot,fragmentShader:Rt,defines:S.defines,customVertexShaderID:Zt,customFragmentShaderID:X,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:wt,batchingColor:wt&&N._colorsTexture!==null,instancing:Tt,instancingColor:Tt&&N.instanceColor!==null,instancingMorph:Tt&&N.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ns,alphaToCoverage:!!S.alphaToCoverage,map:Kt,matcap:De,envMap:B,envMapMode:B&&G.mapping,envMapCubeUVHeight:F,aoMap:k,lightMap:ot,bumpMap:rt,normalMap:st,displacementMap:m&&mt,emissiveMap:J,normalMapObjectSpace:st&&S.normalMapType===Uf,normalMapTangentSpace:st&&S.normalMapType===Uc,metalnessMap:$,roughnessMap:_t,anisotropy:lt,anisotropyMap:q,clearcoat:R,clearcoatMap:vt,clearcoatNormalMap:at,clearcoatRoughnessMap:Et,dispersion:A,iridescence:z,iridescenceMap:Pt,iridescenceThicknessMap:ft,sheen:Z,sheenColorMap:yt,sheenRoughnessMap:Vt,specularMap:Ft,specularColorMap:St,specularIntensityMap:Jt,transmission:et,transmissionMap:V,thicknessMap:gt,gradientMap:bt,opaque:S.transparent===!1&&S.blending===ts&&S.alphaToCoverage===!1,alphaMap:Lt,alphaTest:dt,alphaHash:ct,combine:S.combine,mapUv:Kt&&g(S.map.channel),aoMapUv:k&&g(S.aoMap.channel),lightMapUv:ot&&g(S.lightMap.channel),bumpMapUv:rt&&g(S.bumpMap.channel),normalMapUv:st&&g(S.normalMap.channel),displacementMapUv:mt&&g(S.displacementMap.channel),emissiveMapUv:J&&g(S.emissiveMap.channel),metalnessMapUv:$&&g(S.metalnessMap.channel),roughnessMapUv:_t&&g(S.roughnessMap.channel),anisotropyMapUv:q&&g(S.anisotropyMap.channel),clearcoatMapUv:vt&&g(S.clearcoatMap.channel),clearcoatNormalMapUv:at&&g(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Et&&g(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&g(S.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&g(S.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&g(S.sheenColorMap.channel),sheenRoughnessMapUv:Vt&&g(S.sheenRoughnessMap.channel),specularMapUv:Ft&&g(S.specularMap.channel),specularColorMapUv:St&&g(S.specularColorMap.channel),specularIntensityMapUv:Jt&&g(S.specularIntensityMap.channel),transmissionMapUv:V&&g(S.transmissionMap.channel),thicknessMapUv:gt&&g(S.thicknessMap.channel),alphaMapUv:Lt&&g(S.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(st||lt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!L.attributes.uv&&(Kt||Lt),fog:!!D,useFog:S.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ut,skinning:N.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:xt,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:jt,decodeVideoTexture:Kt&&S.map.isVideoTexture===!0&&le.getTransfer(S.map.colorSpace)===pe,decodeVideoTextureEmissive:J&&S.emissiveMap.isVideoTexture===!0&&le.getTransfer(S.emissiveMap.colorSpace)===pe,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===ce,flipSided:S.side===en,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Bt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&S.extensions.multiDraw===!0||wt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return we.vertexUv1s=c.has(1),we.vertexUv2s=c.has(2),we.vertexUv3s=c.has(3),c.clear(),we}function f(S){let T=[];if(S.shaderID?T.push(S.shaderID):(T.push(S.customVertexShaderID),T.push(S.customFragmentShaderID)),S.defines!==void 0)for(let I in S.defines)T.push(I),T.push(S.defines[I]);return S.isRawShaderMaterial===!1&&(M(T,S),y(T,S),T.push(i.outputColorSpace)),T.push(S.customProgramCacheKey),T.join()}function M(S,T){S.push(T.precision),S.push(T.outputColorSpace),S.push(T.envMapMode),S.push(T.envMapCubeUVHeight),S.push(T.mapUv),S.push(T.alphaMapUv),S.push(T.lightMapUv),S.push(T.aoMapUv),S.push(T.bumpMapUv),S.push(T.normalMapUv),S.push(T.displacementMapUv),S.push(T.emissiveMapUv),S.push(T.metalnessMapUv),S.push(T.roughnessMapUv),S.push(T.anisotropyMapUv),S.push(T.clearcoatMapUv),S.push(T.clearcoatNormalMapUv),S.push(T.clearcoatRoughnessMapUv),S.push(T.iridescenceMapUv),S.push(T.iridescenceThicknessMapUv),S.push(T.sheenColorMapUv),S.push(T.sheenRoughnessMapUv),S.push(T.specularMapUv),S.push(T.specularColorMapUv),S.push(T.specularIntensityMapUv),S.push(T.transmissionMapUv),S.push(T.thicknessMapUv),S.push(T.combine),S.push(T.fogExp2),S.push(T.sizeAttenuation),S.push(T.morphTargetsCount),S.push(T.morphAttributeCount),S.push(T.numDirLights),S.push(T.numPointLights),S.push(T.numSpotLights),S.push(T.numSpotLightMaps),S.push(T.numHemiLights),S.push(T.numRectAreaLights),S.push(T.numDirLightShadows),S.push(T.numPointLightShadows),S.push(T.numSpotLightShadows),S.push(T.numSpotLightShadowsWithMaps),S.push(T.numLightProbes),S.push(T.shadowMapType),S.push(T.toneMapping),S.push(T.numClippingPlanes),S.push(T.numClipIntersection),S.push(T.depthPacking)}function y(S,T){a.disableAll(),T.supportsVertexTextures&&a.enable(0),T.instancing&&a.enable(1),T.instancingColor&&a.enable(2),T.instancingMorph&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),T.dispersion&&a.enable(20),T.batchingColor&&a.enable(21),T.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){let T=x[S.type],I;if(T){let C=jn[T];I=Xf.clone(C.uniforms)}else I=S.uniforms;return I}function v(S,T){let I;for(let C=0,N=h.length;C<N;C++){let D=h[C];if(D.cacheKey===T){I=D,++I.usedTimes;break}}return I===void 0&&(I=new c_(i,T,S,r),h.push(I)),I}function b(S){if(--S.usedTimes===0){let T=h.indexOf(S);h[T]=h[h.length-1],h.pop(),S.destroy()}}function w(S){l.remove(S)}function E(){l.dispose()}return{getParameters:p,getProgramCacheKey:f,getUniforms:_,acquireProgram:v,releaseProgram:b,releaseShaderCache:w,programs:h,dispose:E}}function u_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function f_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function pd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function md(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,m,d,x,g,p){let f=i[t];return f===void 0?(f={id:u.id,object:u,geometry:m,material:d,groupOrder:x,renderOrder:u.renderOrder,z:g,group:p},i[t]=f):(f.id=u.id,f.object=u,f.geometry=m,f.material=d,f.groupOrder=x,f.renderOrder=u.renderOrder,f.z=g,f.group=p),t++,f}function a(u,m,d,x,g,p){let f=o(u,m,d,x,g,p);d.transmission>0?n.push(f):d.transparent===!0?s.push(f):e.push(f)}function l(u,m,d,x,g,p){let f=o(u,m,d,x,g,p);d.transmission>0?n.unshift(f):d.transparent===!0?s.unshift(f):e.unshift(f)}function c(u,m){e.length>1&&e.sort(u||f_),n.length>1&&n.sort(m||pd),s.length>1&&s.sort(m||pd)}function h(){for(let u=t,m=i.length;u<m;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function d_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new md,i.set(n,[o])):s>=r.length?(o=new md,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function p_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new Ut};break;case"SpotLight":e={position:new O,direction:new O,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function m_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var g_=0;function x_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function __(i){let t=new p_,e=m_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);let s=new O,r=new re,o=new re;function a(c){let h=0,u=0,m=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,x=0,g=0,p=0,f=0,M=0,y=0,_=0,v=0,b=0,w=0;c.sort(x_);for(let S=0,T=c.length;S<T;S++){let I=c[S],C=I.color,N=I.intensity,D=I.distance,L=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=C.r*N,u+=C.g*N,m+=C.b*N;else if(I.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(I.sh.coefficients[U],N);w++}else if(I.isDirectionalLight){let U=t.get(I);if(U.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let G=I.shadow,F=e.get(I);F.shadowIntensity=G.intensity,F.shadowBias=G.bias,F.shadowNormalBias=G.normalBias,F.shadowRadius=G.radius,F.shadowMapSize=G.mapSize,n.directionalShadow[d]=F,n.directionalShadowMap[d]=L,n.directionalShadowMatrix[d]=I.shadow.matrix,M++}n.directional[d]=U,d++}else if(I.isSpotLight){let U=t.get(I);U.position.setFromMatrixPosition(I.matrixWorld),U.color.copy(C).multiplyScalar(N),U.distance=D,U.coneCos=Math.cos(I.angle),U.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),U.decay=I.decay,n.spot[g]=U;let G=I.shadow;if(I.map&&(n.spotLightMap[v]=I.map,v++,G.updateMatrices(I),I.castShadow&&b++),n.spotLightMatrix[g]=G.matrix,I.castShadow){let F=e.get(I);F.shadowIntensity=G.intensity,F.shadowBias=G.bias,F.shadowNormalBias=G.normalBias,F.shadowRadius=G.radius,F.shadowMapSize=G.mapSize,n.spotShadow[g]=F,n.spotShadowMap[g]=L,_++}g++}else if(I.isRectAreaLight){let U=t.get(I);U.color.copy(C).multiplyScalar(N),U.halfWidth.set(I.width*.5,0,0),U.halfHeight.set(0,I.height*.5,0),n.rectArea[p]=U,p++}else if(I.isPointLight){let U=t.get(I);if(U.color.copy(I.color).multiplyScalar(I.intensity),U.distance=I.distance,U.decay=I.decay,I.castShadow){let G=I.shadow,F=e.get(I);F.shadowIntensity=G.intensity,F.shadowBias=G.bias,F.shadowNormalBias=G.normalBias,F.shadowRadius=G.radius,F.shadowMapSize=G.mapSize,F.shadowCameraNear=G.camera.near,F.shadowCameraFar=G.camera.far,n.pointShadow[x]=F,n.pointShadowMap[x]=L,n.pointShadowMatrix[x]=I.shadow.matrix,y++}n.point[x]=U,x++}else if(I.isHemisphereLight){let U=t.get(I);U.skyColor.copy(I.color).multiplyScalar(N),U.groundColor.copy(I.groundColor).multiplyScalar(N),n.hemi[f]=U,f++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=m;let E=n.hash;(E.directionalLength!==d||E.pointLength!==x||E.spotLength!==g||E.rectAreaLength!==p||E.hemiLength!==f||E.numDirectionalShadows!==M||E.numPointShadows!==y||E.numSpotShadows!==_||E.numSpotMaps!==v||E.numLightProbes!==w)&&(n.directional.length=d,n.spot.length=g,n.rectArea.length=p,n.point.length=x,n.hemi.length=f,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+v-b,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=w,E.directionalLength=d,E.pointLength=x,E.spotLength=g,E.rectAreaLength=p,E.hemiLength=f,E.numDirectionalShadows=M,E.numPointShadows=y,E.numSpotShadows=_,E.numSpotMaps=v,E.numLightProbes=w,n.version=g_++)}function l(c,h){let u=0,m=0,d=0,x=0,g=0,p=h.matrixWorldInverse;for(let f=0,M=c.length;f<M;f++){let y=c[f];if(y.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),u++}else if(y.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(p),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(p),d++}else if(y.isRectAreaLight){let _=n.rectArea[x];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(p),o.identity(),r.copy(y.matrixWorld),r.premultiply(p),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){let _=n.point[m];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(p),m++}else if(y.isHemisphereLight){let _=n.hemi[g];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(p),g++}}}return{setup:a,setupView:l,state:n}}function gd(i){let t=new __(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function v_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new gd(i),t.set(s,[a])):r>=o.length?(a=new gd(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var y_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,M_=`uniform sampler2D shadow_pass;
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
}`;function b_(i,t,e){let n=new Ks,s=new It,r=new It,o=new xe,a=new Pa({depthPacking:Lf}),l=new Da,c={},h=e.maxTextureSize,u={[xi]:en,[en]:xi,[ce]:ce},m=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new It},radius:{value:4}},vertexShader:y_,fragmentShader:M_}),d=m.clone();d.defines.HORIZONTAL_PASS=1;let x=new ae;x.setAttribute("position",new Oe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Ge(x,m),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=po;let f=this.type;this.render=function(b,w,E){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;let S=i.getRenderTarget(),T=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),C=i.state;C.setBlending(yi),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let N=f!==Kn&&this.type===Kn,D=f===Kn&&this.type!==Kn;for(let L=0,U=b.length;L<U;L++){let G=b[L],F=G.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let Y=F.getFrameExtents();if(s.multiply(Y),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,F.mapSize.y=r.y)),F.map===null||N===!0||D===!0){let ht=this.type!==Kn?{minFilter:on,magFilter:on}:{};F.map!==null&&F.map.dispose(),F.map=new gn(s.x,s.y,ht),F.map.texture.name=G.name+".shadowMap",F.camera.updateProjectionMatrix()}i.setRenderTarget(F.map),i.clear();let it=F.getViewportCount();for(let ht=0;ht<it;ht++){let xt=F.getViewport(ht);o.set(r.x*xt.x,r.y*xt.y,r.x*xt.z,r.y*xt.w),C.viewport(o),F.updateMatrices(G,ht),n=F.getFrustum(),_(w,E,F.camera,G,this.type)}F.isPointLightShadow!==!0&&this.type===Kn&&M(F,E),F.needsUpdate=!1}f=this.type,p.needsUpdate=!1,i.setRenderTarget(S,T,I)};function M(b,w){let E=t.update(g);m.defines.VSM_SAMPLES!==b.blurSamples&&(m.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,m.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new gn(s.x,s.y)),m.uniforms.shadow_pass.value=b.map.texture,m.uniforms.resolution.value=b.mapSize,m.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(w,null,E,m,g,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(w,null,E,d,g,null)}function y(b,w,E,S){let T=null,I=E.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)T=I;else if(T=E.isPointLight===!0?l:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let C=T.uuid,N=w.uuid,D=c[C];D===void 0&&(D={},c[C]=D);let L=D[N];L===void 0&&(L=T.clone(),D[N]=L,w.addEventListener("dispose",v)),T=L}if(T.visible=w.visible,T.wireframe=w.wireframe,S===Kn?T.side=w.shadowSide!==null?w.shadowSide:w.side:T.side=w.shadowSide!==null?w.shadowSide:u[w.side],T.alphaMap=w.alphaMap,T.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,T.map=w.map,T.clipShadows=w.clipShadows,T.clippingPlanes=w.clippingPlanes,T.clipIntersection=w.clipIntersection,T.displacementMap=w.displacementMap,T.displacementScale=w.displacementScale,T.displacementBias=w.displacementBias,T.wireframeLinewidth=w.wireframeLinewidth,T.linewidth=w.linewidth,E.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let C=i.properties.get(T);C.light=E}return T}function _(b,w,E,S,T){if(b.visible===!1)return;if(b.layers.test(w.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&T===Kn)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,b.matrixWorld);let N=t.update(b),D=b.material;if(Array.isArray(D)){let L=N.groups;for(let U=0,G=L.length;U<G;U++){let F=L[U],Y=D[F.materialIndex];if(Y&&Y.visible){let it=y(b,Y,S,T);b.onBeforeShadow(i,b,w,E,N,it,F),i.renderBufferDirect(E,null,N,it,b,F),b.onAfterShadow(i,b,w,E,N,it,F)}}}else if(D.visible){let L=y(b,D,S,T);b.onBeforeShadow(i,b,w,E,N,L,null),i.renderBufferDirect(E,null,N,L,b,null),b.onAfterShadow(i,b,w,E,N,L,null)}}let C=b.children;for(let N=0,D=C.length;N<D;N++)_(C[N],w,E,S,T)}function v(b){b.target.removeEventListener("dispose",v);for(let E in c){let S=c[E],T=b.target.uuid;T in S&&(S[T].dispose(),delete S[T])}}}var S_={[Ha]:Wa,[Xa]:Za,[qa]:$a,[es]:Ya,[Wa]:Ha,[Za]:Xa,[$a]:qa,[Ya]:es};function w_(i,t){function e(){let V=!1,gt=new xe,bt=null,Lt=new xe(0,0,0,0);return{setMask:function(dt){bt!==dt&&!V&&(i.colorMask(dt,dt,dt,dt),bt=dt)},setLocked:function(dt){V=dt},setClear:function(dt,ct,Bt,jt,we){we===!0&&(dt*=jt,ct*=jt,Bt*=jt),gt.set(dt,ct,Bt,jt),Lt.equals(gt)===!1&&(i.clearColor(dt,ct,Bt,jt),Lt.copy(gt))},reset:function(){V=!1,bt=null,Lt.set(-1,0,0,0)}}}function n(){let V=!1,gt=!1,bt=null,Lt=null,dt=null;return{setReversed:function(ct){if(gt!==ct){let Bt=t.get("EXT_clip_control");ct?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),gt=ct;let jt=dt;dt=null,this.setClear(jt)}},getReversed:function(){return gt},setTest:function(ct){ct?j(i.DEPTH_TEST):ut(i.DEPTH_TEST)},setMask:function(ct){bt!==ct&&!V&&(i.depthMask(ct),bt=ct)},setFunc:function(ct){if(gt&&(ct=S_[ct]),Lt!==ct){switch(ct){case Ha:i.depthFunc(i.NEVER);break;case Wa:i.depthFunc(i.ALWAYS);break;case Xa:i.depthFunc(i.LESS);break;case es:i.depthFunc(i.LEQUAL);break;case qa:i.depthFunc(i.EQUAL);break;case Ya:i.depthFunc(i.GEQUAL);break;case Za:i.depthFunc(i.GREATER);break;case $a:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Lt=ct}},setLocked:function(ct){V=ct},setClear:function(ct){dt!==ct&&(gt&&(ct=1-ct),i.clearDepth(ct),dt=ct)},reset:function(){V=!1,bt=null,Lt=null,dt=null,gt=!1}}}function s(){let V=!1,gt=null,bt=null,Lt=null,dt=null,ct=null,Bt=null,jt=null,we=null;return{setTest:function(fe){V||(fe?j(i.STENCIL_TEST):ut(i.STENCIL_TEST))},setMask:function(fe){gt!==fe&&!V&&(i.stencilMask(fe),gt=fe)},setFunc:function(fe,ai,Yn){(bt!==fe||Lt!==ai||dt!==Yn)&&(i.stencilFunc(fe,ai,Yn),bt=fe,Lt=ai,dt=Yn)},setOp:function(fe,ai,Yn){(ct!==fe||Bt!==ai||jt!==Yn)&&(i.stencilOp(fe,ai,Yn),ct=fe,Bt=ai,jt=Yn)},setLocked:function(fe){V=fe},setClear:function(fe){we!==fe&&(i.clearStencil(fe),we=fe)},reset:function(){V=!1,gt=null,bt=null,Lt=null,dt=null,ct=null,Bt=null,jt=null,we=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},m=new WeakMap,d=[],x=null,g=!1,p=null,f=null,M=null,y=null,_=null,v=null,b=null,w=new Ut(0,0,0),E=0,S=!1,T=null,I=null,C=null,N=null,D=null,L=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,G=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(F)[1]),U=G>=1):F.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),U=G>=2);let Y=null,it={},ht=i.getParameter(i.SCISSOR_BOX),xt=i.getParameter(i.VIEWPORT),Ot=new xe().fromArray(ht),Rt=new xe().fromArray(xt);function Zt(V,gt,bt,Lt){let dt=new Uint8Array(4),ct=i.createTexture();i.bindTexture(V,ct),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Bt=0;Bt<bt;Bt++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(gt,0,i.RGBA,1,1,Lt,0,i.RGBA,i.UNSIGNED_BYTE,dt):i.texImage2D(gt+Bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,dt);return ct}let X={};X[i.TEXTURE_2D]=Zt(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=Zt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=Zt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=Zt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(i.DEPTH_TEST),o.setFunc(es),rt(!1),st(Kl),j(i.CULL_FACE),k(yi);function j(V){h[V]!==!0&&(i.enable(V),h[V]=!0)}function ut(V){h[V]!==!1&&(i.disable(V),h[V]=!1)}function Tt(V,gt){return u[V]!==gt?(i.bindFramebuffer(V,gt),u[V]=gt,V===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=gt),V===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=gt),!0):!1}function wt(V,gt){let bt=d,Lt=!1;if(V){bt=m.get(gt),bt===void 0&&(bt=[],m.set(gt,bt));let dt=V.textures;if(bt.length!==dt.length||bt[0]!==i.COLOR_ATTACHMENT0){for(let ct=0,Bt=dt.length;ct<Bt;ct++)bt[ct]=i.COLOR_ATTACHMENT0+ct;bt.length=dt.length,Lt=!0}}else bt[0]!==i.BACK&&(bt[0]=i.BACK,Lt=!0);Lt&&i.drawBuffers(bt)}function Kt(V){return x!==V?(i.useProgram(V),x=V,!0):!1}let De={[Oi]:i.FUNC_ADD,[rf]:i.FUNC_SUBTRACT,[of]:i.FUNC_REVERSE_SUBTRACT};De[af]=i.MIN,De[cf]=i.MAX;let B={[lf]:i.ZERO,[hf]:i.ONE,[uf]:i.SRC_COLOR,[ua]:i.SRC_ALPHA,[xf]:i.SRC_ALPHA_SATURATE,[mf]:i.DST_COLOR,[df]:i.DST_ALPHA,[ff]:i.ONE_MINUS_SRC_COLOR,[fa]:i.ONE_MINUS_SRC_ALPHA,[gf]:i.ONE_MINUS_DST_COLOR,[pf]:i.ONE_MINUS_DST_ALPHA,[_f]:i.CONSTANT_COLOR,[vf]:i.ONE_MINUS_CONSTANT_COLOR,[yf]:i.CONSTANT_ALPHA,[Mf]:i.ONE_MINUS_CONSTANT_ALPHA};function k(V,gt,bt,Lt,dt,ct,Bt,jt,we,fe){if(V===yi){g===!0&&(ut(i.BLEND),g=!1);return}if(g===!1&&(j(i.BLEND),g=!0),V!==sf){if(V!==p||fe!==S){if((f!==Oi||_!==Oi)&&(i.blendEquation(i.FUNC_ADD),f=Oi,_=Oi),fe)switch(V){case ts:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mi:i.blendFunc(i.ONE,i.ONE);break;case jl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ql:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case ts:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case jl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ql:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}M=null,y=null,v=null,b=null,w.set(0,0,0),E=0,p=V,S=fe}return}dt=dt||gt,ct=ct||bt,Bt=Bt||Lt,(gt!==f||dt!==_)&&(i.blendEquationSeparate(De[gt],De[dt]),f=gt,_=dt),(bt!==M||Lt!==y||ct!==v||Bt!==b)&&(i.blendFuncSeparate(B[bt],B[Lt],B[ct],B[Bt]),M=bt,y=Lt,v=ct,b=Bt),(jt.equals(w)===!1||we!==E)&&(i.blendColor(jt.r,jt.g,jt.b,we),w.copy(jt),E=we),p=V,S=!1}function ot(V,gt){V.side===ce?ut(i.CULL_FACE):j(i.CULL_FACE);let bt=V.side===en;gt&&(bt=!bt),rt(bt),V.blending===ts&&V.transparent===!1?k(yi):k(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let Lt=V.stencilWrite;a.setTest(Lt),Lt&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),J(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function rt(V){T!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),T=V)}function st(V){V!==tf?(j(i.CULL_FACE),V!==I&&(V===Kl?i.cullFace(i.BACK):V===ef?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ut(i.CULL_FACE),I=V}function mt(V){V!==C&&(U&&i.lineWidth(V),C=V)}function J(V,gt,bt){V?(j(i.POLYGON_OFFSET_FILL),(N!==gt||D!==bt)&&(i.polygonOffset(gt,bt),N=gt,D=bt)):ut(i.POLYGON_OFFSET_FILL)}function $(V){V?j(i.SCISSOR_TEST):ut(i.SCISSOR_TEST)}function _t(V){V===void 0&&(V=i.TEXTURE0+L-1),Y!==V&&(i.activeTexture(V),Y=V)}function lt(V,gt,bt){bt===void 0&&(Y===null?bt=i.TEXTURE0+L-1:bt=Y);let Lt=it[bt];Lt===void 0&&(Lt={type:void 0,texture:void 0},it[bt]=Lt),(Lt.type!==V||Lt.texture!==gt)&&(Y!==bt&&(i.activeTexture(bt),Y=bt),i.bindTexture(V,gt||X[V]),Lt.type=V,Lt.texture=gt)}function R(){let V=it[Y];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function A(){try{i.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function z(){try{i.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Z(){try{i.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function et(){try{i.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function q(){try{i.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function vt(){try{i.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function at(){try{i.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Et(){try{i.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Pt(){try{i.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ft(){try{i.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function yt(V){Ot.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),Ot.copy(V))}function Vt(V){Rt.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),Rt.copy(V))}function Ft(V,gt){let bt=c.get(gt);bt===void 0&&(bt=new WeakMap,c.set(gt,bt));let Lt=bt.get(V);Lt===void 0&&(Lt=i.getUniformBlockIndex(gt,V.name),bt.set(V,Lt))}function St(V,gt){let Lt=c.get(gt).get(V);l.get(gt)!==Lt&&(i.uniformBlockBinding(gt,Lt,V.__bindingPointIndex),l.set(gt,Lt))}function Jt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Y=null,it={},u={},m=new WeakMap,d=[],x=null,g=!1,p=null,f=null,M=null,y=null,_=null,v=null,b=null,w=new Ut(0,0,0),E=0,S=!1,T=null,I=null,C=null,N=null,D=null,Ot.set(0,0,i.canvas.width,i.canvas.height),Rt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:j,disable:ut,bindFramebuffer:Tt,drawBuffers:wt,useProgram:Kt,setBlending:k,setMaterial:ot,setFlipSided:rt,setCullFace:st,setLineWidth:mt,setPolygonOffset:J,setScissorTest:$,activeTexture:_t,bindTexture:lt,unbindTexture:R,compressedTexImage2D:A,compressedTexImage3D:z,texImage2D:Pt,texImage3D:ft,updateUBOMapping:Ft,uniformBlockBinding:St,texStorage2D:at,texStorage3D:Et,texSubImage2D:Z,texSubImage3D:et,compressedTexSubImage2D:q,compressedTexSubImage3D:vt,scissor:yt,viewport:Vt,reset:Jt}}function T_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new It,h=new WeakMap,u,m=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(R,A){return d?new OffscreenCanvas(R,A):Xs("canvas")}function g(R,A,z){let Z=1,et=lt(R);if((et.width>z||et.height>z)&&(Z=z/Math.max(et.width,et.height)),Z<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let q=Math.floor(Z*et.width),vt=Math.floor(Z*et.height);u===void 0&&(u=x(q,vt));let at=A?x(q,vt):u;return at.width=q,at.height=vt,at.getContext("2d").drawImage(R,0,0,q,vt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+q+"x"+vt+")."),at}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),R;return R}function p(R){return R.generateMipmaps}function f(R){i.generateMipmap(R)}function M(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(R,A,z,Z,et=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let q=A;if(A===i.RED&&(z===i.FLOAT&&(q=i.R32F),z===i.HALF_FLOAT&&(q=i.R16F),z===i.UNSIGNED_BYTE&&(q=i.R8)),A===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(q=i.R8UI),z===i.UNSIGNED_SHORT&&(q=i.R16UI),z===i.UNSIGNED_INT&&(q=i.R32UI),z===i.BYTE&&(q=i.R8I),z===i.SHORT&&(q=i.R16I),z===i.INT&&(q=i.R32I)),A===i.RG&&(z===i.FLOAT&&(q=i.RG32F),z===i.HALF_FLOAT&&(q=i.RG16F),z===i.UNSIGNED_BYTE&&(q=i.RG8)),A===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(q=i.RG8UI),z===i.UNSIGNED_SHORT&&(q=i.RG16UI),z===i.UNSIGNED_INT&&(q=i.RG32UI),z===i.BYTE&&(q=i.RG8I),z===i.SHORT&&(q=i.RG16I),z===i.INT&&(q=i.RG32I)),A===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(q=i.RGB8UI),z===i.UNSIGNED_SHORT&&(q=i.RGB16UI),z===i.UNSIGNED_INT&&(q=i.RGB32UI),z===i.BYTE&&(q=i.RGB8I),z===i.SHORT&&(q=i.RGB16I),z===i.INT&&(q=i.RGB32I)),A===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),z===i.UNSIGNED_INT&&(q=i.RGBA32UI),z===i.BYTE&&(q=i.RGBA8I),z===i.SHORT&&(q=i.RGBA16I),z===i.INT&&(q=i.RGBA32I)),A===i.RGB&&(z===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),A===i.RGBA){let vt=et?Or:le.getTransfer(Z);z===i.FLOAT&&(q=i.RGBA32F),z===i.HALF_FLOAT&&(q=i.RGBA16F),z===i.UNSIGNED_BYTE&&(q=vt===pe?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function _(R,A){let z;return R?A===null||A===Xi||A===sr?z=i.DEPTH24_STENCIL8:A===Wn?z=i.DEPTH32F_STENCIL8:A===nr&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Xi||A===sr?z=i.DEPTH_COMPONENT24:A===Wn?z=i.DEPTH_COMPONENT32F:A===nr&&(z=i.DEPTH_COMPONENT16),z}function v(R,A){return p(R)===!0||R.isFramebufferTexture&&R.minFilter!==on&&R.minFilter!==un?Math.log2(Math.max(A.width,A.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?A.mipmaps.length:1}function b(R){let A=R.target;A.removeEventListener("dispose",b),E(A),A.isVideoTexture&&h.delete(A)}function w(R){let A=R.target;A.removeEventListener("dispose",w),T(A)}function E(R){let A=n.get(R);if(A.__webglInit===void 0)return;let z=R.source,Z=m.get(z);if(Z){let et=Z[A.__cacheKey];et.usedTimes--,et.usedTimes===0&&S(R),Object.keys(Z).length===0&&m.delete(z)}n.remove(R)}function S(R){let A=n.get(R);i.deleteTexture(A.__webglTexture);let z=R.source,Z=m.get(z);delete Z[A.__cacheKey],o.memory.textures--}function T(R){let A=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(A.__webglFramebuffer[Z]))for(let et=0;et<A.__webglFramebuffer[Z].length;et++)i.deleteFramebuffer(A.__webglFramebuffer[Z][et]);else i.deleteFramebuffer(A.__webglFramebuffer[Z]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[Z])}else{if(Array.isArray(A.__webglFramebuffer))for(let Z=0;Z<A.__webglFramebuffer.length;Z++)i.deleteFramebuffer(A.__webglFramebuffer[Z]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let Z=0;Z<A.__webglColorRenderbuffer.length;Z++)A.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[Z]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let z=R.textures;for(let Z=0,et=z.length;Z<et;Z++){let q=n.get(z[Z]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(z[Z])}n.remove(R)}let I=0;function C(){I=0}function N(){let R=I;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),I+=1,R}function D(R){let A=[];return A.push(R.wrapS),A.push(R.wrapT),A.push(R.wrapR||0),A.push(R.magFilter),A.push(R.minFilter),A.push(R.anisotropy),A.push(R.internalFormat),A.push(R.format),A.push(R.type),A.push(R.generateMipmaps),A.push(R.premultiplyAlpha),A.push(R.flipY),A.push(R.unpackAlignment),A.push(R.colorSpace),A.join()}function L(R,A){let z=n.get(R);if(R.isVideoTexture&&$(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&z.__version!==R.version){let Z=R.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(z,R,A);return}}else R.isExternalTexture&&(z.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+A)}function U(R,A){let z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){X(z,R,A);return}e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+A)}function G(R,A){let z=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&z.__version!==R.version){X(z,R,A);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+A)}function F(R,A){let z=n.get(R);if(R.version>0&&z.__version!==R.version){j(z,R,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+A)}let Y={[ki]:i.REPEAT,[Bi]:i.CLAMP_TO_EDGE,[Gs]:i.MIRRORED_REPEAT},it={[on]:i.NEAREST,[Pf]:i.NEAREST_MIPMAP_NEAREST,[go]:i.NEAREST_MIPMAP_LINEAR,[un]:i.LINEAR,[ja]:i.LINEAR_MIPMAP_NEAREST,[Wi]:i.LINEAR_MIPMAP_LINEAR},ht={[Nf]:i.NEVER,[Vf]:i.ALWAYS,[Ff]:i.LESS,[ch]:i.LEQUAL,[Bf]:i.EQUAL,[zf]:i.GEQUAL,[Of]:i.GREATER,[kf]:i.NOTEQUAL};function xt(R,A){if(A.type===Wn&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===un||A.magFilter===ja||A.magFilter===go||A.magFilter===Wi||A.minFilter===un||A.minFilter===ja||A.minFilter===go||A.minFilter===Wi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,Y[A.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Y[A.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Y[A.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,it[A.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,it[A.minFilter]),A.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,ht[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===on||A.minFilter!==go&&A.minFilter!==Wi||A.type===Wn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Ot(R,A){let z=!1;R.__webglInit===void 0&&(R.__webglInit=!0,A.addEventListener("dispose",b));let Z=A.source,et=m.get(Z);et===void 0&&(et={},m.set(Z,et));let q=D(A);if(q!==R.__cacheKey){et[q]===void 0&&(et[q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),et[q].usedTimes++;let vt=et[R.__cacheKey];vt!==void 0&&(et[R.__cacheKey].usedTimes--,vt.usedTimes===0&&S(A)),R.__cacheKey=q,R.__webglTexture=et[q].texture}return z}function Rt(R,A,z){return Math.floor(Math.floor(R/z)/A)}function Zt(R,A,z,Z){let q=R.updateRanges;if(q.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,z,Z,A.data);else{q.sort((ft,yt)=>ft.start-yt.start);let vt=0;for(let ft=1;ft<q.length;ft++){let yt=q[vt],Vt=q[ft],Ft=yt.start+yt.count,St=Rt(Vt.start,A.width,4),Jt=Rt(yt.start,A.width,4);Vt.start<=Ft+1&&St===Jt&&Rt(Vt.start+Vt.count-1,A.width,4)===St?yt.count=Math.max(yt.count,Vt.start+Vt.count-yt.start):(++vt,q[vt]=Vt)}q.length=vt+1;let at=i.getParameter(i.UNPACK_ROW_LENGTH),Et=i.getParameter(i.UNPACK_SKIP_PIXELS),Pt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let ft=0,yt=q.length;ft<yt;ft++){let Vt=q[ft],Ft=Math.floor(Vt.start/4),St=Math.ceil(Vt.count/4),Jt=Ft%A.width,V=Math.floor(Ft/A.width),gt=St,bt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Jt),i.pixelStorei(i.UNPACK_SKIP_ROWS,V),e.texSubImage2D(i.TEXTURE_2D,0,Jt,V,gt,bt,z,Z,A.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,at),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Et),i.pixelStorei(i.UNPACK_SKIP_ROWS,Pt)}}function X(R,A,z){let Z=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Z=i.TEXTURE_3D);let et=Ot(R,A),q=A.source;e.bindTexture(Z,R.__webglTexture,i.TEXTURE0+z);let vt=n.get(q);if(q.version!==vt.__version||et===!0){e.activeTexture(i.TEXTURE0+z);let at=le.getPrimaries(le.workingColorSpace),Et=A.colorSpace===Si?null:le.getPrimaries(A.colorSpace),Pt=A.colorSpace===Si||at===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let ft=g(A.image,!1,s.maxTextureSize);ft=_t(A,ft);let yt=r.convert(A.format,A.colorSpace),Vt=r.convert(A.type),Ft=y(A.internalFormat,yt,Vt,A.colorSpace,A.isVideoTexture);xt(Z,A);let St,Jt=A.mipmaps,V=A.isVideoTexture!==!0,gt=vt.__version===void 0||et===!0,bt=q.dataReady,Lt=v(A,ft);if(A.isDepthTexture)Ft=_(A.format===rr,A.type),gt&&(V?e.texStorage2D(i.TEXTURE_2D,1,Ft,ft.width,ft.height):e.texImage2D(i.TEXTURE_2D,0,Ft,ft.width,ft.height,0,yt,Vt,null));else if(A.isDataTexture)if(Jt.length>0){V&&gt&&e.texStorage2D(i.TEXTURE_2D,Lt,Ft,Jt[0].width,Jt[0].height);for(let dt=0,ct=Jt.length;dt<ct;dt++)St=Jt[dt],V?bt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,St.width,St.height,yt,Vt,St.data):e.texImage2D(i.TEXTURE_2D,dt,Ft,St.width,St.height,0,yt,Vt,St.data);A.generateMipmaps=!1}else V?(gt&&e.texStorage2D(i.TEXTURE_2D,Lt,Ft,ft.width,ft.height),bt&&Zt(A,ft,yt,Vt)):e.texImage2D(i.TEXTURE_2D,0,Ft,ft.width,ft.height,0,yt,Vt,ft.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){V&&gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Lt,Ft,Jt[0].width,Jt[0].height,ft.depth);for(let dt=0,ct=Jt.length;dt<ct;dt++)if(St=Jt[dt],A.format!==Dn)if(yt!==null)if(V){if(bt)if(A.layerUpdates.size>0){let Bt=gh(St.width,St.height,A.format,A.type);for(let jt of A.layerUpdates){let we=St.data.subarray(jt*Bt/St.data.BYTES_PER_ELEMENT,(jt+1)*Bt/St.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,jt,St.width,St.height,1,yt,we)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,St.width,St.height,ft.depth,yt,St.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,dt,Ft,St.width,St.height,ft.depth,0,St.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?bt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,St.width,St.height,ft.depth,yt,Vt,St.data):e.texImage3D(i.TEXTURE_2D_ARRAY,dt,Ft,St.width,St.height,ft.depth,0,yt,Vt,St.data)}else{V&&gt&&e.texStorage2D(i.TEXTURE_2D,Lt,Ft,Jt[0].width,Jt[0].height);for(let dt=0,ct=Jt.length;dt<ct;dt++)St=Jt[dt],A.format!==Dn?yt!==null?V?bt&&e.compressedTexSubImage2D(i.TEXTURE_2D,dt,0,0,St.width,St.height,yt,St.data):e.compressedTexImage2D(i.TEXTURE_2D,dt,Ft,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?bt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,St.width,St.height,yt,Vt,St.data):e.texImage2D(i.TEXTURE_2D,dt,Ft,St.width,St.height,0,yt,Vt,St.data)}else if(A.isDataArrayTexture)if(V){if(gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Lt,Ft,ft.width,ft.height,ft.depth),bt)if(A.layerUpdates.size>0){let dt=gh(ft.width,ft.height,A.format,A.type);for(let ct of A.layerUpdates){let Bt=ft.data.subarray(ct*dt/ft.data.BYTES_PER_ELEMENT,(ct+1)*dt/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ct,ft.width,ft.height,1,yt,Vt,Bt)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,yt,Vt,ft.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ft,ft.width,ft.height,ft.depth,0,yt,Vt,ft.data);else if(A.isData3DTexture)V?(gt&&e.texStorage3D(i.TEXTURE_3D,Lt,Ft,ft.width,ft.height,ft.depth),bt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,yt,Vt,ft.data)):e.texImage3D(i.TEXTURE_3D,0,Ft,ft.width,ft.height,ft.depth,0,yt,Vt,ft.data);else if(A.isFramebufferTexture){if(gt)if(V)e.texStorage2D(i.TEXTURE_2D,Lt,Ft,ft.width,ft.height);else{let dt=ft.width,ct=ft.height;for(let Bt=0;Bt<Lt;Bt++)e.texImage2D(i.TEXTURE_2D,Bt,Ft,dt,ct,0,yt,Vt,null),dt>>=1,ct>>=1}}else if(Jt.length>0){if(V&&gt){let dt=lt(Jt[0]);e.texStorage2D(i.TEXTURE_2D,Lt,Ft,dt.width,dt.height)}for(let dt=0,ct=Jt.length;dt<ct;dt++)St=Jt[dt],V?bt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,yt,Vt,St):e.texImage2D(i.TEXTURE_2D,dt,Ft,yt,Vt,St);A.generateMipmaps=!1}else if(V){if(gt){let dt=lt(ft);e.texStorage2D(i.TEXTURE_2D,Lt,Ft,dt.width,dt.height)}bt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,yt,Vt,ft)}else e.texImage2D(i.TEXTURE_2D,0,Ft,yt,Vt,ft);p(A)&&f(Z),vt.__version=q.version,A.onUpdate&&A.onUpdate(A)}R.__version=A.version}function j(R,A,z){if(A.image.length!==6)return;let Z=Ot(R,A),et=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+z);let q=n.get(et);if(et.version!==q.__version||Z===!0){e.activeTexture(i.TEXTURE0+z);let vt=le.getPrimaries(le.workingColorSpace),at=A.colorSpace===Si?null:le.getPrimaries(A.colorSpace),Et=A.colorSpace===Si||vt===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let Pt=A.isCompressedTexture||A.image[0].isCompressedTexture,ft=A.image[0]&&A.image[0].isDataTexture,yt=[];for(let ct=0;ct<6;ct++)!Pt&&!ft?yt[ct]=g(A.image[ct],!0,s.maxCubemapSize):yt[ct]=ft?A.image[ct].image:A.image[ct],yt[ct]=_t(A,yt[ct]);let Vt=yt[0],Ft=r.convert(A.format,A.colorSpace),St=r.convert(A.type),Jt=y(A.internalFormat,Ft,St,A.colorSpace),V=A.isVideoTexture!==!0,gt=q.__version===void 0||Z===!0,bt=et.dataReady,Lt=v(A,Vt);xt(i.TEXTURE_CUBE_MAP,A);let dt;if(Pt){V&&gt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Lt,Jt,Vt.width,Vt.height);for(let ct=0;ct<6;ct++){dt=yt[ct].mipmaps;for(let Bt=0;Bt<dt.length;Bt++){let jt=dt[Bt];A.format!==Dn?Ft!==null?V?bt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Bt,0,0,jt.width,jt.height,Ft,jt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Bt,Jt,jt.width,jt.height,0,jt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Bt,0,0,jt.width,jt.height,Ft,St,jt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Bt,Jt,jt.width,jt.height,0,Ft,St,jt.data)}}}else{if(dt=A.mipmaps,V&&gt){dt.length>0&&Lt++;let ct=lt(yt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Lt,Jt,ct.width,ct.height)}for(let ct=0;ct<6;ct++)if(ft){V?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,yt[ct].width,yt[ct].height,Ft,St,yt[ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,Jt,yt[ct].width,yt[ct].height,0,Ft,St,yt[ct].data);for(let Bt=0;Bt<dt.length;Bt++){let we=dt[Bt].image[ct].image;V?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Bt+1,0,0,we.width,we.height,Ft,St,we.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Bt+1,Jt,we.width,we.height,0,Ft,St,we.data)}}else{V?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,Ft,St,yt[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,Jt,Ft,St,yt[ct]);for(let Bt=0;Bt<dt.length;Bt++){let jt=dt[Bt];V?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Bt+1,0,0,Ft,St,jt.image[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Bt+1,Jt,Ft,St,jt.image[ct])}}}p(A)&&f(i.TEXTURE_CUBE_MAP),q.__version=et.version,A.onUpdate&&A.onUpdate(A)}R.__version=A.version}function ut(R,A,z,Z,et,q){let vt=r.convert(z.format,z.colorSpace),at=r.convert(z.type),Et=y(z.internalFormat,vt,at,z.colorSpace),Pt=n.get(A),ft=n.get(z);if(ft.__renderTarget=A,!Pt.__hasExternalTextures){let yt=Math.max(1,A.width>>q),Vt=Math.max(1,A.height>>q);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,q,Et,yt,Vt,A.depth,0,vt,at,null):e.texImage2D(et,q,Et,yt,Vt,0,vt,at,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),J(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,et,ft.__webglTexture,0,mt(A)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,et,ft.__webglTexture,q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Tt(R,A,z){if(i.bindRenderbuffer(i.RENDERBUFFER,R),A.depthBuffer){let Z=A.depthTexture,et=Z&&Z.isDepthTexture?Z.type:null,q=_(A.stencilBuffer,et),vt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=mt(A);J(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at,q,A.width,A.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,at,q,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,q,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,R)}else{let Z=A.textures;for(let et=0;et<Z.length;et++){let q=Z[et],vt=r.convert(q.format,q.colorSpace),at=r.convert(q.type),Et=y(q.internalFormat,vt,at,q.colorSpace),Pt=mt(A);z&&J(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt,Et,A.width,A.height):J(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt,Et,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Et,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function wt(R,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=n.get(A.depthTexture);Z.__renderTarget=A,(!Z.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),L(A.depthTexture,0);let et=Z.__webglTexture,q=mt(A);if(A.depthTexture.format===Hs)J(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0);else if(A.depthTexture.format===rr)J(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function Kt(R){let A=n.get(R),z=R.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==R.depthTexture){let Z=R.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Z){let et=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Z.removeEventListener("dispose",et)};Z.addEventListener("dispose",et),A.__depthDisposeCallback=et}A.__boundDepthTexture=Z}if(R.depthTexture&&!A.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");let Z=R.texture.mipmaps;Z&&Z.length>0?wt(A.__webglFramebuffer[0],R):wt(A.__webglFramebuffer,R)}else if(z){A.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[Z]),A.__webglDepthbuffer[Z]===void 0)A.__webglDepthbuffer[Z]=i.createRenderbuffer(),Tt(A.__webglDepthbuffer[Z],R,!1);else{let et=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=A.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,q)}}else{let Z=R.texture.mipmaps;if(Z&&Z.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),Tt(A.__webglDepthbuffer,R,!1);else{let et=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,q)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function De(R,A,z){let Z=n.get(R);A!==void 0&&ut(Z.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Kt(R)}function B(R){let A=R.texture,z=n.get(R),Z=n.get(A);R.addEventListener("dispose",w);let et=R.textures,q=R.isWebGLCubeRenderTarget===!0,vt=et.length>1;if(vt||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=A.version,o.memory.textures++),q){z.__webglFramebuffer=[];for(let at=0;at<6;at++)if(A.mipmaps&&A.mipmaps.length>0){z.__webglFramebuffer[at]=[];for(let Et=0;Et<A.mipmaps.length;Et++)z.__webglFramebuffer[at][Et]=i.createFramebuffer()}else z.__webglFramebuffer[at]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){z.__webglFramebuffer=[];for(let at=0;at<A.mipmaps.length;at++)z.__webglFramebuffer[at]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(vt)for(let at=0,Et=et.length;at<Et;at++){let Pt=n.get(et[at]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&J(R)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let at=0;at<et.length;at++){let Et=et[at];z.__webglColorRenderbuffer[at]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[at]);let Pt=r.convert(Et.format,Et.colorSpace),ft=r.convert(Et.type),yt=y(Et.internalFormat,Pt,ft,Et.colorSpace,R.isXRRenderTarget===!0),Vt=mt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Vt,yt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,z.__webglColorRenderbuffer[at])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),Tt(z.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),xt(i.TEXTURE_CUBE_MAP,A);for(let at=0;at<6;at++)if(A.mipmaps&&A.mipmaps.length>0)for(let Et=0;Et<A.mipmaps.length;Et++)ut(z.__webglFramebuffer[at][Et],R,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,Et);else ut(z.__webglFramebuffer[at],R,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);p(A)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(vt){for(let at=0,Et=et.length;at<Et;at++){let Pt=et[at],ft=n.get(Pt),yt=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(yt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(yt,ft.__webglTexture),xt(yt,Pt),ut(z.__webglFramebuffer,R,Pt,i.COLOR_ATTACHMENT0+at,yt,0),p(Pt)&&f(yt)}e.unbindTexture()}else{let at=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(at=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(at,Z.__webglTexture),xt(at,A),A.mipmaps&&A.mipmaps.length>0)for(let Et=0;Et<A.mipmaps.length;Et++)ut(z.__webglFramebuffer[Et],R,A,i.COLOR_ATTACHMENT0,at,Et);else ut(z.__webglFramebuffer,R,A,i.COLOR_ATTACHMENT0,at,0);p(A)&&f(at),e.unbindTexture()}R.depthBuffer&&Kt(R)}function k(R){let A=R.textures;for(let z=0,Z=A.length;z<Z;z++){let et=A[z];if(p(et)){let q=M(R),vt=n.get(et).__webglTexture;e.bindTexture(q,vt),f(q),e.unbindTexture()}}}let ot=[],rt=[];function st(R){if(R.samples>0){if(J(R)===!1){let A=R.textures,z=R.width,Z=R.height,et=i.COLOR_BUFFER_BIT,q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=n.get(R),at=A.length>1;if(at)for(let Pt=0;Pt<A.length;Pt++)e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer);let Et=R.texture.mipmaps;Et&&Et.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let Pt=0;Pt<A.length;Pt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),at){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,vt.__webglColorRenderbuffer[Pt]);let ft=n.get(A[Pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ft,0)}i.blitFramebuffer(0,0,z,Z,0,0,z,Z,et,i.NEAREST),l===!0&&(ot.length=0,rt.length=0,ot.push(i.COLOR_ATTACHMENT0+Pt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(ot.push(q),rt.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,rt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ot))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),at)for(let Pt=0;Pt<A.length;Pt++){e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,vt.__webglColorRenderbuffer[Pt]);let ft=n.get(A[Pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,ft,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let A=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function mt(R){return Math.min(s.maxSamples,R.samples)}function J(R){let A=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function $(R){let A=o.render.frame;h.get(R)!==A&&(h.set(R,A),R.update())}function _t(R,A){let z=R.colorSpace,Z=R.format,et=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||z!==ns&&z!==Si&&(le.getTransfer(z)===pe?(Z!==Dn||et!==Hn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),A}function lt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=C,this.setTexture2D=L,this.setTexture2DArray=U,this.setTexture3D=G,this.setTextureCube=F,this.rebindTextures=De,this.setupRenderTarget=B,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=Kt,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=J}function E_(i,t){function e(n,s=Si){let r,o=le.getTransfer(s);if(n===Hn)return i.UNSIGNED_BYTE;if(n===tc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ec)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ih)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===sh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===eh)return i.BYTE;if(n===nh)return i.SHORT;if(n===nr)return i.UNSIGNED_SHORT;if(n===Qa)return i.INT;if(n===Xi)return i.UNSIGNED_INT;if(n===Wn)return i.FLOAT;if(n===ir)return i.HALF_FLOAT;if(n===rh)return i.ALPHA;if(n===oh)return i.RGB;if(n===Dn)return i.RGBA;if(n===Hs)return i.DEPTH_COMPONENT;if(n===rr)return i.DEPTH_STENCIL;if(n===nc)return i.RED;if(n===ic)return i.RED_INTEGER;if(n===ah)return i.RG;if(n===sc)return i.RG_INTEGER;if(n===rc)return i.RGBA_INTEGER;if(n===xo||n===_o||n===vo||n===yo)if(o===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===xo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===xo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===vo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===yo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===oc||n===ac||n===cc||n===lc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===oc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ac)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===cc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===lc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===hc||n===uc||n===fc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===hc||n===uc)return o===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===fc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===dc||n===pc||n===mc||n===gc||n===xc||n===_c||n===vc||n===yc||n===Mc||n===bc||n===Sc||n===wc||n===Tc||n===Ec)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===dc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===pc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===mc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===gc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_c)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Mc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===bc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Sc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Tc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ec)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ac||n===Cc||n===Rc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ac)return o===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Cc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Rc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ic||n===Pc||n===Dc||n===Lc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ic)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Pc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Dc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Lc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===sr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var A_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,C_=`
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

}`,Rh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Qr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new tn({vertexShader:A_,fragmentShader:C_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ge(new Me(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ih=class extends _i{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,m=null,d=null,x=null,g=typeof XRWebGLBinding<"u",p=new Rh,f={},M=e.getContextAttributes(),y=null,_=null,v=[],b=[],w=new It,E=null,S=new Ve;S.viewport=new xe;let T=new Ve;T.viewport=new xe;let I=[S,T],C=new Ga,N=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let j=v[X];return j===void 0&&(j=new Zs,v[X]=j),j.getTargetRaySpace()},this.getControllerGrip=function(X){let j=v[X];return j===void 0&&(j=new Zs,v[X]=j),j.getGripSpace()},this.getHand=function(X){let j=v[X];return j===void 0&&(j=new Zs,v[X]=j),j.getHandSpace()};function L(X){let j=b.indexOf(X.inputSource);if(j===-1)return;let ut=v[j];ut!==void 0&&(ut.update(X.inputSource,X.frame,c||o),ut.dispatchEvent({type:X.type,data:X.inputSource}))}function U(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",G);for(let X=0;X<v.length;X++){let j=b[X];j!==null&&(b[X]=null,v[X].disconnect(j))}N=null,D=null,p.reset();for(let X in f)delete f[X];t.setRenderTarget(y),d=null,m=null,u=null,s=null,_=null,Zt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return m!==null?m:d},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",U),s.addEventListener("inputsourceschange",G),M.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(w),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ut=null,Tt=null,wt=null;M.depth&&(wt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ut=M.stencil?rr:Hs,Tt=M.stencil?sr:Xi);let Kt={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:r};u=this.getBinding(),m=u.createProjectionLayer(Kt),s.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),_=new gn(m.textureWidth,m.textureHeight,{format:Dn,type:Hn,depthTexture:new jr(m.textureWidth,m.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}else{let ut={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ut),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new gn(d.framebufferWidth,d.framebufferHeight,{format:Dn,type:Hn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Zt.setContext(s),Zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function G(X){for(let j=0;j<X.removed.length;j++){let ut=X.removed[j],Tt=b.indexOf(ut);Tt>=0&&(b[Tt]=null,v[Tt].disconnect(ut))}for(let j=0;j<X.added.length;j++){let ut=X.added[j],Tt=b.indexOf(ut);if(Tt===-1){for(let Kt=0;Kt<v.length;Kt++)if(Kt>=b.length){b.push(ut),Tt=Kt;break}else if(b[Kt]===null){b[Kt]=ut,Tt=Kt;break}if(Tt===-1)break}let wt=v[Tt];wt&&wt.connect(ut)}}let F=new O,Y=new O;function it(X,j,ut){F.setFromMatrixPosition(j.matrixWorld),Y.setFromMatrixPosition(ut.matrixWorld);let Tt=F.distanceTo(Y),wt=j.projectionMatrix.elements,Kt=ut.projectionMatrix.elements,De=wt[14]/(wt[10]-1),B=wt[14]/(wt[10]+1),k=(wt[9]+1)/wt[5],ot=(wt[9]-1)/wt[5],rt=(wt[8]-1)/wt[0],st=(Kt[8]+1)/Kt[0],mt=De*rt,J=De*st,$=Tt/(-rt+st),_t=$*-rt;if(j.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(_t),X.translateZ($),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),wt[10]===-1)X.projectionMatrix.copy(j.projectionMatrix),X.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let lt=De+$,R=B+$,A=mt-_t,z=J+(Tt-_t),Z=k*B/R*lt,et=ot*B/R*lt;X.projectionMatrix.makePerspective(A,z,Z,et,lt,R),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function ht(X,j){j===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(j.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let j=X.near,ut=X.far;p.texture!==null&&(p.depthNear>0&&(j=p.depthNear),p.depthFar>0&&(ut=p.depthFar)),C.near=T.near=S.near=j,C.far=T.far=S.far=ut,(N!==C.near||D!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),N=C.near,D=C.far),C.layers.mask=X.layers.mask|6,S.layers.mask=C.layers.mask&3,T.layers.mask=C.layers.mask&5;let Tt=X.parent,wt=C.cameras;ht(C,Tt);for(let Kt=0;Kt<wt.length;Kt++)ht(wt[Kt],Tt);wt.length===2?it(C,S,T):C.projectionMatrix.copy(S.projectionMatrix),xt(X,C,Tt)};function xt(X,j,ut){ut===null?X.matrix.copy(j.matrixWorld):(X.matrix.copy(ut.matrixWorld),X.matrix.invert(),X.matrix.multiply(j.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(j.projectionMatrix),X.projectionMatrixInverse.copy(j.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Ws*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(m===null&&d===null))return l},this.setFoveation=function(X){l=X,m!==null&&(m.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(C)},this.getCameraTexture=function(X){return f[X]};let Ot=null;function Rt(X,j){if(h=j.getViewerPose(c||o),x=j,h!==null){let ut=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let Tt=!1;ut.length!==C.cameras.length&&(C.cameras.length=0,Tt=!0);for(let B=0;B<ut.length;B++){let k=ut[B],ot=null;if(d!==null)ot=d.getViewport(k);else{let st=u.getViewSubImage(m,k);ot=st.viewport,B===0&&(t.setRenderTargetTextures(_,st.colorTexture,st.depthStencilTexture),t.setRenderTarget(_))}let rt=I[B];rt===void 0&&(rt=new Ve,rt.layers.enable(B),rt.viewport=new xe,I[B]=rt),rt.matrix.fromArray(k.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(k.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(ot.x,ot.y,ot.width,ot.height),B===0&&(C.matrix.copy(rt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Tt===!0&&C.cameras.push(rt)}let wt=s.enabledFeatures;if(wt&&wt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){u=n.getBinding();let B=u.getDepthInformation(ut[0]);B&&B.isValid&&B.texture&&p.init(B,s.renderState)}if(wt&&wt.includes("camera-access")&&g){t.state.unbindTexture(),u=n.getBinding();for(let B=0;B<ut.length;B++){let k=ut[B].camera;if(k){let ot=f[k];ot||(ot=new Qr,f[k]=ot);let rt=u.getCameraImage(k);ot.sourceTexture=rt}}}}for(let ut=0;ut<v.length;ut++){let Tt=b[ut],wt=v[ut];Tt!==null&&wt!==void 0&&wt.update(Tt,j,c||o)}Ot&&Ot(X,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),x=null}let Zt=new xd;Zt.setAnimationLoop(Rt),this.setAnimationLoop=function(X){Ot=X},this.dispose=function(){}}},us=new Cn,R_=new re;function I_(i,t){function e(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function n(p,f){f.color.getRGB(p.fogColor.value,fh(i)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,M,y,_){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(p,f):f.isMeshToonMaterial?(r(p,f),u(p,f)):f.isMeshPhongMaterial?(r(p,f),h(p,f)):f.isMeshStandardMaterial?(r(p,f),m(p,f),f.isMeshPhysicalMaterial&&d(p,f,_)):f.isMeshMatcapMaterial?(r(p,f),x(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),g(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(o(p,f),f.isLineDashedMaterial&&a(p,f)):f.isPointsMaterial?l(p,f,M,y):f.isSpriteMaterial?c(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,e(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===en&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,e(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===en&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,e(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,e(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let M=t.get(f),y=M.envMap,_=M.envMapRotation;y&&(p.envMap.value=y,us.copy(_),us.x*=-1,us.y*=-1,us.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(us.y*=-1,us.z*=-1),p.envMapRotation.value.setFromMatrix4(R_.makeRotationFromEuler(us)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,p.aoMapTransform))}function o(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform))}function a(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function l(p,f,M,y){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*M,p.scale.value=y*.5,f.map&&(p.map.value=f.map,e(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function c(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function h(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function u(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function m(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function d(p,f,M){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===en&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,f){f.matcap&&(p.matcap.value=f.matcap)}function g(p,f){let M=t.get(f).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function P_(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,y){let _=y.program;n.uniformBlockBinding(M,_)}function c(M,y){let _=s[M.id];_===void 0&&(x(M),_=h(M),s[M.id]=_,M.addEventListener("dispose",p));let v=y.program;n.updateUBOMapping(M,v);let b=t.render.frame;r[M.id]!==b&&(m(M),r[M.id]=b)}function h(M){let y=u();M.__bindingPointIndex=y;let _=i.createBuffer(),v=M.__size,b=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,v,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,_),_}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(M){let y=s[M.id],_=M.uniforms,v=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let b=0,w=_.length;b<w;b++){let E=Array.isArray(_[b])?_[b]:[_[b]];for(let S=0,T=E.length;S<T;S++){let I=E[S];if(d(I,b,S,v)===!0){let C=I.__offset,N=Array.isArray(I.value)?I.value:[I.value],D=0;for(let L=0;L<N.length;L++){let U=N[L],G=g(U);typeof U=="number"||typeof U=="boolean"?(I.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,C+D,I.__data)):U.isMatrix3?(I.__data[0]=U.elements[0],I.__data[1]=U.elements[1],I.__data[2]=U.elements[2],I.__data[3]=0,I.__data[4]=U.elements[3],I.__data[5]=U.elements[4],I.__data[6]=U.elements[5],I.__data[7]=0,I.__data[8]=U.elements[6],I.__data[9]=U.elements[7],I.__data[10]=U.elements[8],I.__data[11]=0):(U.toArray(I.__data,D),D+=G.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,C,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(M,y,_,v){let b=M.value,w=y+"_"+_;if(v[w]===void 0)return typeof b=="number"||typeof b=="boolean"?v[w]=b:v[w]=b.clone(),!0;{let E=v[w];if(typeof b=="number"||typeof b=="boolean"){if(E!==b)return v[w]=b,!0}else if(E.equals(b)===!1)return E.copy(b),!0}return!1}function x(M){let y=M.uniforms,_=0,v=16;for(let w=0,E=y.length;w<E;w++){let S=Array.isArray(y[w])?y[w]:[y[w]];for(let T=0,I=S.length;T<I;T++){let C=S[T],N=Array.isArray(C.value)?C.value:[C.value];for(let D=0,L=N.length;D<L;D++){let U=N[D],G=g(U),F=_%v,Y=F%G.boundary,it=F+Y;_+=Y,it!==0&&v-it<G.storage&&(_+=v-it),C.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=_,_+=G.storage}}}let b=_%v;return b>0&&(_+=v-b),M.__size=_,M.__cache={},this}function g(M){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=48,y.storage=48):M.isMatrix4?(y.boundary=64,y.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),y}function p(M){let y=M.target;y.removeEventListener("dispose",p);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function f(){for(let M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:c,dispose:f}}var kc=class{constructor(t={}){let{canvas:e=Gf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:m=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let x=new Uint32Array(4),g=new Int32Array(4),p=null,f=null,M=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,v=!1;this._outputColorSpace=Ae;let b=0,w=0,E=null,S=-1,T=null,I=new xe,C=new xe,N=null,D=new Ut(0),L=0,U=e.width,G=e.height,F=1,Y=null,it=null,ht=new xe(0,0,U,G),xt=new xe(0,0,U,G),Ot=!1,Rt=new Ks,Zt=!1,X=!1,j=new re,ut=new O,Tt=new xe,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Kt=!1;function De(){return E===null?F:1}let B=n;function k(P,H){return e.getContext(P,H)}try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",bt,!1),e.addEventListener("webglcontextrestored",Lt,!1),e.addEventListener("webglcontextcreationerror",dt,!1),B===null){let H="webgl2";if(B=k(H,P),B===null)throw k(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let ot,rt,st,mt,J,$,_t,lt,R,A,z,Z,et,q,vt,at,Et,Pt,ft,yt,Vt,Ft,St,Jt;function V(){ot=new $1(B),ot.init(),Ft=new E_(B,ot),rt=new G1(B,ot,t,Ft),st=new w_(B,ot),rt.reversedDepthBuffer&&m&&st.buffers.depth.setReversed(!0),mt=new j1(B),J=new u_,$=new T_(B,ot,st,J,rt,Ft,mt),_t=new W1(_),lt=new Z1(_),R=new sm(B),St=new z1(B,R),A=new J1(B,R,mt,St),z=new tx(B,A,R,mt),ft=new Q1(B,rt,$),at=new H1(J),Z=new h_(_,_t,lt,ot,rt,St,at),et=new I_(_,J),q=new d_,vt=new v_(ot),Pt=new k1(_,_t,lt,st,z,d,l),Et=new b_(_,z,rt),Jt=new P_(B,mt,rt,st),yt=new V1(B,ot,mt),Vt=new K1(B,ot,mt),mt.programs=Z.programs,_.capabilities=rt,_.extensions=ot,_.properties=J,_.renderLists=q,_.shadowMap=Et,_.state=st,_.info=mt}V();let gt=new Ih(_,B);this.xr=gt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let P=ot.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=ot.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(P){P!==void 0&&(F=P,this.setSize(U,G,!1))},this.getSize=function(P){return P.set(U,G)},this.setSize=function(P,H,K=!0){if(gt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=P,G=H,e.width=Math.floor(P*F),e.height=Math.floor(H*F),K===!0&&(e.style.width=P+"px",e.style.height=H+"px"),this.setViewport(0,0,P,H)},this.getDrawingBufferSize=function(P){return P.set(U*F,G*F).floor()},this.setDrawingBufferSize=function(P,H,K){U=P,G=H,F=K,e.width=Math.floor(P*K),e.height=Math.floor(H*K),this.setViewport(0,0,P,H)},this.getCurrentViewport=function(P){return P.copy(I)},this.getViewport=function(P){return P.copy(ht)},this.setViewport=function(P,H,K,Q){P.isVector4?ht.set(P.x,P.y,P.z,P.w):ht.set(P,H,K,Q),st.viewport(I.copy(ht).multiplyScalar(F).round())},this.getScissor=function(P){return P.copy(xt)},this.setScissor=function(P,H,K,Q){P.isVector4?xt.set(P.x,P.y,P.z,P.w):xt.set(P,H,K,Q),st.scissor(C.copy(xt).multiplyScalar(F).round())},this.getScissorTest=function(){return Ot},this.setScissorTest=function(P){st.setScissorTest(Ot=P)},this.setOpaqueSort=function(P){Y=P},this.setTransparentSort=function(P){it=P},this.getClearColor=function(P){return P.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor(...arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha(...arguments)},this.clear=function(P=!0,H=!0,K=!0){let Q=0;if(P){let W=!1;if(E!==null){let pt=E.texture.format;W=pt===rc||pt===sc||pt===ic}if(W){let pt=E.texture.type,Ct=pt===Hn||pt===Xi||pt===nr||pt===sr||pt===tc||pt===ec,Nt=Pt.getClearColor(),Dt=Pt.getClearAlpha(),qt=Nt.r,Yt=Nt.g,Gt=Nt.b;Ct?(x[0]=qt,x[1]=Yt,x[2]=Gt,x[3]=Dt,B.clearBufferuiv(B.COLOR,0,x)):(g[0]=qt,g[1]=Yt,g[2]=Gt,g[3]=Dt,B.clearBufferiv(B.COLOR,0,g))}else Q|=B.COLOR_BUFFER_BIT}H&&(Q|=B.DEPTH_BUFFER_BIT),K&&(Q|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",bt,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),Pt.dispose(),q.dispose(),vt.dispose(),J.dispose(),_t.dispose(),lt.dispose(),z.dispose(),St.dispose(),Jt.dispose(),Z.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",Yn),gt.removeEventListener("sessionend",Kh),Yi.stop()};function bt(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),v=!0}function Lt(){console.log("THREE.WebGLRenderer: Context Restored."),v=!1;let P=mt.autoReset,H=Et.enabled,K=Et.autoUpdate,Q=Et.needsUpdate,W=Et.type;V(),mt.autoReset=P,Et.enabled=H,Et.autoUpdate=K,Et.needsUpdate=Q,Et.type=W}function dt(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function ct(P){let H=P.target;H.removeEventListener("dispose",ct),Bt(H)}function Bt(P){jt(P),J.remove(P)}function jt(P){let H=J.get(P).programs;H!==void 0&&(H.forEach(function(K){Z.releaseProgram(K)}),P.isShaderMaterial&&Z.releaseShaderCache(P))}this.renderBufferDirect=function(P,H,K,Q,W,pt){H===null&&(H=wt);let Ct=W.isMesh&&W.matrixWorld.determinant()<0,Nt=k0(P,H,K,Q,W);st.setMaterial(Q,Ct);let Dt=K.index,qt=1;if(Q.wireframe===!0){if(Dt=A.getWireframeAttribute(K),Dt===void 0)return;qt=2}let Yt=K.drawRange,Gt=K.attributes.position,oe=Yt.start*qt,ge=(Yt.start+Yt.count)*qt;pt!==null&&(oe=Math.max(oe,pt.start*qt),ge=Math.min(ge,(pt.start+pt.count)*qt)),Dt!==null?(oe=Math.max(oe,0),ge=Math.min(ge,Dt.count)):Gt!=null&&(oe=Math.max(oe,0),ge=Math.min(ge,Gt.count));let Le=ge-oe;if(Le<0||Le===1/0)return;St.setup(W,Q,Nt,K,Dt);let Te,ye=yt;if(Dt!==null&&(Te=R.get(Dt),ye=Vt,ye.setIndex(Te)),W.isMesh)Q.wireframe===!0?(st.setLineWidth(Q.wireframeLinewidth*De()),ye.setMode(B.LINES)):ye.setMode(B.TRIANGLES);else if(W.isLine){let Xt=Q.linewidth;Xt===void 0&&(Xt=1),st.setLineWidth(Xt*De()),W.isLineSegments?ye.setMode(B.LINES):W.isLineLoop?ye.setMode(B.LINE_LOOP):ye.setMode(B.LINE_STRIP)}else W.isPoints?ye.setMode(B.POINTS):W.isSprite&&ye.setMode(B.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)qs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ye.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(ot.get("WEBGL_multi_draw"))ye.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Xt=W._multiDrawStarts,Ie=W._multiDrawCounts,he=W._multiDrawCount,_n=Dt?R.get(Dt).bytesPerElement:1,vs=J.get(Q).currentProgram.getUniforms();for(let vn=0;vn<he;vn++)vs.setValue(B,"_gl_DrawID",vn),ye.render(Xt[vn]/_n,Ie[vn])}else if(W.isInstancedMesh)ye.renderInstances(oe,Le,W.count);else if(K.isInstancedBufferGeometry){let Xt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ie=Math.min(K.instanceCount,Xt);ye.renderInstances(oe,Le,Ie)}else ye.render(oe,Le)};function we(P,H,K){P.transparent===!0&&P.side===ce&&P.forceSinglePass===!1?(P.side=en,P.needsUpdate=!0,Do(P,H,K),P.side=xi,P.needsUpdate=!0,Do(P,H,K),P.side=ce):Do(P,H,K)}this.compile=function(P,H,K=null){K===null&&(K=P),f=vt.get(K),f.init(H),y.push(f),K.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(f.pushLight(W),W.castShadow&&f.pushShadow(W))}),P!==K&&P.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(f.pushLight(W),W.castShadow&&f.pushShadow(W))}),f.setupLights();let Q=new Set;return P.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let pt=W.material;if(pt)if(Array.isArray(pt))for(let Ct=0;Ct<pt.length;Ct++){let Nt=pt[Ct];we(Nt,K,W),Q.add(Nt)}else we(pt,K,W),Q.add(pt)}),f=y.pop(),Q},this.compileAsync=function(P,H,K=null){let Q=this.compile(P,H,K);return new Promise(W=>{function pt(){if(Q.forEach(function(Ct){J.get(Ct).currentProgram.isReady()&&Q.delete(Ct)}),Q.size===0){W(P);return}setTimeout(pt,10)}ot.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let fe=null;function ai(P){fe&&fe(P)}function Yn(){Yi.stop()}function Kh(){Yi.start()}let Yi=new xd;Yi.setAnimationLoop(ai),typeof self<"u"&&Yi.setContext(self),this.setAnimationLoop=function(P){fe=P,gt.setAnimationLoop(P),P===null?Yi.stop():Yi.start()},gt.addEventListener("sessionstart",Yn),gt.addEventListener("sessionend",Kh),this.render=function(P,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(H),H=gt.getCamera()),P.isScene===!0&&P.onBeforeRender(_,P,H,E),f=vt.get(P,y.length),f.init(H),y.push(f),j.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Rt.setFromProjectionMatrix(j,zn,H.reversedDepth),X=this.localClippingEnabled,Zt=at.init(this.clippingPlanes,X),p=q.get(P,M.length),p.init(),M.push(p),gt.enabled===!0&&gt.isPresenting===!0){let pt=_.xr.getDepthSensingMesh();pt!==null&&sl(pt,H,-1/0,_.sortObjects)}sl(P,H,0,_.sortObjects),p.finish(),_.sortObjects===!0&&p.sort(Y,it),Kt=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,Kt&&Pt.addToRenderList(p,P),this.info.render.frame++,Zt===!0&&at.beginShadows();let K=f.state.shadowsArray;Et.render(K,P,H),Zt===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=p.opaque,W=p.transmissive;if(f.setupLights(),H.isArrayCamera){let pt=H.cameras;if(W.length>0)for(let Ct=0,Nt=pt.length;Ct<Nt;Ct++){let Dt=pt[Ct];Qh(Q,W,P,Dt)}Kt&&Pt.render(P);for(let Ct=0,Nt=pt.length;Ct<Nt;Ct++){let Dt=pt[Ct];jh(p,P,Dt,Dt.viewport)}}else W.length>0&&Qh(Q,W,P,H),Kt&&Pt.render(P),jh(p,P,H);E!==null&&w===0&&($.updateMultisampleRenderTarget(E),$.updateRenderTargetMipmap(E)),P.isScene===!0&&P.onAfterRender(_,P,H),St.resetDefaultState(),S=-1,T=null,y.pop(),y.length>0?(f=y[y.length-1],Zt===!0&&at.setGlobalState(_.clippingPlanes,f.state.camera)):f=null,M.pop(),M.length>0?p=M[M.length-1]:p=null};function sl(P,H,K,Q){if(P.visible===!1)return;if(P.layers.test(H.layers)){if(P.isGroup)K=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(H);else if(P.isLight)f.pushLight(P),P.castShadow&&f.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||Rt.intersectsSprite(P)){Q&&Tt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(j);let Ct=z.update(P),Nt=P.material;Nt.visible&&p.push(P,Ct,Nt,K,Tt.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||Rt.intersectsObject(P))){let Ct=z.update(P),Nt=P.material;if(Q&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Tt.copy(P.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),Tt.copy(Ct.boundingSphere.center)),Tt.applyMatrix4(P.matrixWorld).applyMatrix4(j)),Array.isArray(Nt)){let Dt=Ct.groups;for(let qt=0,Yt=Dt.length;qt<Yt;qt++){let Gt=Dt[qt],oe=Nt[Gt.materialIndex];oe&&oe.visible&&p.push(P,Ct,oe,K,Tt.z,Gt)}}else Nt.visible&&p.push(P,Ct,Nt,K,Tt.z,null)}}let pt=P.children;for(let Ct=0,Nt=pt.length;Ct<Nt;Ct++)sl(pt[Ct],H,K,Q)}function jh(P,H,K,Q){let W=P.opaque,pt=P.transmissive,Ct=P.transparent;f.setupLightsView(K),Zt===!0&&at.setGlobalState(_.clippingPlanes,K),Q&&st.viewport(I.copy(Q)),W.length>0&&Po(W,H,K),pt.length>0&&Po(pt,H,K),Ct.length>0&&Po(Ct,H,K),st.buffers.depth.setTest(!0),st.buffers.depth.setMask(!0),st.buffers.color.setMask(!0),st.setPolygonOffset(!1)}function Qh(P,H,K,Q){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[Q.id]===void 0&&(f.state.transmissionRenderTarget[Q.id]=new gn(1,1,{generateMipmaps:!0,type:ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float")?ir:Hn,minFilter:Wi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:le.workingColorSpace}));let pt=f.state.transmissionRenderTarget[Q.id],Ct=Q.viewport||I;pt.setSize(Ct.z*_.transmissionResolutionScale,Ct.w*_.transmissionResolutionScale);let Nt=_.getRenderTarget(),Dt=_.getActiveCubeFace(),qt=_.getActiveMipmapLevel();_.setRenderTarget(pt),_.getClearColor(D),L=_.getClearAlpha(),L<1&&_.setClearColor(16777215,.5),_.clear(),Kt&&Pt.render(K);let Yt=_.toneMapping;_.toneMapping=bi;let Gt=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),f.setupLightsView(Q),Zt===!0&&at.setGlobalState(_.clippingPlanes,Q),Po(P,K,Q),$.updateMultisampleRenderTarget(pt),$.updateRenderTargetMipmap(pt),ot.has("WEBGL_multisampled_render_to_texture")===!1){let oe=!1;for(let ge=0,Le=H.length;ge<Le;ge++){let Te=H[ge],ye=Te.object,Xt=Te.geometry,Ie=Te.material,he=Te.group;if(Ie.side===ce&&ye.layers.test(Q.layers)){let _n=Ie.side;Ie.side=en,Ie.needsUpdate=!0,tu(ye,K,Q,Xt,Ie,he),Ie.side=_n,Ie.needsUpdate=!0,oe=!0}}oe===!0&&($.updateMultisampleRenderTarget(pt),$.updateRenderTargetMipmap(pt))}_.setRenderTarget(Nt,Dt,qt),_.setClearColor(D,L),Gt!==void 0&&(Q.viewport=Gt),_.toneMapping=Yt}function Po(P,H,K){let Q=H.isScene===!0?H.overrideMaterial:null;for(let W=0,pt=P.length;W<pt;W++){let Ct=P[W],Nt=Ct.object,Dt=Ct.geometry,qt=Ct.group,Yt=Ct.material;Yt.allowOverride===!0&&Q!==null&&(Yt=Q),Nt.layers.test(K.layers)&&tu(Nt,H,K,Dt,Yt,qt)}}function tu(P,H,K,Q,W,pt){P.onBeforeRender(_,H,K,Q,W,pt),P.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),W.onBeforeRender(_,H,K,Q,P,pt),W.transparent===!0&&W.side===ce&&W.forceSinglePass===!1?(W.side=en,W.needsUpdate=!0,_.renderBufferDirect(K,H,Q,W,P,pt),W.side=xi,W.needsUpdate=!0,_.renderBufferDirect(K,H,Q,W,P,pt),W.side=ce):_.renderBufferDirect(K,H,Q,W,P,pt),P.onAfterRender(_,H,K,Q,W,pt)}function Do(P,H,K){H.isScene!==!0&&(H=wt);let Q=J.get(P),W=f.state.lights,pt=f.state.shadowsArray,Ct=W.state.version,Nt=Z.getParameters(P,W.state,pt,H,K),Dt=Z.getProgramCacheKey(Nt),qt=Q.programs;Q.environment=P.isMeshStandardMaterial?H.environment:null,Q.fog=H.fog,Q.envMap=(P.isMeshStandardMaterial?lt:_t).get(P.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&P.envMap===null?H.environmentRotation:P.envMapRotation,qt===void 0&&(P.addEventListener("dispose",ct),qt=new Map,Q.programs=qt);let Yt=qt.get(Dt);if(Yt!==void 0){if(Q.currentProgram===Yt&&Q.lightsStateVersion===Ct)return nu(P,Nt),Yt}else Nt.uniforms=Z.getUniforms(P),P.onBeforeCompile(Nt,_),Yt=Z.acquireProgram(Nt,Dt),qt.set(Dt,Yt),Q.uniforms=Nt.uniforms;let Gt=Q.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Gt.clippingPlanes=at.uniform),nu(P,Nt),Q.needsLights=V0(P),Q.lightsStateVersion=Ct,Q.needsLights&&(Gt.ambientLightColor.value=W.state.ambient,Gt.lightProbe.value=W.state.probe,Gt.directionalLights.value=W.state.directional,Gt.directionalLightShadows.value=W.state.directionalShadow,Gt.spotLights.value=W.state.spot,Gt.spotLightShadows.value=W.state.spotShadow,Gt.rectAreaLights.value=W.state.rectArea,Gt.ltc_1.value=W.state.rectAreaLTC1,Gt.ltc_2.value=W.state.rectAreaLTC2,Gt.pointLights.value=W.state.point,Gt.pointLightShadows.value=W.state.pointShadow,Gt.hemisphereLights.value=W.state.hemi,Gt.directionalShadowMap.value=W.state.directionalShadowMap,Gt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Gt.spotShadowMap.value=W.state.spotShadowMap,Gt.spotLightMatrix.value=W.state.spotLightMatrix,Gt.spotLightMap.value=W.state.spotLightMap,Gt.pointShadowMap.value=W.state.pointShadowMap,Gt.pointShadowMatrix.value=W.state.pointShadowMatrix),Q.currentProgram=Yt,Q.uniformsList=null,Yt}function eu(P){if(P.uniformsList===null){let H=P.currentProgram.getUniforms();P.uniformsList=cr.seqWithValue(H.seq,P.uniforms)}return P.uniformsList}function nu(P,H){let K=J.get(P);K.outputColorSpace=H.outputColorSpace,K.batching=H.batching,K.batchingColor=H.batchingColor,K.instancing=H.instancing,K.instancingColor=H.instancingColor,K.instancingMorph=H.instancingMorph,K.skinning=H.skinning,K.morphTargets=H.morphTargets,K.morphNormals=H.morphNormals,K.morphColors=H.morphColors,K.morphTargetsCount=H.morphTargetsCount,K.numClippingPlanes=H.numClippingPlanes,K.numIntersection=H.numClipIntersection,K.vertexAlphas=H.vertexAlphas,K.vertexTangents=H.vertexTangents,K.toneMapping=H.toneMapping}function k0(P,H,K,Q,W){H.isScene!==!0&&(H=wt),$.resetTextureUnits();let pt=H.fog,Ct=Q.isMeshStandardMaterial?H.environment:null,Nt=E===null?_.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:ns,Dt=(Q.isMeshStandardMaterial?lt:_t).get(Q.envMap||Ct),qt=Q.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Yt=!!K.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Gt=!!K.morphAttributes.position,oe=!!K.morphAttributes.normal,ge=!!K.morphAttributes.color,Le=bi;Q.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Le=_.toneMapping);let Te=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ye=Te!==void 0?Te.length:0,Xt=J.get(Q),Ie=f.state.lights;if(Zt===!0&&(X===!0||P!==T)){let ln=P===T&&Q.id===S;at.setState(Q,P,ln)}let he=!1;Q.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==Ie.state.version||Xt.outputColorSpace!==Nt||W.isBatchedMesh&&Xt.batching===!1||!W.isBatchedMesh&&Xt.batching===!0||W.isBatchedMesh&&Xt.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Xt.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Xt.instancing===!1||!W.isInstancedMesh&&Xt.instancing===!0||W.isSkinnedMesh&&Xt.skinning===!1||!W.isSkinnedMesh&&Xt.skinning===!0||W.isInstancedMesh&&Xt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Xt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Xt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Xt.instancingMorph===!1&&W.morphTexture!==null||Xt.envMap!==Dt||Q.fog===!0&&Xt.fog!==pt||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==at.numPlanes||Xt.numIntersection!==at.numIntersection)||Xt.vertexAlphas!==qt||Xt.vertexTangents!==Yt||Xt.morphTargets!==Gt||Xt.morphNormals!==oe||Xt.morphColors!==ge||Xt.toneMapping!==Le||Xt.morphTargetsCount!==ye)&&(he=!0):(he=!0,Xt.__version=Q.version);let _n=Xt.currentProgram;he===!0&&(_n=Do(Q,H,W));let vs=!1,vn=!1,mr=!1,Pe=_n.getUniforms(),Tn=Xt.uniforms;if(st.useProgram(_n.program)&&(vs=!0,vn=!0,mr=!0),Q.id!==S&&(S=Q.id,vn=!0),vs||T!==P){st.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Pe.setValue(B,"projectionMatrix",P.projectionMatrix),Pe.setValue(B,"viewMatrix",P.matrixWorldInverse);let mn=Pe.map.cameraPosition;mn!==void 0&&mn.setValue(B,ut.setFromMatrixPosition(P.matrixWorld)),rt.logarithmicDepthBuffer&&Pe.setValue(B,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Pe.setValue(B,"isOrthographic",P.isOrthographicCamera===!0),T!==P&&(T=P,vn=!0,mr=!0)}if(W.isSkinnedMesh){Pe.setOptional(B,W,"bindMatrix"),Pe.setOptional(B,W,"bindMatrixInverse");let ln=W.skeleton;ln&&(ln.boneTexture===null&&ln.computeBoneTexture(),Pe.setValue(B,"boneTexture",ln.boneTexture,$))}W.isBatchedMesh&&(Pe.setOptional(B,W,"batchingTexture"),Pe.setValue(B,"batchingTexture",W._matricesTexture,$),Pe.setOptional(B,W,"batchingIdTexture"),Pe.setValue(B,"batchingIdTexture",W._indirectTexture,$),Pe.setOptional(B,W,"batchingColorTexture"),W._colorsTexture!==null&&Pe.setValue(B,"batchingColorTexture",W._colorsTexture,$));let En=K.morphAttributes;if((En.position!==void 0||En.normal!==void 0||En.color!==void 0)&&ft.update(W,K,_n),(vn||Xt.receiveShadow!==W.receiveShadow)&&(Xt.receiveShadow=W.receiveShadow,Pe.setValue(B,"receiveShadow",W.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(Tn.envMap.value=Dt,Tn.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&H.environment!==null&&(Tn.envMapIntensity.value=H.environmentIntensity),vn&&(Pe.setValue(B,"toneMappingExposure",_.toneMappingExposure),Xt.needsLights&&z0(Tn,mr),pt&&Q.fog===!0&&et.refreshFogUniforms(Tn,pt),et.refreshMaterialUniforms(Tn,Q,F,G,f.state.transmissionRenderTarget[P.id]),cr.upload(B,eu(Xt),Tn,$)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(cr.upload(B,eu(Xt),Tn,$),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Pe.setValue(B,"center",W.center),Pe.setValue(B,"modelViewMatrix",W.modelViewMatrix),Pe.setValue(B,"normalMatrix",W.normalMatrix),Pe.setValue(B,"modelMatrix",W.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let ln=Q.uniformsGroups;for(let mn=0,rl=ln.length;mn<rl;mn++){let Zi=ln[mn];Jt.update(Zi,_n),Jt.bind(Zi,_n)}}return _n}function z0(P,H){P.ambientLightColor.needsUpdate=H,P.lightProbe.needsUpdate=H,P.directionalLights.needsUpdate=H,P.directionalLightShadows.needsUpdate=H,P.pointLights.needsUpdate=H,P.pointLightShadows.needsUpdate=H,P.spotLights.needsUpdate=H,P.spotLightShadows.needsUpdate=H,P.rectAreaLights.needsUpdate=H,P.hemisphereLights.needsUpdate=H}function V0(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(P,H,K){let Q=J.get(P);Q.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),J.get(P.texture).__webglTexture=H,J.get(P.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:K,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,H){let K=J.get(P);K.__webglFramebuffer=H,K.__useDefaultFramebuffer=H===void 0};let G0=B.createFramebuffer();this.setRenderTarget=function(P,H=0,K=0){E=P,b=H,w=K;let Q=!0,W=null,pt=!1,Ct=!1;if(P){let Dt=J.get(P);if(Dt.__useDefaultFramebuffer!==void 0)st.bindFramebuffer(B.FRAMEBUFFER,null),Q=!1;else if(Dt.__webglFramebuffer===void 0)$.setupRenderTarget(P);else if(Dt.__hasExternalTextures)$.rebindTextures(P,J.get(P.texture).__webglTexture,J.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Gt=P.depthTexture;if(Dt.__boundDepthTexture!==Gt){if(Gt!==null&&J.has(Gt)&&(P.width!==Gt.image.width||P.height!==Gt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");$.setupDepthRenderbuffer(P)}}let qt=P.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(Ct=!0);let Yt=J.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Yt[H])?W=Yt[H][K]:W=Yt[H],pt=!0):P.samples>0&&$.useMultisampledRTT(P)===!1?W=J.get(P).__webglMultisampledFramebuffer:Array.isArray(Yt)?W=Yt[K]:W=Yt,I.copy(P.viewport),C.copy(P.scissor),N=P.scissorTest}else I.copy(ht).multiplyScalar(F).floor(),C.copy(xt).multiplyScalar(F).floor(),N=Ot;if(K!==0&&(W=G0),st.bindFramebuffer(B.FRAMEBUFFER,W)&&Q&&st.drawBuffers(P,W),st.viewport(I),st.scissor(C),st.setScissorTest(N),pt){let Dt=J.get(P.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+H,Dt.__webglTexture,K)}else if(Ct){let Dt=H;for(let qt=0;qt<P.textures.length;qt++){let Yt=J.get(P.textures[qt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+qt,Yt.__webglTexture,K,Dt)}}else if(P!==null&&K!==0){let Dt=J.get(P.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Dt.__webglTexture,K)}S=-1},this.readRenderTargetPixels=function(P,H,K,Q,W,pt,Ct,Nt=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=J.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ct!==void 0&&(Dt=Dt[Ct]),Dt){st.bindFramebuffer(B.FRAMEBUFFER,Dt);try{let qt=P.textures[Nt],Yt=qt.format,Gt=qt.type;if(!rt.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!rt.textureTypeReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=P.width-Q&&K>=0&&K<=P.height-W&&(P.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Nt),B.readPixels(H,K,Q,W,Ft.convert(Yt),Ft.convert(Gt),pt))}finally{let qt=E!==null?J.get(E).__webglFramebuffer:null;st.bindFramebuffer(B.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(P,H,K,Q,W,pt,Ct,Nt=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=J.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ct!==void 0&&(Dt=Dt[Ct]),Dt)if(H>=0&&H<=P.width-Q&&K>=0&&K<=P.height-W){st.bindFramebuffer(B.FRAMEBUFFER,Dt);let qt=P.textures[Nt],Yt=qt.format,Gt=qt.type;if(!rt.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!rt.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let oe=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,oe),B.bufferData(B.PIXEL_PACK_BUFFER,pt.byteLength,B.STREAM_READ),P.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Nt),B.readPixels(H,K,Q,W,Ft.convert(Yt),Ft.convert(Gt),0);let ge=E!==null?J.get(E).__webglFramebuffer:null;st.bindFramebuffer(B.FRAMEBUFFER,ge);let Le=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Hf(B,Le,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,oe),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,pt),B.deleteBuffer(oe),B.deleteSync(Le),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,H=null,K=0){let Q=Math.pow(2,-K),W=Math.floor(P.image.width*Q),pt=Math.floor(P.image.height*Q),Ct=H!==null?H.x:0,Nt=H!==null?H.y:0;$.setTexture2D(P,0),B.copyTexSubImage2D(B.TEXTURE_2D,K,0,0,Ct,Nt,W,pt),st.unbindTexture()};let H0=B.createFramebuffer(),W0=B.createFramebuffer();this.copyTextureToTexture=function(P,H,K=null,Q=null,W=0,pt=null){pt===null&&(W!==0?(qs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pt=W,W=0):pt=0);let Ct,Nt,Dt,qt,Yt,Gt,oe,ge,Le,Te=P.isCompressedTexture?P.mipmaps[pt]:P.image;if(K!==null)Ct=K.max.x-K.min.x,Nt=K.max.y-K.min.y,Dt=K.isBox3?K.max.z-K.min.z:1,qt=K.min.x,Yt=K.min.y,Gt=K.isBox3?K.min.z:0;else{let En=Math.pow(2,-W);Ct=Math.floor(Te.width*En),Nt=Math.floor(Te.height*En),P.isDataArrayTexture?Dt=Te.depth:P.isData3DTexture?Dt=Math.floor(Te.depth*En):Dt=1,qt=0,Yt=0,Gt=0}Q!==null?(oe=Q.x,ge=Q.y,Le=Q.z):(oe=0,ge=0,Le=0);let ye=Ft.convert(H.format),Xt=Ft.convert(H.type),Ie;H.isData3DTexture?($.setTexture3D(H,0),Ie=B.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?($.setTexture2DArray(H,0),Ie=B.TEXTURE_2D_ARRAY):($.setTexture2D(H,0),Ie=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,H.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,H.unpackAlignment);let he=B.getParameter(B.UNPACK_ROW_LENGTH),_n=B.getParameter(B.UNPACK_IMAGE_HEIGHT),vs=B.getParameter(B.UNPACK_SKIP_PIXELS),vn=B.getParameter(B.UNPACK_SKIP_ROWS),mr=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Te.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Te.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,qt),B.pixelStorei(B.UNPACK_SKIP_ROWS,Yt),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Gt);let Pe=P.isDataArrayTexture||P.isData3DTexture,Tn=H.isDataArrayTexture||H.isData3DTexture;if(P.isDepthTexture){let En=J.get(P),ln=J.get(H),mn=J.get(En.__renderTarget),rl=J.get(ln.__renderTarget);st.bindFramebuffer(B.READ_FRAMEBUFFER,mn.__webglFramebuffer),st.bindFramebuffer(B.DRAW_FRAMEBUFFER,rl.__webglFramebuffer);for(let Zi=0;Zi<Dt;Zi++)Pe&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,J.get(P).__webglTexture,W,Gt+Zi),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,J.get(H).__webglTexture,pt,Le+Zi)),B.blitFramebuffer(qt,Yt,Ct,Nt,oe,ge,Ct,Nt,B.DEPTH_BUFFER_BIT,B.NEAREST);st.bindFramebuffer(B.READ_FRAMEBUFFER,null),st.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(W!==0||P.isRenderTargetTexture||J.has(P)){let En=J.get(P),ln=J.get(H);st.bindFramebuffer(B.READ_FRAMEBUFFER,H0),st.bindFramebuffer(B.DRAW_FRAMEBUFFER,W0);for(let mn=0;mn<Dt;mn++)Pe?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,En.__webglTexture,W,Gt+mn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,En.__webglTexture,W),Tn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ln.__webglTexture,pt,Le+mn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ln.__webglTexture,pt),W!==0?B.blitFramebuffer(qt,Yt,Ct,Nt,oe,ge,Ct,Nt,B.COLOR_BUFFER_BIT,B.NEAREST):Tn?B.copyTexSubImage3D(Ie,pt,oe,ge,Le+mn,qt,Yt,Ct,Nt):B.copyTexSubImage2D(Ie,pt,oe,ge,qt,Yt,Ct,Nt);st.bindFramebuffer(B.READ_FRAMEBUFFER,null),st.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Tn?P.isDataTexture||P.isData3DTexture?B.texSubImage3D(Ie,pt,oe,ge,Le,Ct,Nt,Dt,ye,Xt,Te.data):H.isCompressedArrayTexture?B.compressedTexSubImage3D(Ie,pt,oe,ge,Le,Ct,Nt,Dt,ye,Te.data):B.texSubImage3D(Ie,pt,oe,ge,Le,Ct,Nt,Dt,ye,Xt,Te):P.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,pt,oe,ge,Ct,Nt,ye,Xt,Te.data):P.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,pt,oe,ge,Te.width,Te.height,ye,Te.data):B.texSubImage2D(B.TEXTURE_2D,pt,oe,ge,Ct,Nt,ye,Xt,Te);B.pixelStorei(B.UNPACK_ROW_LENGTH,he),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,_n),B.pixelStorei(B.UNPACK_SKIP_PIXELS,vs),B.pixelStorei(B.UNPACK_SKIP_ROWS,vn),B.pixelStorei(B.UNPACK_SKIP_IMAGES,mr),pt===0&&H.generateMipmaps&&B.generateMipmap(Ie),st.unbindTexture()},this.initRenderTarget=function(P){J.get(P).__webglFramebuffer===void 0&&$.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?$.setTextureCube(P,0):P.isData3DTexture?$.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?$.setTexture2DArray(P,0):$.setTexture2D(P,0),st.unbindTexture()},this.resetState=function(){b=0,w=0,E=null,st.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}};var So=new O;function Ln(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;So.copy(t),So[n]=0,So.normalize();let c=.5*o/(o+a),h=1-So.angleTo(i)/l;return Math.sign(So[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Vc=class i extends Rn{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new O,c=new O,h=new O(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,m=this.attributes.normal.array,d=this.attributes.uv.array,x=u.length/6,g=new O,p=.5/o;for(let f=0,M=0;f<u.length;f+=3,M+=2)switch(l.fromArray(u,f),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),u[f+0]=h.x*Math.sign(l.x)+c.x*r,u[f+1]=h.y*Math.sign(l.y)+c.y*r,u[f+2]=h.z*Math.sign(l.z)+c.z*r,m[f+0]=c.x,m[f+1]=c.y,m[f+2]=c.z,Math.floor(f/x)){case 0:g.set(1,0,0),d[M+0]=Ln(g,c,"z","y",r,n),d[M+1]=1-Ln(g,c,"y","z",r,e);break;case 1:g.set(-1,0,0),d[M+0]=1-Ln(g,c,"z","y",r,n),d[M+1]=1-Ln(g,c,"y","z",r,e);break;case 2:g.set(0,1,0),d[M+0]=1-Ln(g,c,"x","z",r,t),d[M+1]=Ln(g,c,"z","x",r,n);break;case 3:g.set(0,-1,0),d[M+0]=1-Ln(g,c,"x","z",r,t),d[M+1]=1-Ln(g,c,"z","x",r,n);break;case 4:g.set(0,0,1),d[M+0]=1-Ln(g,c,"x","y",r,t),d[M+1]=1-Ln(g,c,"y","x",r,e);break;case 5:g.set(0,0,-1),d[M+0]=Ln(g,c,"x","y",r,t),d[M+1]=1-Ln(g,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function Gc(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new ae,c=0;for(let h=0;h<i.length;++h){let u=i[h],m=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),m++}if(m!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,u=[];for(let m=0;m<i.length;++m){let d=i[m].index;for(let x=0;x<d.count;++x)u.push(d.getX(x)+h);h+=i[m].attributes.position.count}l.setIndex(u)}for(let h in r){let u=bd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let m=0;m<u;++m){let d=[];for(let g=0;g<o[h].length;++g)d.push(o[h][g][m]);let x=bd(d);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(x)}}return l}function bd(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Oe(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let m=0,d=h.count;m<d;m++)for(let x=0;x<e;x++){let g=h.getComponent(m,x);a.setComponent(m+u,x,g)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var Mt=(...i)=>new O(...i);function Wt(i,t,e,n=0,s=0,r=0){let o=new Ge(t,e);return o.position.set(n,s,r),i.add(o),o}function tt(i,t,e,n,s,r,o,a,l=0){return Wt(i,l?new Vc(r,o,a,2,l):new Rn(r,o,a),t,e,n,s)}function nn(i){let t=new Map;for(let e of[...i.children]){if(!e.isMesh||e.isInstancedMesh)continue;e.updateMatrix();let n=e.geometry.index?e.geometry.toNonIndexed():e.geometry;n.deleteAttribute("uv"),n.applyMatrix4(e.matrix),t.has(e.material)||t.set(e.material,[]),t.get(e.material).push(n),i.remove(e)}for(let[e,n]of t)Wt(i,Gc(n),e)}function te(i,t,e,n,s,r=8,o=s){let a=e.clone().lerp(n,.5),l=Wt(i,new In(o,s,e.distanceTo(n),r),t,...a.toArray());return l.quaternion.setFromUnitVectors(Mt(0,1,0),n.clone().sub(e).normalize()),l}function kt(i,t,e,n=!1){let s=new ae,r=e[0].length,o=[];for(let a=1;a<e.length;a++)for(let l=1;l<r;l++){let c=a*r+l;o.push(c-r-1,c-r,c,c-r-1,c,c-1)}if(n)for(let a of[0,(e.length-1)*r])for(let l=1;l<r-1;l++)o.push(a,a+l,a+l+1);return s.setAttribute("position",new $t(e.flat(2),3)),s.setIndex(o),s.computeVertexNormals(),Wt(i,s,t)}function Ce(i,t=4){let e=[];for(let n=0;n<i.length-1;n++)for(let s=0;s<t;s++){let r=s/t;e.push(i[n].map((o,a)=>{let l=i[Math.max(n-1,0)][a],c=i[n+1][a],h=i[Math.min(n+2,i.length-1)][a];return o+.5*r*(c-l+r*(2*l-5*o+4*c-h+r*(3*(o-c)+h-l)))}))}return[...e,i.at(-1)]}function Sd(i,t,e,n,s=12){let r=new Vi(e.map(o=>Mt(...o)));Wt(i,new oo(r,s,n,6,!1),t)}function wi(i){return[...i.slice(1).reverse().map(([t,e,n])=>[-t,e,n]),...i]}function wd(i,t,e){let n=new ne,s=new ne;i.add(n),n.add(s),n.visible=!1,n.position.copy(t),n.quaternion.copy(e);let r=g=>new je({color:g,roughness:.39,metalness:.34}),o=r(1713200),a=r(12504019),l=r(16756248),c=new se({color:6356939}),h=r(1119003);for(let g of[-1,1]){tt(n,l,g*1.57,.035,0,.095,.03,6.5),tt(n,l,0,.035,g*3.22,3.24,.03,.105);for(let p=0;p<7;p++)tt(n,o,g*1.57,.055,p*.92-2.8,.102,.025,.41).rotation.y=.12;for(let p of[-1.32,1.32])tt(s,o,g*1.05,.087,p,.7,.16,.32,.03),tt(s,l,g*.83,.2,p,.3,.36,.23,.03),tt(s,a,g*.83,.4,p,.17,.19,.14,.01)}for(let g of[-2.8,2.8])tt(n,l,1.84,1.61,g,.12,3.28,.12),tt(n,o,1.84,.47,g,.25,.88,.25,.05),tt(n,c,1.84,2.07,g,.14,.8,.14),tt(n,o,.37,3.24,g,3.14,.16,.18),tt(n,c,.37,3.14,g,2.96,.04,.14),te(n,a,Mt(1.84,2.52,g),Mt(.89,3.24,g),.044);tt(n,o,1.84,3.24,0,.19,.22,5.6),tt(n,l,1.84,3.38,0,.14,.09,5.6);for(let g=0;g<3;g++)Wt(n,new Ue(.29,.121,9,32),h,1.9,.17+g*.245,-1.92).rotation.x=1.571;tt(n,o,1.88,.63,1.74,.52,1.25,1.35,.04);for(let g=0;g<5;g++)tt(n,l,1.608,.27+g*.203,1.74,.04,.176,1.25),tt(n,a,1.58,.302+g*.203,1.74,.04,.022,.8);tt(n,o,2.04,1.31,0,.12,2.6,5.56);for(let g=-8;g<=8;g++)tt(n,a,1.964,1.29,g*.31,.042,2.51,.028);tt(n,l,1.924,.61,0,.072,.117,5.58),tt(n,l,1.926,2.26,0,.072,.117,5.58),tt(n,o,1.89,2.81,0,.17,.74,5.58);for(let g of[-1,1])for(let p=0;p<3;p++)tt(n,l,1.78,2.81,g*(1.81+p*.29),.06,.45,.14).rotation.x=-.32;nn(n),nn(s);let u=document.createElement("canvas");u.width=768,u.height=128;let m=u.getContext("2d");m.fillStyle="#102338",m.fillRect(0,0,768,128),m.fillStyle="#ffcd43",m.font="italic 900 78px Arial",m.textAlign="center",m.fillText("COASTLINE GP",384,94);let d=new Xe(u);d.colorSpace=Ae;let x=Wt(n,new Me(3.42,.57),new se({map:d}),1.79,2.8,0);return x.rotation.y=-Math.PI/2,(g,p)=>{let f=g.pit;n.visible=!p&&!!f&&(f.phase==="in"||f.phase==="service"||f.exit>0||f.phase==="booked"&&f.target-g.d<250),s.visible=f?.phase==="service",s.scale.y=s.visible?.23+.77*Td(f.remaining):1}}var Td=i=>Math.min(1,(5-i)*1.6,i*1.65);function Ed(i,t){var n;let e=t.pit?.phase==="service"?t.pit.remaining:0;e&&(i.root.position.y+=Td(e)*.25);for(let s of i.wheels){let r=(n=s.userData).mount??(n.mount=s.position.x),o=Math.max(0,1-Math.abs(e-2.65)/1.4);s.position.x=r+Math.sign(r)*.62*Math.sin(o*1.57),s.visible=!(e>2.41&&e<2.86)}}function Ad(i,t){let n=new Oe(new Float32Array(17280),3).setUsage(Mo),s=new ae;s.setAttribute("position",n);let r=new se({color:1249562,transparent:!0,opacity:.49,depthWrite:!1,side:ce,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),o=new Ge(s,r);o.frustumCulled=!1,o.renderOrder=2,i.add(o);let a,l,c;function h(){a=l=0,c=[],s.setDrawRange(0,0)}h();function u(m,d,x){let g=a;m.forEach((p,f)=>{if(p.done||p.v<7||!p.gear.sliding&&!(p.brake&&p.slip>.1)&&p.slip<.42){c[f]=null;return}let M=d[f].wheels.find(E=>E.position.z>0).position,y=-p.gear.yaw-p.dx*.019,_=p.x+Math.sin(y)*M.z,v=p.d-M.z*Math.cos(y),b=[-1,1].map(E=>{let S=E*Math.abs(M.x),T=_+S*Math.cos(y),I=v+S*Math.sin(y);return[t(I,T-.119,.029),t(I,T+.119,.029)]}),w=c[f];if(w&&p.d-w.d<21)for(let E=0;E<2;E++){let[S,T]=w.strip[E],[I,C]=b[E],N=a*6;for(let D of[S,T,I,T,C,I])n.setXYZ(N++,D.x,D.y,D.z);a=(a+1)%960,l=Math.min(960,l+1)}c[f]={d:p.d,strip:b}}),g!==a&&(n.needsUpdate=!0,s.setDrawRange(0,l*6)),r.opacity=x==="Rain"?.21:.48}return{update:u,reset:h}}function Cd(i,t,e,n,s,r,o,a,l,c){let h=o(1779249),u=o(15785919),m=o(7684395),d=s*.5,x=(g,p,f,M,y,_,v)=>tt(i,v,g,p,d+f,M,y,_);for(let g of[-1,1]){let p=g*(e/2-.16);x(p,n*.49,.17,.12,n,.17,h);for(let f of[r*.44,r+.48,n-.63])x(p,f,.16,.24,.07,.26,u);x(g*e*.47,r*.45,.55,.34,.64,.49,t<2?u:h),x(g*e*.47,r*.45,.813,.25,.49,.066,a)}if(t<2){let g=t?m:o(c?.scene==="span"?2066585:4157796);for(let p of[-1,0,1]){let f=p*e*.311,M=r+.5*(n*.86-r),y=n*.86-r;x(f,M,.067,e*.157,y,.11,o(t?3490384:3495271));for(let _ of[-1,0,1])x(f+_*e*.079,M,.14,.086,y,.12,u);x(f,M+.24,.14,e*.158,.084,.12,u);for(let _ of[-1,1])x(f+_*e*.108,M,.14,e*.046,y*.94,.14,g);x(f,r+.78,1.36,e*.136,.26,.36,o(10765874)),x(f,r+.97,1.36,e*.139,.19,.38,o(4481581));for(let _ of[-1,0,1])x(f+_*e*.039,r+1.061,1.46,.34,.17,.22,o(t?16763735:14889826))}for(let p of[-1,1]){let f=n+(t?.246:.111)*e;tt(i,h,0,f,p*s*.24,.31,.23,s*.6+.99)}}else{tt(i,o(6648186),-.18*e,n+.78,-.4,e*.37,1.39,s*.51);for(let g=0;g<4;g++)tt(i,h,-e*.18,n+.39+g*.237,s*.255-.35,e*.32,.12,.16);for(let g of[-1,1]){let p=e*.274*g;x(p,r+.78,.05,e*.362,1.39,.18,h);for(let f=-2;f<=2;f++)x(p+f*e*.069,r+.78,.184,e*.058,1.08,.1,t===3&&f!==g?a:o(5398121))}if(t===3){let g=c?.scene==="prism"?l:a;for(let p of[-1,1])x(p*e*.491,n*.67,.234,.13,n*.61,.14,g);x(0,n-.46,.22,e,.09,.16,g)}else for(let g=-2;g<=2;g++)x(g*e*.185,r-.43,.74,e*.165,.51,1.43,o(g%2?12074265:15583867))}}function Rd(i,t,e,n,s,r){let o=[];for(let h=0;h<e;h+=4){let u=Math.abs(s(h));u>.013&&u>=Math.abs(s(h-4))&&u>Math.abs(s(h+4))&&o.push(h)}let a=[];for(let h of o.sort((u,m)=>Math.abs(s(m))-Math.abs(s(u))))a.every(u=>Math.min(Math.abs(h-u),e-Math.abs(h-u))>172)&&a.push(h);let l=r(1778480),c=r(7831431);for(let h of[50,100]){if(!a.length)continue;let u=document.createElement("canvas");u.width=256,u.height=144;let m=u.getContext("2d");m.fillStyle="#f5f3ec",m.fillRect(0,0,256,144),m.fillStyle=h===50?"#ef5125":"#207bd0",m.fillRect(0,0,256,17),m.fillStyle="#11203b",m.textAlign="center",m.font="900 119px Arial",m.fillText(String(h),128,123);let d=new Xe(u);d.colorSpace=Ae,d.anisotropy=4;let x=new an(new Me(1.74,.98),new se({map:d}),a.length),g=new Re;for(let[p,f]of a.entries()){let M=f-h,y=-Math.sign(s(f)),_=n(M,y*8.38,2.57),v=n(M-9).sub(n(M)).normalize();g.position.copy(_),g.rotation.y=Math.atan2(v.x,v.z)-y*.19,g.updateMatrix(),x.setMatrixAt(p,g.matrix);let b=tt(i,l,..._.toArray(),1.86,1.11,.12);b.quaternion.copy(g.quaternion),b.translateZ(-.084),te(i,c,n(M,y*8.38,-.12),_,.069)}t.add(x)}}function Id(i,t,e,n){let s=new Ve,r=new gn(1,1);s.layers.set(2);let o=new re,a=new O,l=new O,c=e.userData.mirror={mirrorProjection:{value:o},mirrorFrame:{value:r.texture},mirrorGain:{value:0}},h=new Ut,u=0;return{dispose(){r.dispose()},render(m,d,x,g,p,f,M){let y=x.weather==="Rain";if(!((y||f)&&!p&&x.quality!=="Economy"&&M>.81)){c.mirrorGain.value=0;return}if(!g&&x.quality!=="High"&&c.mirrorGain.value>0&&++u%2)return;let v=x.quality==="High"?512:320;r.setSize(v,Math.min(592,Math.round(v/m.aspect)));let b=n(d.d),w=n(d.d+1).sub(b);a.crossVectors(n(d.d,1).sub(b),w).normalize(),m.updateMatrixWorld(),s.position.copy(m.position).sub(b).reflect(a).add(b),m.getWorldDirection(l).reflect(a),s.up.set(0,1,0).applyQuaternion(m.quaternion).reflect(a),s.lookAt(l.add(s.position)),s.projectionMatrix.copy(m.projectionMatrix),s.projectionMatrixInverse.copy(m.projectionMatrixInverse),s.updateMatrixWorld(),o.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse);let E=i.getRenderTarget(),S=i.getClearAlpha();i.getClearColor(h),i.setRenderTarget(r),i.setClearColor(0,0),i.render(t,s),i.setRenderTarget(E),i.setClearColor(h,S),c.mirrorGain.value=y?.61:.27}}}function Pd(i,t){Object.assign(i.uniforms,t.userData.mirror),i.vertexShader=`uniform mat4 mirrorProjection;varying vec4 mirrorCoord;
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
    #include <opaque_fragment>`)}function hr(i,t){Object.assign(i.uniforms,t.userData.atmosphere),i.fragmentShader=`
 uniform vec3 skyTint, haze;
 uniform float wet, veil, amber, daylight;
 vec3 skyGrade(vec3 c){
   float l=dot(c,vec3(.22,.7,.08));
   c=mix(c,vec3(l),wet*.73)*skyTint;
   c+=vec3(.85,.21,.025)*amber*sqrt(l);
   c+=daylight*vec3(.15,.33,.51)*smoothstep(.012,.37,l+.05);
   return mix(c,haze,veil);
 }
 `+i.fragmentShader}function Ld(i,t,e,n,s){let r=e.material.map,o=i.children.find(g=>g.isHemisphereLight),a={color:t.color.clone(),fog:i.fog.color.clone(),density:i.fog.density},l=r.userData.atmosphere={skyTint:{value:new Ut},haze:{value:new Ut},wet:{value:0},veil:{value:0},amber:{value:0},daylight:{value:0},skyTime:{value:0}};e.material.onBeforeCompile=g=>{hr(g,r),g.fragmentShader=`
      uniform float skyTime;
      float skyHash(vec2 k){return fract(sin(dot(k,vec2(48.91,9.131)))*7431.71);}
      float skyMist(vec2 st){
        vec2 h=floor(st),t=fract(st);t=t*t*(3.-2.*t);
        return mix(mix(skyHash(h),skyHash(h+vec2(1,0)),t.x),
          mix(skyHash(h+vec2(0,1)),skyHash(h+vec2(1)),t.x),t.y);
      }
    `+g.fragmentShader,g.fragmentShader=g.fragmentShader.replace("#include <opaque_fragment>",`
        vec2 cloudUV=vec2(cos(vMapUv.x*6.283),sin(vMapUv.x*6.283))*2.1/max(.085,vMapUv.y-.49);
        cloudUV+=vec2(.073,.017)*skyTime;
        float vapor=skyMist(cloudUV)*.57+skyMist(cloudUV*2.4)*.29+skyMist(cloudUV*5.1)*.14;
        float band=smoothstep(.572,.68,vMapUv.y)*smoothstep(.14,.54,outgoingLight.b+.28*amber);
        outgoingLight=skyGrade(mix(outgoingLight,vec3(.94,.94,.95),band*.43*smoothstep(.46,.82,vapor)));
        #include <opaque_fragment>`)};let c;function h(){return[t.color,o.color,o.groundColor,i.fog.color,l.skyTint.value,l.haze.value].map(g=>g.clone()).concat([t.intensity,o.intensity,i.environmentIntensity,i.fog.density,s.roughness,l.wet.value,l.amber.value,l.daylight.value,l.veil.value])}let u=(g,p,f)=>g.map((M,y)=>y<6?M.clone().lerp(p[y],f):M+(p[y]-M)*f);function m(g){[t.color,o.color,o.groundColor,i.fog.color,l.skyTint.value,l.haze.value].forEach((p,f)=>p.copy(g[f])),[t.intensity,o.intensity,i.environmentIntensity,i.fog.density,s.roughness,l.wet.value,l.amber.value,l.daylight.value,l.veil.value]=g.slice(6)}let d,x;return function g({time:p,weather:f,front:M},y=0){if(M){let{event:D,mix:L,sun:U}=M;d!==D&&(d=D,x=[D.time,D.finish].flatMap(Y=>[D.weather,D.front].map(it=>{let ht=g({time:Y,weather:it},y);return[h(),ht]}))),c=null,l.skyTime.value=y;let G=Y=>u(x[Y][0],x[Y+1][0],L);m(u(G(0),G(2),U));let F=Y=>x[Y][1]*(1-L)+x[Y+1][1]*L;return F(0)*(1-U)+F(2)*U}l.skyTime.value=y;let _=n===3,v=p==="Night"||p==="Circuit"&&_,b=f==="Rain",w=f==="Dust",E=f==="Mist",S=p==="Sunset",T=v?1:b?.68:S||E?.39:0,I=p+f;if(I===c)return T;c=I,l.wet.value=+b,l.amber.value=S?_?.94:.54:0,l.daylight.value=_&&!v?1:0,l.veil.value=E?.91:w?.48:b?.39:0;let C=l.skyTint.value;C.set(v?_?16777215:4347788:S?16159352:16777215),b&&C.multiplyScalar(.64),_&&!v&&C.multiplyScalar(2.15),t.color.copy(a.color),p!=="Circuit"&&t.color.set(v?10337535:S?16755561:16774367),(b||E)&&t.color.lerp(new Ut(13822463),.72),t.intensity=(v?1.22:S?3.09:3.44)*(b?.49:E?.61:1),o.color.set(v?9018108:S?16762010:15070463),o.groundColor.set(v?5584995:13350560),o.intensity=v?_?1.22:.82:b?1.84:1.22,i.environmentIntensity=v?_?1.04:.51:b?1.05:1.59;let N=i.fog;return N.color.copy(a.fog),p!=="Circuit"&&N.color.set(v?1648975:S?16358518:12048098),(w||E||b)&&N.color.set(w?13998436:E?14016491:8821933).multiplyScalar(v?.115:1),l.haze.value.copy(N.color),N.density=E?.019:w?.0105:b?.008:a.density,s.roughness=b?.22:_?.27:.83,T}}function Dd(i,t){let e=new fo,n=new Me(1,1);e.index=n.index,e.setAttribute("position",n.attributes.position);let s=new Float32Array(i*4);for(let a=0;a<s.length;a++)s[a]=Math.random();e.setAttribute("seed",new zi(s,4));let r=new tn({transparent:!0,depthWrite:!1,side:ce,forceSinglePass:!0,uniforms:{seconds:{value:0},speed:{value:0},tint:{value:new Ut},opacity:{value:0}},vertexShader:`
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
    }`}),o=new Ge(e,r);return o.frustumCulled=!1,o.renderOrder=t?80:60,o}function Ud(i,t){let e=Dd(4100,!0),n=Array.from({length:4},()=>Dd(108,!1));i.add(e,...n);let s=new Float32Array(144),r=new ae,o=new Oe(s,3);r.setAttribute("position",o);let a=new Jr(r,new js({color:16765817,transparent:!0,depthWrite:!1,blending:Mi}));return a.frustumCulled=!1,i.add(a),(l,c,h,u,m,d,x)=>{let g=h.weather==="Rain",p=h.weather==="Dust",f=x.gear.shock;if(a.visible=!u&&h.motion&&f>.025&&h.camera!=="Cockpit",a.visible){let v=x.gear.zone,b=c[l.indexOf(x)].root;a.position.copy(b.position),a.quaternion.copy(b.quaternion),a.material.opacity=Math.min(1,f*2.8);for(let w=0;w<24;w++){let E=w*2.4,S=(m*4+w*.618)%1;for(let T=0;T<2;T++){let I=S+.07*T,C=v<2?.76*Math.sin(E):v===3?1.09:-1.09;o.setXYZ(2*w+T,C+I*.85*Math.cos(E),Math.max(.1,.34+I*(1.2+Math.sin(E))-1.6*I*I),(v===0?-2.1:v===1?2.1:0)+I*(2.72+.88*Math.sin(E)))}}o.needsUpdate=!0}let M={Economy:.32,Balanced:.68,High:1,Auto:.78}[h.quality],y=(v,b,w,E,S)=>{v.geometry.instanceCount=Math.round(b*M);let T=v.material.uniforms;T.seconds.value=m,T.speed.value=w,T.tint.value.set(E),T.opacity.value=S},_=h.front?.rain??Number(g);e.visible=_>.015,e.visible&&y(e,4100*_,x.v/65,14808319,(d?.49:.68)*Math.sqrt(_)),n.forEach((v,b)=>{let w=l[b],E=w&&!g&&!p&&(w.gear.sliding||w.slip>.41||w.tyres.rotor>460&&w.brake),S=w?.gear.shock||0;v.visible=!!w&&!u&&c[b].root.visible&&w.v>4&&(S>.18||E||g||p||Math.abs(w.x)>5.21||t===2&&w.brake),v.visible&&(v.position.copy(c[b].root.position),v.quaternion.copy(c[b].root.quaternion),y(v,108,w.v/65,S>.18?16757850:E?13159377:g?14478079:t===2||p?14129504:13218188,(E?Math.min(.49,.09+w.slip*.29+Math.abs(w.gear.yaw)):Math.min(.27,w.v*.005))*(d?.69:1)))})}}function Nd(i){let t=document.createElement("canvas");t.width=960,t.height=300;let e=t.getContext("2d"),n=new Xe(t);n.colorSpace=Ae,n.minFilter=un,n.generateMipmaps=!1;let s=Wt(i,new Me(.78,.244),new se({map:n,fog:!1}),0,-.517,-.853),r=["#ff6847","#62ccff","#f6c643","#f8af7c","#ffb849","#4fffff","#ff7840","#b0fa7a","#5af8e1","#ff86ad","#ffdb47","#cbb8ff"];function o(c,h,u,m,d="#f5f9ff"){e.font="bold "+m+"px Arial",e.fillStyle=d,e.fillText(u,c,h)}function a(c,h,u,m,d){e.save(),e.translate(c,150);let x=f=>(.76+1.48*f)*Math.PI;function g(f,M,y,_=0,v=1){e.strokeStyle=y,e.lineWidth=M,e.beginPath(),e.arc(0,0,f,x(_),x(v)),e.stroke()}g(127,4,"#5a6974"),g(118,9,"#273746"),g(118,9,d,0,Math.min(1,h)),g(125,7,"#ff4930",.84,1);let p=u===10?50:40;for(let f=0;f<=p;f++){let M=x(f/p),y=Math.cos(M),_=Math.sin(M);e.lineWidth=f%5?2:5,e.strokeStyle=f>p*.84?"#ff6657":"#dcf5ff",e.beginPath(),e.moveTo(110*y,110*_),e.lineTo((f%5?103:95)*y,(f%5?103:95)*_),e.stroke(),f%5||o(77*y,77*_+8,Math.round(u*f/p*10)/10,21)}o(0,95,m,21,"#93adbe"),e.rotate(x(Math.min(1,h))),e.fillStyle="#ff4b27",e.beginPath(),e.moveTo(-19,-6),e.lineTo(111,0),e.lineTo(-19,6),e.fill(),e.fillStyle="#9aaab3",e.beginPath(),e.arc(0,0,12,0,7),e.fill(),e.restore()}let l;return(c,h,u,m,d)=>{s.scale.setScalar(h);let x=Math.round(c.v*3.6),g=r[c.car],p=[x,Math.floor(c.tyres.temperature),Math.floor(c.tyres.rotor),Math.round(c.gear.damage*100),c.car,m,Math.round(u/50),c.brake,c.gear.sliding,c.boost>0].join("-");if(p===l)return;l=p;let f=e.createLinearGradient(0,0,0,300);f.addColorStop(0,"#233344"),f.addColorStop(.55,"#08121e"),f.addColorStop(1,"#03060b"),e.fillStyle=f,e.fillRect(0,0,960,300),e.textAlign="center";let M=[2,5,8,11].includes(c.car),y=[1,4,7,10].includes(c.car);if(M){for(let[_,v,b,w]of[[153,u,d,"ENGINE RPM"],[807,Math.floor(c.tyres.temperature)+"\xB0",c.tyres.temperature/125,"TYRE TEMP"]]){o(_,79,w,30,g),o(_,166,v,64);for(let E=0;E<16;E++)e.fillStyle=E<b*16?E>13?"#ff6040":g:"#223f52",e.fillRect(_-111+E*14,200,10,32)}o(801,271,"BRAKES "+Math.round(c.tyres.rotor)+"\xB0",23),o(153,271,"BODY "+Math.round(100-100*c.gear.damage)+"%",23)}else a(158,u/1e4,10,"RPM \xD7 1000",g),y?(o(802,65,"TYRES",27,g),o(802,132,Math.floor(c.tyres.temperature)+"\xB0C",53),o(802,191,"BRAKES",27,g),o(802,252,Math.floor(c.tyres.rotor)+"\xB0C",53)):a(802,x/240,240,"KM/H",g);o(480,48,Je[c.car].name.toUpperCase(),30,g);for(let _=0;_<24;_++)e.fillStyle=_>d*24?"#2e4053":_>19?"#ff4932":_>15?"#ffc400":g,e.fillRect(312+_*14,63,11,12);o(438,191,x,127),o(591,183,m,86,g),o(435,229,"KM/H",26),o(589,224,"GEAR",23),o(480,275,c.gear.sliding?"DRIFT":c.brake?"BRAKE":c.boost?"BOOST":u+" RPM",26,c.brake?"#ff7c44":g),n.needsUpdate=!0}}function Fd(i){let t=new Ve(27,4,.16,360),e=new gn(352,88),n=new ne;i.add(n),n.position.set(.16,.77,-.977);let s=new se({color:658451,fog:!1});tt(n,s,0,.15,-.021,.06,.21,.065),tt(n,s,0,0,0,.68,.195,.051,.022);let r=new Me(.626,.156),o=r.attributes.uv;for(let l=0;l<o.count;l++)o.setX(l,1-o.getX(l));let a=new se({map:e.texture,fog:!1});return Wt(n,r,a,0,0,.029),{render(l,c,h,u,m){if(n.visible=m,!m)return;t.position.copy(u(h.d-1.6,h.x,1.48)),t.lookAt(u(h.d-15,h.x*.94,1.03));let d=l.getRenderTarget();i.visible=!1,l.setRenderTarget(e),l.render(c,t),l.setRenderTarget(d),i.visible=!0},dispose(){e.dispose()}}}function Bd(i){let t=new ne,e=new ne,n=new ne;i.add(t),t.add(e,n);let s=_=>new se({color:_,fog:!1}),r=new je({color:1581872,roughness:.67,fog:!1}),o=s(3423824),a=new je({color:9740461,metalness:.73,roughness:.28,fog:!1}),l=s(16767298),c=s(263954),h=s(16777215),u=[-1,1].map(_=>{let v=new ne;return t.add(v),tt(v,r,0,0,0,.133,2.6,.12,.035),tt(v,o,-_*.069,0,0,.012,2.6,.04),v.rotation.z=_*.25,v}),m=tt(t,r,0,.97,-1,8,.16,.08,.035);tt(n,r,0,-.88,-1.03,9,.56,.26,.097),tt(n,o,0,-.647,-.924,9,.029,.03),tt(n,h,0,-.712,-.9,9,.018,.04),tt(n,c,0,-.614,-.992,.93,.32,.19,.09),tt(n,o,0,-.609,-.924,.806,.266,.097,.044);for(let _ of[-1,1]){tt(n,c,.83*_,-.74,-.898,.49,.135,.06,.029);for(let v=0;v<4;v++)tt(n,o,.83*_,-.697-.026*v,-.864,.446,.012,.011);tt(n,a,.856*_,-.735,-.858,.046,.055,.012)}for(let _ of[-1,1]){for(let v=0;v<31;v++)tt(n,a,_*(.49+v*.026),-.677,-.888,.016,.003,.004);tt(n,a,_*.321,-.77,-.825,.103,.237,.032,.015).rotation.z=_*.29,tt(n,c,_*.321,-.748,-.8,.046,.008,.003),_>0&&tt(n,c,_*.321,-.748,-.8,.008,.046,.003)}tt(n,c,0,-.539,-.921,.871,.322,.105,.046),tt(n,a,0,-.541,-.872,.809,.273,.015,.007);let d=new je({color:1645603,roughness:.74});for(let _ of[-1,1]){for(let v=0;v<22;v++)tt(n,l,_*(.49+.031*v),-.675,-.915,.018,.0024,.003);for(let v=0;v<5;v++){let b=_*(.56+v*.051);tt(n,d,b,-.838,-.841,.043,.044,.018,.005),tt(n,v===0?l:a,b,-.835,-.83,.019,.004,.003)}tt(n,a,_*.337,-.683,-.784,.063,.167,.027,.012).rotation.z=-_*.21,tt(n,h,_*.337,-.676,-.768,.031,.006,.006),_>0&&tt(n,h,.337,-.676,-.768,.006,.031,.006)}let x=[];for(let _ of[-1,1]){let v=new ne;t.add(v),x.push(v),v.position.set(_*.652,-.715,-.829),Wt(v,new In(.076,.076,.018,32),c).rotation.x=Math.PI/2,Wt(v,new Ue(.078,.007,6,32),a,0,0,.011);for(let b=0;b<11;b++){let w=6.283*b/11;tt(v,o,.041*Math.cos(w),.041*Math.sin(w),.012,.068,.008,.01).rotation.z=w+.43}Wt(v,new Ue(.016,.005,5,20),l,0,0,.02),nn(v)}nn(n);let g=(_,v,b,w)=>Wt(e,new Ue(v,b,12,72),_,0,0,w);g(c,.344,.051,0),g(o,.343,.041,.012),g(r,.342,.039,.018),g(a,.307,.004,.026),tt(e,l,0,.341,.017,.026,.088,.092,.009);for(let _ of[-1,1]){tt(e,o,_*.18,.019,0,.306,.109,.044,.018).rotation.z=_*.11,tt(e,a,_*.186,.057,.024,.29,.013,.01).rotation.z=_*.11;for(let v=0;v<3;v++)tt(e,v?c:h,_*(.151+v*.044),.011,.028,.031,.034,.012,.005)}tt(e,c,0,0,.029,.27,.19,.053,.042),tt(e,r,0,0,.063,.237,.155,.032,.036);for(let _ of[-1,1])tt(e,l,_*.023,0,.081,.022,.078,.007).rotation.z=-.38;for(let _=0;_<80;_++){let v=Math.PI*_/40;tt(e,l,.312*Math.cos(v),.312*Math.sin(v),.047,.011,.002,.003).rotation.z=v+1.57}nn(e);let p=Nd(t),f=Fd(t),M=new ne;return t.add(M),tt(M,c,.294,0,0,.59,.018,.016),tt(M,c,.767,.024,0,.63,.027,.017,.004).rotation.z=.116,tt(M,o,.764,.029,.011,.56,.006,.008).rotation.z=.116,nn(M),Object.assign((_,v,b,w)=>{if(t.visible=v,!v)return;let E=Math.tan(i.fov*Math.PI/360),S=i.aspect;t.scale.set(E,E,1);let T=Math.min(1,S*1.67),I=[1,4,7,10].includes(_.car),C=[0,3,6,9].includes(_.car);x.forEach(U=>U.visible=C||I),d.color.set(I?2831928:C?4797480:790811),e.scale.setScalar(T*(I?1.045:1)),e.position.set(0,-.559-.381*T,-.738),e.scale.y*=[2,5,8,11].includes(_.car)?.85:1,e.rotation.x=-.17,M.visible=b.weather==="Rain"&&b.motion&&_.car!==3,M.position.set(-Math.min(.39,S*.52),-.614,-1.01),M.rotation.z=.061+.88*(1-Math.cos(w*5.3)),M.scale.setScalar(Math.min(1,S*1.37)),l.color.set([15189146,7585791,16173927,16755312,16742473,5832687,13471350,13690286,9893628,16746157,16766276,13217791][_.car]),r.color.set(_.car===3?[7487527,2497819,9131833][_.kit?.[6]||0]:[3352609,1648963,1710882,7487527,3288363,1316897,4466475,2108456,1385523,4794170,3026999,2367036][_.car]),e.rotation.z=-_.turn*1.17+_.gear.yaw*1.52,h.color.set(ci[_.color]),m.visible=_.car!==3,u.forEach((U,G)=>{U.visible=S>1&&_.car!==3,U.position.set((G?1:-1)*(S-.019),0,-1)});let{rpm:N,gear:D,rev:L}=gl(_);p(_,Math.min(1,S*1.98),N,D,L)},{mirror:f})}function Od(i,t,e,n,s,r,o){let a=i.aspect,l=t.car===4,c=e.camera==="Cinematic",h=t.v/65;if(["Bonnet","Cockpit"].includes(e.camera)){let g=e.camera==="Cockpit",p=[1.15,1.34,1.06,1.12,1.69,1.03,1.18,1.43,1.04,1.17,1.54,1.03][t.car],f=t.x-(g?.27:0);i.fov=$e(64/a,62,83)+h*4,i.position.copy(n(t.d+(g?.22:t.car===1?.91:1.11),f,p+(g?.04:.08))),i.lookAt(n(t.d+10,f*.89+t.dx*.065+t.gear.yaw*5.2,p-.93)),r.valid=!1;return}let u=$e((1.2-a)*2.6,0,2.2)+(l?.65:0);if(i.fov=$e(Math.max(c?41:45,63/a)+h*(c?9:6.5),41,84),!c){i.position.copy(n(t.d-7.15-u,t.x*.94,2.38+u*.38)),i.lookAt(n(t.d+8,t.x*.8,.34)),r.valid=!1;return}let m=r.valid?1-Math.exp(-o*6.5):1,d=e.motion?Math.sin(t.d*.009+.54):.66,x=$e(t.x*.85+d*Math.min(2.48,a*1.64)-t.dx*.084,-5.45,5.45);r.x+=(x-r.x)*m,r.roll+=((e.motion?$e(s(t.d+3)*h*2.3-t.turn*.029,-.072,.072):0)-r.roll)*m,r.valid=!0,i.position.copy(n(t.d-6.68-u,r.x,(l?2.08:1.49)+u*.49+Math.abs(d)*.52)),i.lookAt(n(t.d+1.7,t.x+(t.x-r.x)*.27,.77+(l?.28:0))),i.rotateZ(r.roll)}function kd(i){let t=new is,e=new rs(-1,1,1,-1,0,1),n={frame:{value:null},force:{value:0}},s=Wt(t,new Me(2,2),new tn({depthTest:!1,depthWrite:!1,uniforms:n,vertexShader:"varying vec2 p;void main(){p=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
    varying vec2 p;uniform sampler2D frame;uniform float force;
    void main(){
     vec2 v=p-vec2(.5,.53);
     vec2 stepUV=v*force*smoothstep(.27,.63,length(v));
     vec3 c=texture2D(frame,p).rgb*2.;
     for(int i=1;i<=4;i++) c+=texture2D(frame,p-stepUV*float(i)).rgb;
     gl_FragColor=vec4(c/6.,1.);
    }`})),r=new It;return{draw(o,a,l,c,h,u){if(!u.motion||u.quality==="Economy"||h.v<=31)return;let m=i.getPixelRatio(),d=Math.floor(l*m),x=Math.floor(c*m),g=n.frame.value;(!g||g.image.width!==d||g.image.height!==x)&&(g?.dispose(),g=n.frame.value=new Kr(d,x),g.minFilter=g.magFilter=un),n.force.value=(h.v-31)*52e-5,i.copyFramebufferToTexture(g,r.set(Math.floor(o*m),Math.floor(a*m))),i.render(t,e)},dispose(){n.frame.value?.dispose(),s.geometry.dispose(),s.material.dispose()}}}function zd(i,t,e,n){let s=document.createElement("canvas");s.width=256,s.height=4096;let r=s.getContext("2d");r.fillStyle="white",r.fillRect(0,0,s.width,s.height);let o=2301+i,a=()=>(o=Math.imul(1664525,o)+1013904223>>>0)/4294967296;r.fillStyle="#161616";for(let[c,h,u,m]of t){let d=e(c),x=e(c,1).sub(d),g=e(c+1).sub(d).normalize(),p=n.clone().multiplyScalar(-u/n.y),f=h+p.dot(x),M=c+p.dot(g);if(!(Math.abs(f)>7+m))for(let y=0;y<32;y++){let _=a()*6.283,v=m*Math.sqrt(a()),b=f+Math.cos(_)*v,w=M+Math.sin(_)*v;if(!(Math.abs(b)>8))for(let E=0;E<65;E++){let S=b+(a()+a()-1)*1.65,I=1-(w+(a()+a()-1)*1.75+zt)%zt/zt;r.globalAlpha=.18+a()*.42,r.beginPath(),r.ellipse((S/14+.5)*s.width,I*s.height,1+a()*3,.18+a()*.5,0,0,2*Math.PI),r.fill()}}}let l=new Xe(s);return l.wrapT=ki,l}function Vd(i,t,e,n,s,r){e.forEach((o,a)=>{let l=i[a];if(!l||!t[a].root.visible||r){o.set(100,0,0,0);return}let c=s(l.d),h=s(l.d,1).sub(c),u=s(l.d+1).sub(c).normalize(),m=[1.14,1.28,1.01,1.05,1.56,.94,1.17,1.42,.98,1.16,1.5,1.01][l.car]+(l.suspension?.heave??0);o.set(l.x,l.d,-n.dot(h)*m/n.y,-n.dot(u)*m/n.y)})}function Gd(i,t,e){i.uniforms.footprints={value:t.userData.shadows},i.uniforms.canopy={value:t.userData.canopy},i.uniforms.breeze=t.userData.clock,i.fragmentShader=`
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
        vec2 p=vec2(x-car.x,mod(d-car.y+12.,${zt.toFixed(1)})-12.);
        float base=softBody(p-car.zw*.31,vec2(1.02,2.23),.13);
        float cabin=softBody(p-car.zw*.84,vec2(.91,1.36),.24);
        float contact=softBody(p,vec2(1.09,2.28),.25);
        float contactPatch=softBody(abs(p)-vec2(.95,1.38),vec2(.23,.39),.14);
        float soft=softBody(p-car.zw*.65,vec2(1.04,1.97),.64);
        shade=min(shade,1.-max(max(.8*contact,.92*contactPatch),wash*max(.36*soft,${e===3?".34":".70"}*max(base,cabin))));
      }
      float leaf=texture2D(canopy,vec2((x+.056*sin(breeze*1.2+d))/14.+.5,(d+.09*cos(breeze+x)) / ${zt.toFixed(1)})).r;
      vec3 foliage=mix(vec3(.27,.33,.42),vec3(1.),leaf);
      outgoingLight*=mix(vec3(1.),foliage,wash*${e===3?".23":".92"})*shade;
      #include <opaque_fragment>`)}function Hc(i,t,e=!1){let n=new je({color:i,side:ce,metalness:e?.73:.04,roughness:e?.33:.69});return n.onBeforeCompile=s=>{s.uniforms.grit={value:t},s.vertexShader=`varying vec3 worldPos;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
worldPos=(modelMatrix*vec4(position,1.)).xyz;`),s.fragmentShader=`uniform sampler2D grit;varying vec3 worldPos;
`+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 p=worldPos.xz+worldPos.y*vec2(.68,1.);
      float dust=texture2D(grit,p*.38).g;
      float wear=texture2D(grit,p*.089).g;
      diffuseColor.rgb*=clamp(.52+2.9*dust+1.6*wear,.55,1.19);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.096,.085,.068),smoothstep(.13,.26,dust)*.67);
    `)},n}function ps(i,t,e,n,s){var l;nn(e);let r=e.children.map(({geometry:c,material:h})=>{let u=new an(c,h,n);return u.name=t,u.instanceMatrix.setUsage(Mo),u.frustumCulled=!1,i.add(u),u}),o=new Re,a=c=>{for(let h=0;h<n;h++){s(o,c,h),o.updateMatrix();for(let u of r)u.setMatrixAt(h,o.matrix)}for(let h of r)h.instanceMatrix.needsUpdate=!0};((l=i.userData).machines??(l.machines=[])).push(a),a(0)}function Wc(i,t,e){let n=new ne,s=e(12239558),r=e(13056793),o=e(1584965);te(n,e(2568512),Mt(0,0,0),Mt(0,-1.78,0),.083),tt(n,s,0,-.07,0,1.38,.27,.26),tt(n,r,0,-3.48,0,3.08,.76,2.36,.16),tt(n,o,0,-2.52,0,3.04,1.31,2.28,.12),tt(n,s,0,-1.81,0,3.22,.21,2.49,.086);for(let a of[-1,1])tt(n,s,a*.713,-2.57,0,.084,1.38,2.32),tt(n,r,a*1.45,-2.57,0,.088,1.38,2.31),tt(n,s,0,-3.22,a*1.18,2.99,.06,.048);ps(i,"Cable car",n,t.length,(a,l,c)=>{let{at:h,heading:u}=t[c],m=l*.111+Math.floor(c/2)*.91+c%2*Math.PI,d=.5+.465*Math.cos(m);a.position.copy(h(d)),a.rotation.set(.022*Math.sin(m*3),u,.013*Math.sin(m*2),"YXZ")})}function Hd(i,t,e,n,s){let r=new ne;for(let o=0;o<3;o++){let a=o*Math.PI*2/3,l=(h,u)=>[h*Math.cos(a)-u*Math.sin(a),h*Math.sin(a)+u*Math.cos(a),u*.45],c=[[0,.62],[5,1.31],[17,.73],[24,.38],[27,.08]].map(([h,u])=>[l(h,-u),l(h,u)]);kt(r,e,c.slice(0,-1)),kt(r,n,c.slice(-2))}Wt(r,new Gn(1.41,12,8),s),ps(i,"Rotor",r,t.length,(o,a,l)=>{o.position.copy(t[l]),o.rotation.z=l*2.431-a*(1.04+.055*Math.sin(l*4))})}function Wd(i,t,e,n,s,r,o,a){let l=new ne,c=new ne,h=d=>d*Math.PI/16,u=(d,x)=>Mt(28*Math.cos(h(d)),28*Math.sin(h(d)),x);for(let d of[-1,1])for(let x=0;x<32;x++)te(l,d>0?s:n,u(x,2*d),u(x+1,2*d),.25),te(l,r,Mt(),u(x,d*2),.067),te(l,e,u(x,d*2),u(x+1,-d*2),.105);Wt(l,new Gn(2.8,16,8),a),tt(c,o,0,-.65,0,2.64,2.89,3.6,.34),tt(c,n,0,-.36,0,2.68,1.18,3.67,.113),tt(c,s,0,-1.71,0,2.64,.17,3.63);for(let d of[-.62,.62])tt(c,o,d,-.36,0,.091,1.32,3.69);let m=d=>d*Math.PI/73;ps(i,"Wheel rim",l,t.length,(d,x,g)=>{d.position.copy(t[g]),d.rotation.z=m(x)}),ps(i,"Observation pod",c,t.length*32,(d,x,g)=>{let p=h(g%32)+m(x);d.position.set(28*Math.cos(p),28*Math.sin(p),0).add(t[Math.floor(g/32)])})}function Xd(i,t,e,n,s,r,o,a){let l=n(16249564),c=n(1663643),h=n(3159881);if(t==="chalk"){for(let d of[72,824,1508]){let x=d===72?8:5;for(let g=0;g<=x;g++){let p=d+g*21;for(let f of[-1,1]){s(p,f*9.3,-1,1.65,18,2.2,l);for(let M of[1.2,4.85,5.36])s(p,f*9.3,M,1.93,.24,2.6,c)}for(let f=0;f<18;f++){let M=(y,_)=>e(p,9.26*Math.cos(y*Math.PI/18),5.37+_*Math.sin(y*Math.PI/18));r(l,M(f,7.46),M(f+1,7.46),.81),r(c,M(f,6.68),M(f+1,6.68),.123)}if(g<x)for(let f of[-1,1])r(l,e(p,f*9.3,7.31),e(p+21,f*9.3,7.31),.52),r(c,e(p,f*9.3,7.89),e(p+21,f*9.3,7.89),.084)}}let u=new ne;tt(u,l,0,.32,0,3.25,1.6,11,.71),tt(u,c,0,.76,0,3.34,.25,10.4,.1),te(u,h,Mt(),Mt(0,16,0),.081);for(let d of[-1,1]){let x=[];for(let g=0;g<=10;g++){let p=g/10;x.push([[0,2+13*p,d*.36],[.86*Math.sin(Math.PI*p),2+12.94*p,d*(.36+5.32*(1-p))]])}kt(u,d===1?l:c,x)}let m=[113,162,219,251,842,903,1516,1577].map((d,x)=>{let g=e(d,23+10*(x%3));return g.y=-4.67,g});ps(i,"Regatta",u,m.length,(d,x,g)=>{d.position.copy(m[g]),d.position.y+=Math.sin(g+1.5*x)*.18,d.rotation.set(.02*Math.sin(x+g),g*1.59+x*.013,.068*Math.sin(1.6*x+g))})}if(t==="ember"){let u=n(9191970),m=n(12282168),d=a(16764024);for(let x of[91,678,1368]){for(let g=0;g<=12;g++){let p=x+g*9;s(p,0,7.04,19,.39,.54,u);for(let f of[-1,1])s(p,9*f,2,.66,11,.64,u),r(m,e(p,9*f,4.03),e(p,4.46*f,7.1),.23),r(m,e(p,9*f,7.25),e(p,0,10.72),.37),g<12&&(r(u,e(p,f*9,1.1),e(p+9,f*9,6.89),.214),r(u,e(p,f*9,6.89),e(p+9,f*9,1.1),.21),s(p+4.5,f*9,1.08,.4,.68,9.15,m)),g%2===0&&s(p,4.85*f,6.68,1.21,.153,.49,d)}for(let g of[-1,1])o(h,x,x+108,0,10.76,g*10,7.1)}}if(t==="redgum"){let u=new ne,m=n(12668199),d=[];for(let x=0;x<24;x++){let g=[];for(let M=0;M<=10;M++){let y=1.11*M,_=v=>[y*Math.cos(v*Math.PI/12),y*y*.029,y*Math.sin(v*Math.PI/12)];g.push([_(x),_(x+1)])}kt(u,l,g);let p=x*Math.PI/12,f=Mt(11*Math.cos(p),3.54,11*Math.sin(p));te(u,h,Mt(0,-1.17,0),f,.088),x%8===0&&te(u,h,f,Mt(0,8.53,0),.093)}tt(u,m,0,8.62,0,1.32,1.72,1.32);for(let[x,g]of[146,224,352,894,972,1378,1832,1921].entries()){let p=x%2?32:25,f=e(g,p,12.8);d.push(f),r(l,e(g,p,-10),f,2.26,1.14),s(g,p,9.82,5.3,1.73,5.3,m)}ps(i,"Dish",u,d.length,(x,g,p)=>{x.position.copy(d[p]),x.rotation.set(.66+Math.sin(p+g*.14)*.21,p*1.61+.35*Math.sin(.2*g),0,"YXZ")})}if(t==="dock"){let u=n(13659172),m=a(16756274),d=a(1894141),x=[n(3303812),n(11093049),n(2256231),n(14916150),n(10399408)];for(let g of[68,875,1736])for(let p=0;p<4;p++){let f=g+46*p;for(let M of[-1,1]){let y=(_,v)=>e(f,_*M,v);r(u,y(10,-10),y(11,22),.96),r(u,y(11,27),y(32,16),.26),r(u,y(11,27),y(1,16),.21),s(f,M*10.6,26.98,1.53,2.04,1.95,m),s(f,M*10.6,20.39,1.46,12.85,1.61,u);for(let _=0;_<6;_++)r(u,y(_*5,13.6+_%2*2.4),y((_+1)*5,16-_%2*2.4),.26);s(f,M*10.12,6.57,.19,11.76,.22,d)}for(let M of[13.5,16.02])s(f,0,M,66,.73,1.98,u);s(f,0,13.03,20,.18,1.28,m);for(let M=0;M<3;M++){let y=f+M*14;for(let _=0;_<2+(M+p)%3;_++){s(y,13,1.41+_*2.73,3.25,2.62,13.73,x[(p+M*2+_)%5]);for(let v=0;v<8;v++)s(y-5.87+v*1.66,11.37,1.41+_*2.73,.074,2.54,.09,h)}s(y,13,-2.45,4,5.08,14.1,h)}}}}function qd(i,t,e,n){let s=n(16117472),r=n(4739169),o=n(1384493),a=n(12209449),l=n(359560),c=p=>new se({color:p,side:ce}),h=c(16774868),u=c(6155775),m=c(16733337),d=(p,f,M,y,_=y)=>te(i,p,f,M,y,8,_);function x(p,f,M,y,_,v,b){let w=e(p+1).sub(e(p-1)).normalize(),E=tt(i,b,...e(p,f,M).toArray(),y,_,v);return E.rotation.order="YXZ",E.rotation.y=Math.atan2(-w.x,-w.z),E.rotation.x=Math.asin(w.y),E}function g(p,f,M,y,_,v,b){let w=[];for(let E=f;E<=M;E+=2)w.push([e(E,y,_).toArray(),e(E,v,b).toArray()]);kt(i,p,w)}if(Xd(i,t,e,n,x,d,g,c),t==="span"){for(let p of[84,174,970,1060]){for(let f of[-1,1]){let M=(_,v)=>e(p,f*_,v),y=M(8.75,38);d(s,M(9,-9),y,1.33,.54),d(l,M(9.73,1),M(9.12,39),.54,.18),d(a,M(8.75,37.6),M(8.75,39.1),.6);for(let _ of[-1,1])for(let v=0;v<9;v++){let b=e(p+_*(12+3.88*v),f*8.24,.64);d(s,M(8.75,23+1.72*v),b,.076),d(l,b,b.clone().add(Mt(0,1,0)),.17)}}for(let f of[16,31])x(p,0,f,18,1.3,1.56,s),x(p,0,f,17,.69,1.63,l)}for(let p of[42,926])for(let f of[-1,1])g(l,p,p+180,8.1*f,.1,8.1*f,1),g(s,p,p+180,8*f,.94,8.2*f,.94);for(let[p,f]of[268,326,406,491,540,634,801,895,1142,1240,1390,1520].entries()){let M=e(f,32+p%3*9);M.y=-4.9;let y=(v,b,w)=>M.clone().add(Mt(v,b,w)),_=12+p%4*2;d(o,M,y(0,_,0),.09),kt(i,s,[[-5,-4,-1,4,7].map(v=>y(v,.03,0).toArray()),[-5,-4,-1,4,7].map(v=>y(v,1.25,Math.sin(v)*.17).toArray())]);for(let v of[-1,1]){let b=[];for(let w=0;w<=9;w++){let E=w/9;b.push([y(.16*v,1.9+E*(_-2.4),0).toArray(),y((.16+(1-E)*5.6)*v,2.6+E*(_-3.1),1.4*(1-E)).toArray()])}kt(i,v===1?s:[l,a,n(16759364)][p%3],b)}}}if(t==="cedar"){for(let[f,M]of[[112,190],[608,716],[1268,1364]]){for(let y of[-1,1])g(r,f,M,8.9*y,7.65,2*y,7.65),g(s,f,M,8.9*y,8.23,8.9*y,7.65),g(o,f,M,8.54*y,.65,8.54*y,1.14),g(h,f,M,6.44*y,7.56,6.69*y,7.56);for(let y=f;y<=M;y+=6){x(y,0,7.24,18,.8,1.02,r),x(y,0,6.84,16,.14,1.2,a);for(let _ of[-1,1])x(y,8.52*_,3.56,.87,7.64,1.04,s),x(y,8.52*_,1.26,1,2.56,1.13,r),d(r,e(y,8.52*_,4.33),e(y,5.22*_,7.29),.31),x(y,_*8.03,1.52,.13,.43,.94,h)}}let p=[];for(let f of[62,394,865,1452]){let M=e(f,-48,13),y=e(f,43,33);for(let _ of[M,y]){let v=_.clone();v.y=-7,d(r,v,_,1.4,.43),tt(i,r,..._.toArray(),4.5,.69,4.5)}for(let _ of[-1,1]){let v=b=>M.clone().lerp(y,b).add(Mt(0,-4*Math.sin(Math.PI*b),_*1.95));for(let b=0;b<12;b++)d(o,v(b/12),v((b+1)/12),.058);p.push({at:v,heading:Math.atan2(M.z-y.z,y.x-M.x)})}}Wc(i,p,n)}if(t==="sunstone"){let p=n(1592947),f=n(16757539);for(let y of[32,844,1462])for(let _=0;_<6;_++){let v=y+16*_;for(let b of[-1,1]){let E=e(v,b*18).clone();E.y=-7,d(r,E,e(v,b*18,11),.52),d(r,e(v,b*18,7.6),e(v,b*10,10.6),.25),x(v,b*14.4,10.74,11,.4,16.1,s).rotateZ(-b*.063),x(v,b*8.93,11.03,.19,.69,16.12,_%2?a:o),x(v,b*14,.52,10,2.02,16,r),x(v,b*8.95,1.24,.28,.86,16,o),x(v,b*8.81,1.68,.27,.094,16,h);for(let S=-6;S<=6;S+=3)x(v+S,b*8.71,.99,.13,1.27,.099,s);for(let S=-6;S<=6;S+=4)x(v+S,b*8.77,1.93,.066,.296,2.59,_%2?s:f).rotateX(.15);for(let S of[-1,1])d(s,e(v+S*7.21,b*8.61,2.43),e(v+S*7.21,b*8.61,4.01),.061);for(let S of[3.4,3.96])d(r,e(v-7.95,b*8.61,S),e(v+7.95,b*8.61,S),.041);for(let S=0;S<5;S++)x(v+S*3-6,b*9.2,10.66,.44,.12,1.94,h);x(v,b*8.9,2.36,.25,1.22,15.95,_%2?p:f);for(let S=0;S<7;S++)x(v,b*(10+S*1.31),3.16+S*.66,1.37,.64,15.94,(_+S)%4?p:f),x(v,b*(9.38+S*1.31),3.37+S*.66,.14,.15,16,s)}}let M=[];for(let y of[169,281,415,537,695,1020,1145,1316,1440,1694,1827]){let _=e(y,42,46+8*Math.sin(y)),v=_.clone();v.y=-7,d(s,v,_,1.71,.92);let b=_.clone().add(Mt(0,0,2.61));d(r,_,b,1.62,1.14),M.push(b)}Hd(i,M,s,a,r)}if(t==="prism"){for(let[f,M]of[[50,164],[508,618],[986,1100],[1678,1768]]){for(let y of[-1,1])g(o,f,M,y*9,1,y*9,7.6),g(r,f,M,y*9,7.6,y*5.3,10.8),g(y===1?m:u,f,M,y*8.57,1.14,y*8.57,1.32);for(let y=f;y<=M;y+=6){let _=(y-f)%24===0?m:u;for(let v of[-1,1]){let b=[[8.6,.02],[8.6,7.55],[5.1,10.62],[0,10.62]].map(([w,E])=>e(y,v*w,E));for(let w=1;w<b.length;w++){let E=b[w-1],S=b[w];d(o,E,S,.36),d(_,E.clone().add(Mt(0,-.15,.32)),S.clone().add(Mt(0,-.15,.32)),.157),d(_,E.clone().add(Mt(0,-.15,-.32)),S.clone().add(Mt(0,-.15,-.32)),.157)}}}}let p=[250,1218].map(f=>e(f,-51,28));for(let f of p)for(let M of[-1,1])for(let y of[-1,1])d(r,f.clone().add(Mt(12*y,-39,M*7)),f,1.62,.86);Wd(i,p,r,u,m,s,o,h);for(let f=18;f<2040;f+=24)x(f,-8.6,3.3,.19,6.68,.19,r),x(f,-8.6,4.79,.29,3.81,.28,f%48===18?m:u)}}var D_={chalk:[[52,277],[805,950],[1492,1634]],ember:[[80,209],[668,797],[1357,1488]],redgum:[],dock:[[48,259],[856,1061],[1718,1921]],span:[[33,229],[918,1116]],cedar:[[104,196],[600,722],[1260,1370]],sunstone:[[19,128],[828,944],[1448,1556]],prism:[[45,171],[501,625],[976,1110],[1668,1778]]};function Qn(i,t,e=0){return D_[i?.scene]?.some(([n,s])=>t>=n-e&&t<=s+e)}function Yd(i,t,e,n,s,r){let o=new Set;for(let c of r)c.traverse(h=>{h.material&&o.add(h.material)});let a={value:new xe},l={value:0};for(let c of i.children){if(!c.isMesh)continue;let h=c.material,u=h===t,m=h===e,d=h===n,x=o.has(h)?c.material=h.clone():h,g=x.onBeforeCompile,p=x.customProgramCacheKey();x.customProgramCacheKey=()=>p+"-panels-"+[u,m,d].join("-"),x.onBeforeCompile=function(f,M){g.call(this,f,M),f.uniforms.dents=a,f.uniforms.roadFilm=l,f.vertexShader=`varying vec3 panelXYZ; varying float bruise; uniform vec4 dents;
`+f.vertexShader.replace("#include <begin_vertex>",`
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
     `),f.fragmentShader=`varying vec3 panelXYZ; varying float bruise; uniform float roadFilm;
`+f.fragmentShader.replace("#include <opaque_fragment>",`
       vec3 pc=panelXYZ;
       float along=abs(pc.z)>1.6?pc.x:pc.z;
       float grit=fract(sin(dot(floor(vec2(along,pc.y)*vec2(138.,280.)),vec2(47.7,32.43)))*15218.);
       ${d?`
        vec2 weave = vec2(along+pc.y,along-pc.y)*156.;
        outgoingLight*=.76+.27*smoothstep(-.4,.5,sin(weave.x)*sin(weave.y));
       `:""}
       ${u||m?`
        float droplets=wet*smoothstep(.90,.99,grit)*smoothstep(.38,.84,pc.y);
        outgoingLight+=droplets*(.06+.22*angle);
        float film=roadFilm*(1.-smoothstep(.12,.74,pc.y+.11*grit));
        outgoingLight=mix(outgoingLight,vec3(.19,.116,.065)*(.65+grit),film*.48);
       `:""}
       ${u?`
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
     `)}}return(c,h)=>{a.value.fromArray(c.gear.panels),l.value=Math.min(1,Math.max(0,c.d)/(h==="Dust"?300:3100)),s.emissive.setRGB(.87,.075,.005).multiplyScalar(Math.max(0,c.tyres.rotor-185)/360)}}var Zd={9:{base:.149,track:.969,radius:.368,axles:[-1.4,1.39],flare:[1.105,1.128],body:[[-2.44,.803,.572,.524],[-2.21,.982,.674,.704],[-1.78,1.044,.748,.829],[-1.39,1.074,.774,.89],[-.83,.98,.82,.849],[-.05,.951,.835,.842],[.88,1.017,.87,.95],[1.38,1.088,.916,1.057],[1.92,1.044,.959,.965],[2.334,.949,.921,.836]],cabin:[[-.868,.793,.806,.842,.597],[-.521,.825,.809,1.06,.633],[-.158,.853,.822,1.298,.662],[.247,.864,.834,1.392,.683],[.774,.869,.86,1.35,.661],[1.282,.851,.888,1.167,.629],[1.817,.787,.93,.973,.49]],optics:{head:[.67,.494,-2.441,.79,.27],tail:[.67,.69,2.348,.8,.36],pipe:[.663,.279,2.438,.47,.33]}},10:{base:.275,track:.971,radius:.429,axles:[-1.35,1.29],flare:[1.119,1.125],body:[[-2.217,.883,.922,.866],[-1.996,1.039,1.004,.978],[-1.352,1.083,1.092,1.117],[-.918,1.015,1.104,1.093],[-.384,.988,1.102,1.081],[.518,1.004,1.13,1.107],[1.308,1.088,1.155,1.16],[1.931,1.064,1.164,1.1],[2.163,.944,1.168,1.08]],cabin:[[-1.011,.863,1.032,1.13,.737],[-.827,.873,1.05,1.386,.744],[-.557,.904,1.071,1.678,.79],[-.292,.911,1.086,1.749,.79],[.528,.917,1.103,1.774,.784],[1.238,.92,1.126,1.737,.791],[1.623,.91,1.118,1.644,.776],[2.07,.877,1.108,1.124,.76]],optics:{head:[.691,.726,-2.226,.64,.49],tail:[.75,.954,2.174,.63,.375],pipe:[.714,.381,2.26,.42,.39]}},11:{base:.098,track:1.016,radius:.36,axles:[-1.52,1.42],flare:[1.156,1.166],body:[[-2.53,.737,.287,.381],[-2.315,.999,.361,.57],[-1.935,1.093,.444,.763],[-1.537,1.116,.473,.873],[-1.048,1.064,.532,.793],[-.685,.983,.612,.63],[-.103,.866,.633,.59],[.594,.934,.707,.644],[1.221,1.095,.786,.931],[1.63,1.136,.801,.976],[2.104,1.083,.818,.855],[2.463,.998,.819,.772]],cabin:[[-1.39,.569,.476,.511,.31],[-1.11,.701,.519,.744,.402],[-.736,.747,.568,.989,.491],[-.273,.751,.594,1.144,.553],[.29,.718,.666,1.183,.532],[.748,.623,.699,1.074,.427],[1.476,.453,.76,.822,.268]],optics:{head:[.739,.331,-2.526,.73,.249],tail:[.724,.644,2.494,.89,.241],pipe:[.33,.345,2.537,.46,.29]}}};function $d({index:i,kit:t,b:e,line:n,tube:s,trace:r,front:o,rear:a,black:l,chrome:c,led:h,red:u,lip:m,enamel:d,glass:x,mat:g},p){let f=i===9,M=i===10,y=(_,v,b=.083)=>r(p,a,v,[[0,_],[.385,_+.013],[.64,_+.047],[.88,_+.025]],.014,b);if(f){y(.714,u);for(let[_,v,b]of[[.115,l,.045],[.097,u,.071],[.064,m,.09]]){let w=p*.696;s(v,[w,.64,a-.09],[w,.64,a+b-.048],_,32)}for(let _=0;_<7;_++)e(c,p*(.084+_*.048),.349,o-.048,.012,.201,.014);for(let _ of[.437,.515])r(p,o,h,[[.429,_],[.599,_+.035],[.817,_+.08]],.015,.07);for(let _=0;_<3;_++)e(m,p*1.012,.642,-.944+.083*_,.022,.147,.036,.006).rotation.x=.37;e(c,p*.98,.281,.069,.043,.027,1.802),p===1&&e(u,0,.989,1.853,.529,.017,.051,.006)}else if(M){let _=g(11250337,.47,.49);for(let v of[.548,.79]){let b=o+.14*v*v;for(let[w,E,S]of[[c,.112,.057],[l,.099,.068],[h,.084,.079]])s(w,[v*p,.714,b],[v*p,.714,b-S],E,20)}for(let v=0;v<4;v++)e(m,p*(.066+v*.092),.656,o-.027,.067,.27,.047,.017);for(let v of[o,a]){e(_,p*.377,.32,v+Math.sign(v)*.043,.727,.142,.117,.04);for(let b=0;b<3;b++)e(l,p*(.16+b*.17),.304,v+Math.sign(v)*.106,.092,.082,.02)}for(let v of[.585,.794]){e(l,p*v,.92,a+.009-v*v*.12,.21,.308,.106,.037);for(let b=0;b<3;b++)e(u,p*v,.829+b*.093,a+.077-v*v*.12,.17,.048,.023,.01)}for(let v of[-.866,1.789])e(m,p*1.005,.307,v,.21,.343,.04);if(t[6]!==2&&(e(m,p*.639,1.799,.442,.068,.077,1.66,.023),!t[6])){e(l,p*.341,1.825,-.343,.696,.16,.204,.033);for(let v=0;v<6;v++)e(h,p*(.067+v*.11),1.828,-.452,.088,.098,.025,.012)}e(m,p*.425,1.711,1.542,.87,.077,.36,.029)}else{for(let _ of[.292,.348])r(p,o,h,[[.441,_-.045],[.631,_],[.846,_+.08]],.012,.076);for(let _=0;_<7;_++){let v=.45+_*.073;r(p,a,u,[[v,.535+_*.012],[v+.059,.708+_*.002]],.023,.084)}y(.718,u,.088),n(m,[[p*.92,.72,.4],[p*.909,.964,.996],[p*.863,.94,1.63],[p*.825,.829,2.056]],.062);for(let _=0;_<3;_++)e(m,p*(.81+_*.091),.197,a-.155,.021,.177,.445).rotation.x=-.146;if(t[6]===2)e(x,p*.271,.813,1.729,.536,.024,.564,.009);else for(let _=0;_<6;_++)e(t[6]?d:m,p*.267,.85-_*.004,1.351+_*.132,.473,.04,.104,.009).rotation.x=.24}}var Xc={...Zd,6:{base:.178,track:.97,radius:.371,axles:[-1.412,1.36],flare:[1.1,1.12],body:[[-2.39,.9,.719,.734],[-2.19,1,.8,.824],[-1.47,1.053,.861,.913],[-.94,1,.9,.855],[-.57,.971,.883,.848],[.3,.981,.907,.92],[1.3,1.09,.946,1.046],[1.88,1.047,.973,.98],[2.28,.987,.924,.92]],cabin:[[-.98,.81,.81,.92,.64],[-.69,.851,.84,1.106,.671],[-.31,.861,.847,1.326,.704],[.05,.87,.854,1.381,.722],[.59,.87,.89,1.351,.731],[1.12,.852,.911,1.212,.716],[1.84,.78,.913,.96,.62]],optics:{head:[.706,.541,-2.39,.77,.39],tail:[.664,.686,2.29,.83,.46],pipe:[.693,.301,2.38,.5,.42]}},7:{base:.24,track:.94,radius:.39,axles:[-1.36,1.323],flare:[1.076,1.087],body:[[-2.25,.872,.73,.762],[-2.11,.988,.843,.895],[-1.39,1.018,.937,.995],[-1.04,.981,.963,.986],[-.51,.955,.974,.99],[.687,.964,.978,1.01],[1.36,1.045,1.02,1.048],[1.91,1.032,1.031,1.033],[2.238,.94,1.064,1.01]],cabin:[[-1.133,.846,.9,.97,.71],[-.84,.869,.91,1.238,.739],[-.443,.882,.92,1.55,.742],[-.093,.893,.919,1.611,.761],[.98,.905,.93,1.636,.766],[1.67,.902,.94,1.584,.783],[1.89,.883,.96,1.461,.795],[2.128,.856,.999,1.019,.798]],optics:{head:[.68,.626,-2.25,.94,.25],tail:[.78,.837,2.205,.56,.59],pipe:[.687,.366,2.34,.46,.38]}},8:{base:.111,track:1,radius:.363,axles:[-1.481,1.448],flare:[1.132,1.14],body:[[-2.51,.83,.407,.468],[-2.25,.986,.49,.572],[-1.944,1.07,.485,.74],[-1.48,1.102,.541,.88],[-1.08,1.046,.563,.771],[-.62,.924,.614,.675],[.22,.942,.627,.671],[.793,1.016,.689,.806],[1.41,1.112,.737,.935],[1.89,1.105,.704,.859],[2.368,1.01,.71,.737]],cabin:[[-1.435,.495,.502,.562,.281],[-1.05,.624,.538,.797,.449],[-.56,.69,.562,1.064,.498],[-.126,.693,.57,1.153,.509],[.513,.627,.587,1.094,.435],[.97,.55,.628,.949,.351],[1.834,.271,.68,.756,.186]],optics:{head:[.71,.372,-2.48,.84,.238],tail:[.669,.61,2.36,1.04,.255],pipe:[.141,.433,2.48,.51,.39]}}};function Jd({body:i,index:t,glass:e,enamel:n,trim:s,lip:r,black:o,chrome:a,kit:l,b:c,line:h,tube:u,lamps:m,facet:d,trace:x,front:g,rear:p,zAt:f,base:M,red:y,led:_,mat:v}){let b=Xc[t],w=t===7||t===10,E=t===8||t===11,S=t===6,T=t===9?[r,n,v(12559731)][l[6]||0]:S?[n,r,v(16772551)][l[6]||0]:E?r:n,I=Ce(b.cabin,6).map(([F,Y,it,ht,xt])=>wi([[0,ht],[.64*xt,ht-.008],[.92*xt,ht-.036],[xt,ht-.082],[(Y+xt)/2,it+(ht-it)*.45],[Y,it]].map(([Ot,Rt])=>[Ot,Rt,F+Ot*Ot*(F<0?.16:-.09)]))),C=14,N=w?30:24;kt(i,e,I.slice(0,C+1)),kt(i,e,I.slice(N)),kt(i,T,I.slice(C,N+1).map(F=>F.slice(2,-2)));let D=b.body.at(-1)[2],L=l[2]>=2||!l[2]&&t===8,U=L?D+.37:D+.036,G=p-.122;if(L||l[2]||S)for(let F=0;F<(l[2]===3?2:1);F++){let Y=Array.from({length:29},(it,ht)=>{let xt=(ht-14)*(L?.074:.064),Ot=U+.043*xt*xt+F*.115,Rt=G-.133*xt*xt;return[[xt,Ot,Rt-.156],[xt,Ot+.039,Rt-.059],[xt,Ot+.064,Rt+.118],[xt,Ot+.019,Rt+.128],[xt,Ot,Rt-.156]]});kt(i,r,Y,!0)}if(t===8&&l[6]!==2){let F=l[6]?n:r;for(let Y of[-1,1])kt(i,F,Ce([[.24,1.091,1.111],[.61,1.015,1.173],[1.28,.776,1.163],[2.09,.699,1.108]]).map(([it,ht,xt])=>[[Y*.046,ht,it],[Y*.015,xt,it]]))}if(t===7&&(c(r,0,1.558,1.777,1.67,.073,.399,.033),c(y,0,1.543,1.978,.71,.022,.018),l[6]===1))for(let F=0;F<7;F++)c(s,0,1.735,-.061+F*.243,1.39,.046,.083,.012);for(let F of[-1,1]){let Y=m[+(F>0)],it=I.map(X=>F<0?X.slice(0,3).reverse():X.slice(-3));kt(i,e,it.slice(C,N+1)),h(n,it.map(X=>X[0]),E?.022:.039,36),h(a,it.map(X=>X[2]),.011,34);for(let X of w?[C,21,N]:[C,N])h(s,it[X],.031);L&&(h(r,[[F*.577,D-.074,G-.14],[F*.535,U-.11,G-.07],[F*.532,U+.02,G]],.042),c(r,F*1.029,U+.042,G-.131,.038,.219,.39,.012));let ht=t===10?1.286:w?1.12:E?.839:.989;u(r,[F*.76,ht-.157,-.55],[F*1.065,ht,-.69],.028),c(r,F*1.068,ht,-.689,.257,.121,.177,.056),c(e,F*1.068,ht,-.6,.206,.079,.012,.006),c(Y,F*1.068,ht,-.781,.15,.012,.01),c(r,F*.963,M+.052,0,.135,.123,1.949,.042),c(a,F*1.033,M+.054,0,.012,.019,1.934),E||c(a,F*.966,w?.887:.749,.472,.043,.047,.207,.017),t===7&&l[6]!==2&&(h(s,[[F*.673,1.569,-.29],[F*.673,1.694,-.05],[F*.673,1.707,1.223],[F*.673,1.545,1.612]],.034),l[6]===1&&c(r,F*.674,1.789,.653,.052,.136,1.59,.017));let xt=t===9?.523:t===10?.902:w?.753:E?.401:.695;d(F,g,o,[[0,M+.043,xt],[.38,M+.053,xt],[.777,M+.071,xt-.014],[.865,M+.156,xt-.062]],.026);for(let X=0;X<4;X++)x(F,g,s,[[0,M+.069+X*.039],[.311,M+.069+X*.039],[.628,M+.084+X*.036]],.01,.042);if(S){for(let X of[.515,.745])for(let[j,ut,Tt]of[[.112,a,.054],[.093,o,.062],[.081,_,.07]]){let wt=f(X,g);u(ut,[F*X,.548,wt-.036],[F*X,.548,wt-Tt],j,28)}for(let X=0;X<5;X++)c(r,F*.415,.864+X*.003,-1.52+X*.082,.353,.021,.049,.008);if(F===1)for(let X=0;X<6;X++)c(r,0,1.324-X*.054,.849+X*.16,1.429,.028,.103,.013).rotation.x=.312}else if(t<9)for(let X of[xt-.044,xt-.113])x(F,g,_,[[.407,X-.051],[.599,X-.024],[.751,X-.011],[.814,X]],.014,.065);if(x(F,g,Y,[[.707,xt-.157],[.812,xt-.137]],.014,.059),d(F,p,o,[[0,M+.009,D-.079],[.448,M+.024,D-.081],[.839,M+.053,D-.113],[.922,M+.19,D-.157]],.039),t>=9)$d({index:t,kit:l,b:c,line:h,tube:u,trace:x,front:g,rear:p,black:o,chrome:a,led:_,red:y,lip:r,enamel:n,glass:e,mat:v},F);else if(S){for(let X of[.415,.577,.739])x(F,p,a,[[X,.55],[X+.058,.801]],.058,.061),x(F,p,y,[[X,.556],[X+.058,.795]],.046,.089);x(F,p,a,[[0,.449],[.52,.447],[.865,.43]],.018,.066)}else if(w)h(y,[[F*.803,1.43,1.899],[F*.844,1.148,2.089],[F*.854,.897,2.227],[F*.732,.813,2.259],[F*.325,.79,2.301]],.036),x(F,p,y,[[.39,.719],[.753,.741],[.836,.797]],.016,.084),c(o,F*.99,.265,1.802,.246,.305,.053),c(a,F*.839,.367,2.213,.175,.108,.135,.023);else{for(let X of[.536,.602])x(F,p,y,[[0,X-.064],[.317,X+.012],[.721,X-.012],[.926,X+.042]],.016,.076);for(let X of[1.083,1.212,1.341,1.47,1.599])c(r,F*.689,.874+.016*Math.sin(X*5),X,.258,.046,.079,.016);d(F,g,s,[[.107,.166,.288],[.263,.159,.349],[.361,.172,.302]],.053)}x(F,p,Y,[[.671,D-.447],[.824,D-.421]],.014,.076);for(let X of[.331,.46,.549])c(r,X*F,M+.076,p-.035,.024,.178,.25,.01).rotation.x=-.24;let[Ot,Rt,Zt]=b.optics.pipe;for(let[X,j,ut]of[[a,.084,.005],[o,.071,.01]])u(X,[F*Ot,Rt,Zt-.225],[F*Ot,Rt,Zt+ut],j,24)}}var Dh={...Xc,1:{base:.176,track:.939,radius:.35,axles:[-1.276,1.244],flare:[1.07,1.074],body:[[-2.084,.914,.667,.673],[-1.981,.981,.727,.759],[-1.674,1.035,.824,.893],[-1.282,1.048,.889,.955],[-1.04,1.022,.934,.933],[-.86,.97,.948,.927],[-.476,.942,.923,.918],[.451,.951,.921,.939],[.896,1.006,.953,.965],[1.244,1.058,.985,.996],[1.645,1.039,1.013,.98],[1.973,.967,1.061,.951]],optics:{head:[.734,.663,-2.062,.91,.29],tail:[.807,.976,1.941,.46,.94],pipe:[.099,.304,2.09,.49,.46]}},2:{base:.112,track:.988,radius:.366,axles:[-1.414,1.395],flare:[1.116,1.127],body:[[-2.438,.652,.298,.357],[-2.297,.922,.397,.514],[-2.019,1.055,.518,.728],[-1.691,1.081,.561,.846],[-1.413,1.074,.573,.896],[-1.104,1.027,.58,.839],[-.633,.942,.618,.714],[.125,.931,.622,.658],[.57,.968,.664,.708],[1.052,1.058,.705,.852],[1.398,1.107,.734,.961],[1.82,1.103,.73,.919],[2.249,1.05,.755,.846],[2.423,.954,.786,.782]],optics:{head:[.71,.515,-2.265,.823,.271],tail:[.552,.67,2.453,1.35,.329],pipe:[.11,.483,2.556,.51,.46]}},3:{base:.143,track:.947,radius:.354,axles:[-1.359,1.324],flare:[1.075,1.09],body:[[-2.224,.821,.535,.535],[-2.117,.953,.592,.636],[-1.867,1.012,.676,.786],[-1.407,1.048,.738,.89],[-1.06,1.007,.782,.838],[-.868,.975,.802,.807],[-.571,.966,.801,.802],[.151,.946,.817,.831],[.688,.992,.855,.889],[.888,1.026,.868,.92],[1.323,1.066,.87,.961],[1.74,1.034,.849,.899],[2.021,.985,.851,.854],[2.172,.896,.875,.811]],optics:{head:[.772,.561,-2.207,.984,.281],tail:[.674,.688,2.189,.818,.331],pipe:[.708,.267,2.249,.611,.45]}}},wo=[-1,1];function L_({body:i,glass:t,lip:e,trim:n,enamel:s,line:r,index:o,b:a,black:l,kit:c}){let h=o===1,m=Ce(h?[[-1.076,.834,.87,.925,.741],[-.813,.872,.865,1.073,.749],[-.333,.879,.875,1.406,.727],[-.114,.879,.876,1.487,.728],[.532,.875,.88,1.521,.729],[1.16,.88,.913,1.51,.736],[1.491,.885,.92,1.469,.756],[1.701,.873,.94,1.316,.785],[1.879,.837,.95,1.026,.779]]:[[-1.36,.37,.51,.586,.23],[-1.085,.572,.538,.755,.406],[-.677,.699,.547,.987,.484],[-.222,.748,.55,1.137,.501],[.193,.716,.565,1.154,.482],[.635,.64,.6,1.077,.446],[1.17,.479,.623,.884,.353],[1.854,.302,.656,.725,.213]],6).map(([f,M,y,_,v])=>{let b=f<-.23?.226:f>.678?-.113:0;return wi([[0,_],[v*.45,_-.009],[v*.805,_-.028],[v,_-.061],[v+.039,_-.108],[M-.054,y+(_-y)*.466],[M,y]].map(([w,E])=>[w,E,f+b*w*w]))}),d=h?15:19,x=h?36:30;kt(i,t,m.slice(0,d+1)),kt(i,t,m.slice(x)),kt(i,e,m.slice(d,x+1).map(f=>f.slice(3,-3)));for(let f of wo){let M=m.map(y=>f===1?y.slice(-4):y.slice(0,4).reverse());if(kt(i,t,M.slice(d,x+1)),r(e,M.slice(d,x+1).map(y=>y[0]),.021),r(n,[M[2][3],M[7][2],M[11][1],M[d][0]],h?.036:.019),kt(i,s,M.slice(x).map(y=>y.map(([_,v,b])=>[_+f*.008,v+.008,b+.006]))),h)r(n,M[25],.042),r(s,M[34],.045),kt(i,s,M.slice(34,x+1).map(y=>y.map(([_,v,b])=>[_+f*.007,v+.004,b])));else{let y=Ce([[.44,.453,1.044,.038],[.792,.512,.973,.121],[1.16,.526,.894,.154],[1.491,.621,.844,.117],[1.81,.743,.821,.031]]);kt(i,s,y.map(([_,v,b,w])=>[[f*(v-w),.676,_],[f*(v-.42*w),b-.012,_],[f*v,b,_],[f*(v+w),b-.029,_],[f*(v+1.23*w),.689,_]]))}}let g=h?.11:.196,p=h?1.512:1.15;if(!h||c[6]!==1){let f=Ce([[-.291,.19,.042],[-.244,.218,.083],[-.186,.225,.096],[.142,.172,.043],[.291,.084,.002]],5).map(([M,y,_])=>wi([[0,p+_,M+g],[y*.862,p+_-.01,M+g],[y,p+_*.39,M+g],[y,p-.037,M+g]]));kt(i,h&&c[6]===2?s:e,f,!0),a(l,0,p+.024,g-.3,.348,.059,.022,.011)}}function U_({body:i,b:t,line:e,tube:n,mat:s,kit:r,black:o,trim:a,lip:l,enamel:c,chrome:h}){let u=s([11889975,3813421,14340540][r[6]||0],.61,.033),m=s([14789738,12297880,10774847][r[6]||0],.44,.12),d=s(5538192,.091,.18);Object.assign(d,{transparent:!0,opacity:.252,depthWrite:!1});let x=Array.from({length:21},(p,f)=>{let M=(f-10)/10;return[[M*.852,.792,-.872+.154*M*M],[M*.801,1.02-.027*M*M,-.626+.089*M*M],[M*.745,1.247-.048*M*M,-.375+.064*M*M]]});kt(i,d,x),e(l,x.map(p=>p[2]),.023,24),e(a,x.map(p=>p[0]),.034,24),t(o,0,.662,-.663,1.556,.252,.359,.105),t(a,0,.583,.012,.185,.216,1.3,.071),t(o,0,.503,.671,1.608,.634,.212,.094);for(let p of wo){e(a,x[p<0?0:20],.028);let f=p*.406;t(o,f,.436,.018,.651,.13,.904,.062),t(u,f,.574,.103,.574,.153,.622,.072),t(u,f,.807,.371,.568,.597,.186,.092).rotation.x=.178,t(u,f,1.119,.434,.334,.277,.191,.084).rotation.x=.121;for(let _ of wo){e(u,[[f+_*.252,.621,.192],[f+_*.244,.817,.223],[f+_*.223,1.013,.292],[f+_*.115,1.082,.359]],.055),e(m,[[f+_*.195,.603,.215],[f+_*.19,.812,.236],[f+_*.178,1.013,.288],[f+_*.135,1.064,.321]],.006);for(let v=0;v<5;v++){let b=.73+v*.064;n(m,[f-.149*_,b-.057,.27+(b-.86)*.178],[f+.149*_,b+.057,.27+(b-.746)*.178],.0032,5)}}let M=Array.from({length:17},(_,v)=>[f+.226*Math.cos(v*Math.PI/16),.976+.363*Math.sin(v*Math.PI/16),.676]);e(h,[[f+.226,.749,.676],...M,[f-.226,.749,.676]],.04,28);let y=Ce([[.654,.234,1.073],[.737,.269,1.112],[.938,.287,1.043],[1.235,.244,.962],[1.588,.166,.869],[1.699,.109,.826]],6);kt(i,c,y.map(([_,v,b])=>wi([[0,b,_],[v*.461,b-.028,_],[v*.843,b-.088,_],[v,.768,_]]).map(([w,E,S])=>[f+w,E,S])),!0)}let g=Wt(i,new Ue(.163,.019,7,32),l,.401,.871,-.345);g.rotation.x=-.287,n(a,[.401,.817,-.605],[.401,.871,-.345],.05);for(let p=0;p<3;p++){let f=p*Math.PI*2/3;n(h,[.401,.871,-.345],[.401+.16*Math.cos(f),.871+.152*Math.sin(f),-.345-.048*Math.sin(f)],.011)}}function N_({index:i,kit:t,body:e,rear:n,lip:s,trim:r,enamel:o,line:a,b:l}){let c=t[2],h=i===1,u=i===2;if(i===3&&!c)return;let m=c!==1,d=m?(h?1.569:u?1.061:1.095)+(c===2?.06:0):h?1.058:u?.787:.875,x=n-(h&&m?.188:.139);if(m)for(let g of wo)a(s,h?[[g*.488,1.339,1.391],[g*.506,1.505,1.551],[g*.521,d+.026,x]]:[[g*.613,.689,x-.076],[g*.551,d-.121,x-.012],[g*.518,d+.021,x]],.035),(!u||c)&&(l(r,g*.997,d+.029,x,.039,c===3?.228:.155,.418,.019).rotation.x=-.137);for(let g=0;g<(c===3?2:1);g++){let p=Array.from({length:29},(f,M)=>{let y=(M-14)*(m?1:.871)/14,_=d+.109*g+(u?-.054*y**4:.024*y*y),v=x-.101*y*y;return[[y,_,v-.171],[y,_+.025,v-.119],[y,_+.048,v+.102],[y,_+.044,v+.147],[y,_+.016,v+.151],[y,_-.009,v-.124],[y,_,v-.171]]});kt(e,u&&!c?o:s,p,!0)}}function Kd(i){if(Xc[i.index])return Jd(i);let{index:t,kit:e,body:n,trim:s,black:r,chrome:o,enamel:a,glass:l,lip:c,lamps:h,mat:u,b:m,tube:d,line:x,base:g}=i,p=t===1,f=t===2,M=u(p?15857919:f?[16761379,14740477,15882786][e[6]||0]:12883816,.259,.47),y={...i,accent:M};t===3?U_(y):L_(y),N_(y);for(let _ of wo){let v=h[+(_>0)],b=p?1.061:f?.934:.945,w=p?-.564:f?-.702:-.596,E=f?.936:1.063;d(c,[_*(f?.812:.836),f?.702:b-.119,w+.07],[_*E,b,w],f?.022:.033),m(p||f?c:a,_*E,b,w,.231,.114,.168,.057),m(l,_*E,b,w+.084,.188,.077,.012,.006),m(v,_*E,b-.014,w-.084,.153,.014,.009);let S=Ce([[-.995,.998,.022],[-.782,1.036,.003],[-.03,1.006,.011],[.611,1.02,.015],[.972,1.071,.098]]);kt(n,c,S.map(([T,I,C])=>[[_*(I-.147),g+.088+C,T],[_*I,g+.044+C,T],[_*I,g-.012+C,T],[_*(I-.109),g-.01,T]])),x(p?s:M,S.map(([T,I,C])=>[_*I,g+.021+C,T]),f?.008:.013),p?F_(y,_,v):f?B_(y,_,v):O_(y,_,v)}}function F_({body:i,b:t,tube:e,line:n,facet:s,trace:r,front:o,rear:a,zAt:l,kit:c,trim:h,lip:u,black:m,chrome:d,led:x,red:g,enamel:p,accent:f,axles:M},y,_){s(y,o,m,[[0,.186,.509],[.349,.187,.502],[.508,.197,.389],[.573,.242,.269]],.032);for(let w=0;w<4;w++)for(let E=0;E<8;E++){let S=(E+.52*(w%2))*.068,T=.223+w*.077;if(S>.462-w*.032||!E&&y<0&&!(w%2))continue;let I=Wt(i,new Ue(.038,.0035,3,6),u,S*y,T,l(S,o)-.04);I.rotation.z=Math.PI/6}s(y,o,h,[[.558,.34,.384],[.65,.218,.512],[.828,.216,.519],[.904,.291,.442]],.029);let v=l(.732,o);for(let[w,E,S]of[[u,.136,.052],[d,.113,.063],[x,.091,.069]])e(w,[y*.732,.373,v-.018],[y*.732,.373,v-S],E,24);for(let w=-2;w<=2;w++)t(d,y*.732+w*.032,.373,v-.07,.008,.149,.006);s(y,o,m,[[.38,.589,.594],[.508,.577,.642],[.787,.592,.689],[.905,.668,.703]],.034),r(y,o,x,[[.414,.592],[.622,.609],[.766,.623],[.843,.676]],.014,.055),r(y,o,_,[[.772,.611],[.815,.621],[.886,.684]],.012,.056);for(let w of M)t(m,y*.948,.235,w+.466,.291,.326,.042,.02).rotation.x=-.081;c[1]||kt(i,f,Ce([[.853,1.035,.631,.665],[1.029,1.062,.831,.889],[1.239,1.073,.907,.954],[1.462,1.069,.859,.906],[1.609,1.055,.768,.781]],6).map(([w,E,S,T])=>[[y*E,S,w],[y*(E-.012),T,w]]));for(let w of[.451,.622])t(m,y*.944,w,-.626,.049,.102,.257,.018).rotation.x=-.21;t(u,y*.941,.834,.487,.036,.044,.187,.016);let b=[[y*.715,1.413,1.523],[y*.798,1.178,1.776],[y*.855,1.009,1.884],[y*.789,.879,1.94],[y*.805,.661,1.94]];n(m,b,.071),n(g,b.map(([w,E,S])=>[w+y*.021,E,S+.064]),.028),n(_,[[y*.759,.623,1.937],[y*.821,.623,1.937]],.018),s(y,a,u,[[0,.169,.49],[.443,.17,.483],[.619,.174,.411],[.88,.221,.377],[.94,.239,.257]],.038),r(y,a,d,[[0,.472],[.476,.456],[.669,.337],[.869,.327]],.011,.06);for(let w of[.293,.434,.569])t(h,y*w,.23,2.012,.03,.174,.179,.009).rotation.x=-.27;y===1&&(n(h,[[-.063,1.112,1.854],[.09,1.132,1.855],[.508,1.124,1.847]],.016),e(m,[-.064,1.103,1.83],[-.064,1.103,1.879],.033)),Lh(i,.094*y,.311,2.067,.076,1,d,m)}function B_({body:i,rows:t,b:e,line:n,facet:s,trace:r,front:o,rear:a,chrome:l,lip:c,black:h,trim:u,led:m,red:d,enamel:x,accent:g},p,f){function M(v,b,w){let E=Math.floor(v),S=Math.floor(b),T=b-S,I=(F,Y)=>t[F][16+Y],C=F=>I(F,S).map((Y,it)=>Y+(I(F,S+1)[it]-Y)*T),N=C(E),D=C(E+1),[L,U,G]=N.map((F,Y)=>F+(D[Y]-F)*(v-E));return[p*L,U+w,G-w*.55]}let y=Ce([[3,4.66,4.68],[5,4.231,6.301],[9,4.457,7.331],[12,4.942,7.293],[15,5.461,6.91],[17,6.313,6.341]],3);kt(i,h,y.map(([v,b,w])=>Array.from({length:9},(E,S)=>M(v,b+(w-b)*S/8,.01))));for(let v=0;v<3;v++)n(m,Array.from({length:9},(b,w)=>M(6+v*2.2+w*.561,4.58+v*.545+w*.095,.022)),.014);n(f,[M(10,7.2,.021),M(12,7.1,.021),M(14,6.921,.021)],.009),s(p,o,h,[[0,.119,.267],[.359,.112,.286],[.57,.115,.32],[.648,.171,.285]],.04),kt(i,h,Ce([[.54,.126,.257,-2.447],[.756,.119,.332,-2.363],[.926,.163,.308,-2.224],[1.034,.227,.234,-2.049]],5).map(([v,b,w,E])=>[[p*v,b,E],[p*v,w,E+.042]]));for(let v=0;v<4;v++){let b=-1.642+v*.074;e(u,p*.884,.859+.012*v,b,.168,.019,.041,.008).rotation.x=-.147}let _=Ce([[.128,.935,.294,.312],[.402,.966,.252,.411],[.678,1.011,.239,.608],[.891,1.066,.315,.701],[.995,1.093,.446,.65],[1.018,1.096,.548,.579]],5);kt(i,h,_.map(([v,b,w,E])=>[[p*(b-.006),w,v],[p*(b+.002),E,v]])),n(x,_.map(([v,b,w,E])=>[p*(b+.005),E,v]),.018),kt(i,x,Ce([[-.731,.942,.208,.222],[-.051,.933,.198,.267],[.328,.957,.195,.271],[.604,1.012,.192,.26],[.89,1.066,.317,.362]],4).map(([v,b,w,E])=>[[p*(b-.099),w,v],[p*b,w,v],[p*(b+.006),E,v],[p*(b-.091),E+.027,v]])),s(p,a,h,[[0,.113,.745],[.605,.116,.751],[.806,.157,.742],[.95,.262,.713],[.992,.609,.676]],.036),r(p,a,d,[[0,.588],[.228,.651],[.549,.669],[.856,.682],[.947,.706]],.013,.063),r(p,a,f,[[.742,.592],[.909,.615]],.013,.062),r(p,a,c,[[0,.342],[.451,.336],[.731,.294],[.915,.129]],.026,.129);for(let v of[.212,.483,.736])e(u,p*v,.203,2.419,.037,.258,.319,.015).rotation.x=-.221;n(g,[[p*.139,.111,-2.513],[p*.564,.109,-2.428],[p*.848,.132,-2.208]],.007),Lh(i,.111*p,.481,2.513,.093,1,l,h)}function Lh(i,t,e,n,s,r,o,a){let l=Wt(i,new In(s,s,.171,28,1,!0),o,t,e,n-.085);l.rotation.x=Math.PI/2,l.scale.x=r;let c=Wt(i,new In(s*.903,s*.91,.142,28),a,t,e,n-.08);c.rotation.x=Math.PI/2,c.scale.x=r;let h=Wt(i,new Ue(s,.007,6,32),o,t,e,n);h.scale.x=r}function O_({body:i,b:t,line:e,facet:n,trace:s,front:r,rear:o,zAt:a,black:l,lip:c,led:h,red:u,enamel:m,accent:d},x,g){let p=Ce([[.356,.503,-2.218,.003],[.554,.522,-2.194,.049],[.798,.557,-2.148,.078],[.883,.596,-2.11,.072],[.948,.667,-2.023,.003]],5);kt(i,l,p.map(([M,y,_,v])=>[[x*M,y-v*.497,_],[x*M,y,_-.012],[x*M,y+v,_+.048]])),e(h,p.map(([M,y,_,v])=>[x*M,y-v*.283,_-.014]),.013,23),e(g,[[x*.794,.604,-2.122],[x*.886,.645,-2.082]],.011),n(x,r,l,[[0,.133,.309],[.431,.141,.302],[.597,.146,.228],[.667,.156,.171]],.033);for(let M=0;M<4;M++)s(x,r,c,[[0,.174+M*.032],[.214,.174+M*.032],[.56-M*.037,.174+M*.032]],.006,.044);n(x,r,l,[[.751,.359,.392],[.816,.208,.444],[.884,.182,.433],[.919,.215,.299]],.023);let f=Ce([[-.862,1.031,.463,.536],[-.784,1.014,.303,.649],[-.638,.988,.246,.688],[-.541,.974,.374,.684],[-.464,.961,.661,.682]]);kt(i,c,f.map(([M,y,_,v])=>[[x*y,_,M],[x*y,v,M]])),e(m,[[x*.996,.72,-.808],[x*.958,.704,-.476],[x*.944,.707,.029],[x*.98,.763,.703]],.018),n(x,o,l,[[.351,.653,.666],[.502,.591,.759],[.721,.6,.77],[.893,.646,.742],[.936,.701,.722]],.031);for(let M of[.556,.774]){let y=Wt(i,new Ue(.065,.011,7,32),u,x*M,.682,a(M,o)+.061);y.scale.set(1.441,.79,1),y.rotation.y=x*.169}s(x,o,g,[[.578,.565],[.794,.581]],.011,.046),n(x,o,c,[[0,.119,.387],[.434,.121,.389],[.729,.124,.382],[.884,.196,.306],[.912,.23,.257]],.036);for(let M of[.171,.359])t(l,x*M,.207,2.19,.038,.182,.236,.012).rotation.x=-.281;Lh(i,.702*x,.259,2.158,.069,1.64,d,l)}var k_=[[-2.32,.86,.55,.51],[-2.19,.98,.63,.635],[-1.91,1.031,.692,.799],[-1.42,1.069,.754,.898],[-1.14,1.034,.799,.886],[-.88,.989,.846,.86],[-.36,.965,.85,.856],[.36,.98,.896,.905],[.87,1.033,.916,.986],[1.36,1.094,.96,1.036],[1.73,1.07,.979,1.02],[2.04,1.013,.984,.965],[2.22,.942,1.012,.878]],z_=[[-2.49,.953,1.035,1.01],[-2.35,1.055,1.134,1.115],[-1.67,1.08,1.19,1.196],[-1.12,1.028,1.196,1.184],[-.72,1.013,1.18,1.161],[.76,1.015,1.18,1.18],[1.49,1.098,1.15,1.205],[2.21,1.068,1.15,1.194],[2.43,1.01,1.158,1.17]],V_=[[-2.435,.59,.31,.32],[-2.31,.877,.381,.463],[-2.08,1.046,.46,.662],[-1.8,1.086,.503,.801],[-1.425,1.093,.538,.863],[-1.03,1.017,.59,.804],[-.52,.935,.64,.697],[.24,.925,.645,.647],[.73,1.023,.652,.782],[1.39,1.131,.677,.94],[1.86,1.112,.715,.912],[2.246,1.012,.767,.802]],To=2*Math.PI,ti=[-1,1];function G_({wheels:i,root:t,index:e,tyre:n,rim:s,disc:r,lip:o,trim:a,kit:l},c,h,u,m){let d=l[5]||0,x=e===1,g=e===2;r.color.set(4475474);let p=new je({color:g?[16758812,13490921,15554856][l[6]||0]:e===3?13206059:h?51137:c?15110449:14096665}),f=x?.248:g?.289:c?.249:.267,M=c?.176:.147,y=new ne,_=(E,S,T,I)=>{Wt(y,new Ue(S,T,6,40),E,I).rotation.y=Math.PI/2},v=(E,S,T,I)=>te(y,E,Mt(T-I/2,0,0),Mt(T+I/2,0,0),S,36),b=[[-M,f],[-M,u-.047],[-M+.012,u-.018],[-M+.036,u-.004],...[-.084,-.025,.034,.093].flatMap(E=>[[E-.007,u],[E-.004,u-.013],[E+.004,u-.013],[E+.007,u]]),[M-.028,u-.006],[M-.006,u-.031],[M+.004,u-.057],[M,f],[M-.018,f-.012]];Wt(y,new ro(b.map(([E,S])=>new It(S,E)),48),n).rotation.z=-Math.PI/2,_(n,f+.022,.007,M),_(o,f+.046,.003,M+.004),v(a,f,.015,.132),v(r,f*.81,.099,.021),_(s,f,.012,M),_(r,f+.007,.0035,M+.009),_(r,f*.78,.0035,.111),_(o,f*.48,.006,.111),_(n,u-.048,.004,M+.003),_(o,f-.018,.008,M-.009);for(let E=0;E<32;E++){let S=E*To/32,T=Math.cos(S),I=Math.sin(S);tt(y,a,.112,T*f*.704,I*f*.704,.005,.012,.012);let C=S+.052;if(tt(y,a,.111,Math.cos(C)*f*.605,Math.sin(C)*f*.605,.006,.011,.011),!c){let N=tt(y,a,.117,T*(u-.003),I*(u-.003),.045,.003,.006);N.rotation.x=S,N.rotation.y=.38}if(c)for(let N of ti){let D=tt(y,n,N*.092,T*(u-.004),I*(u-.004),.162,.029,.054);D.rotation.order="XYZ",D.rotation.x=S,D.rotation.y=N*.19}}g&&(_(p,f+.009,.004,M+.007),v(p,.046,.161,.014),v(o,.031,.171,.015));let w=[x?12:c?8:h?9:5,6,12,7,10,8,16][d];for(let E=0;E<w;E++){let S=E*To/w;for(let T of d===1||d===3||d===4||d===6||!d&&(c||x)?[0]:ti){let I=(L,U,G)=>[G,Math.cos(U)*L,Math.sin(U)*L],C=d===6?-.24:d===5?.204:d===3?.37:d===2?.185:c?.09:.055,N=T?e===3?.017:g?.015:.012:d===3?.033:.022,D=[[.046,S,.12],[.12,S+C*.49+T*.02,M+.012],[f,S+C+T*.186,M]];kt(y,s,D.map(([L,U,G])=>[I(L,U-N/L,G-.018),I(L,U-N/L,G),I(L,U,G+.005),I(L,U+N/L,G),I(L,U+N/L,G-.018)]))}}v(s,.067,.129,.039),v(o,.035,.153,.014);for(let E=0;E<5;E++){let S=E*To/5;te(y,r,Mt(.146,.05*Math.cos(S),.05*Math.sin(S)),Mt(.159,.05*Math.cos(S),.05*Math.sin(S)),.008,6)}for(let E=0;E<56;E++){let S=To*E/56;if(E%14<4)continue;let T=u-.062;tt(y,a,M+.003,T*Math.cos(S),T*Math.sin(S),.003,.019,.005).rotation.x=S+.27}tt(y,a,M-.005,-f+.019,0,.032,.029,.014,.004),tt(y,r,M+.013,-f+.019,0,.011,.012,.013),nn(y);for(let E of ti)for(let S of m){let T=Dh[e]?.track??(c?.985:h?1.004:.959),I=y.clone();I.scale.x=E,I.position.set(E*T,u,S),I.userData.radius=u,t.add(I),i.push(I),I.userData.brake=tt(t,p,E*(T+.119),u,S+.164,.032,.196,.069,.015)}}function jd(i){let{body:t,index:e,enamel:n,glass:s,trim:r,tyre:o,rim:a,disc:l,lip:c,brass:h,led:u,red:m,mat:d,kit:x}=i,g=e===4,p=e===5,[,,f,,M]=x,y=Dh[e],_=y?.body??(g?z_:p?V_:k_),v=_[0][0],b=_.at(-1)[0],w=y?.radius??(g?.451:.359),E=y?.axles??(g?[-1.544,1.513]:[-1.412,1.401]),S=y?.base??(g?.325:p?.12:.148),T=d(395280,.54,.21),I=d(11384515,.21,.72),C=d(p?51914:16739850,.28,.46),N=new se({color:16749583}),D=ti.map(()=>new se({color:4462345})),L=(...k)=>tt(t,...k),U=(...k)=>Sd(t,...k),G=(k,ot,rt,st,mt=10)=>te(t,k,Mt(...ot),Mt(...rt),st,mt),F=w+(g?.071:.046),Y=(k,ot)=>ot+((g?.056:.14)*Math.exp(-((ot-v)**2)*3)-.126*Math.exp(-((ot-b)**2)*3))*k*k,it=Ce(_,9),ht=it.map(([k,ot,rt,st])=>{let mt=Math.min(...E.map(Z=>Math.abs(Z-k))),J=mt<=F?w+Math.sqrt(F**2-mt**2):S,$=Math.max(S,J),_t=Math.max(st,$+.034),lt=Z=>$+(_t-$)*Z,R=Math.exp(-mt*mt*6),A=ot+.04*R,z=[[0,rt],[ot*.26,rt-.007],[ot*.485,rt-.025],[ot*.53,rt-.019],[ot*.61,rt+(_t-rt)*.24-.014],[ot*.722,rt+(_t-rt)*.79],[ot*.84,_t],[ot*.905,_t-.009],[ot*.96,lt(.925)],[ot*.985,lt(.832)],[A,lt(.712)],[A-.008,lt(.66)],[A-.026,lt(.57)],[A-.043,lt(.29)],[A-.029,lt(.17)],[A-.019,$],[ot-.127,$+.014]];if(e===3&&k>-.875&&k<.786){let Z=Math.min(1,(k+.875)*10,(.786-k)*10);for(let et=0;et<=5;et++)z[et][1]-=.39*Z;z[5][0]=.754,z[6][0]=.777}return wi(z.map(([Z,et])=>[Z,et,Y(Z,k)]))});kt(t,n,ht);for(let k of[ht[0],ht.at(-1)]){let ot=k.slice(6,-6),rt=Math.sign(ot[0][2]),st=[0,.09,.21,.49,.73,.89,1].map((mt,J)=>ot.map(([$,_t,lt])=>[$,_t+(S-_t)*mt,lt+rt*[0,.014,.017,.001,.017,.009,0][J]]));kt(t,n,st);for(let mt of ti){let J=mt<0?k.slice(0,7):k.slice(-7).reverse();kt(t,n,[J,J.map(()=>[J.at(-1)[0],S,J.at(-1)[2]])])}}L(T,0,S+.028,0,1.62,.085,e===1?3.81:4.32,.035);let xt=g?d(16118761,.23,.4):p?c:n;if(!y){let ot=Ce(g?[[-1.186,.919,1.136,1.206,.88],[-.68,.94,1.12,1.71,.822],[-.553,.945,1.125,1.784,.817],[.33,.944,1.137,1.792,.807],[.669,.937,1.14,1.762,.813],[.762,.928,1.14,1.667,.84],[.791,.923,1.14,1.154,.88]]:p?[[-1.419,.437,.497,.564,.386],[-1.127,.567,.509,.701,.485],[-.68,.674,.545,.949,.532],[-.294,.706,.575,1.092,.537],[.18,.677,.57,1.119,.509],[.54,.602,.598,1.05,.449],[1.19,.407,.63,.796,.328],[1.58,.286,.65,.709,.26]]:[[-1.124,.805,.745,.807,.71],[-.942,.871,.753,.929,.735],[-.407,.87,.761,1.245,.679],[-.184,.861,.761,1.305,.668],[.232,.872,.78,1.337,.668],[.571,.883,.794,1.31,.677],[.911,.882,.829,1.225,.713],[1.38,.841,.882,1.051,.72],[1.742,.802,.903,.954,.725]],6).map(([mt,J,$,_t,lt])=>{let R=mt<-.27?g?.134:.217:mt>.56?g?-.027:-.227:0,A=_t-$;return wi([[0,_t],[lt*.47,_t-.008],[lt*.81,_t-.022],[lt*.954,_t-.041],[lt,_t-.057],[lt+.033,_t-.079],[lt+(J-lt)*.57,$+A*.568],[J-.017,$+.082],[J,$]].map(([z,Z])=>[z,Z,mt+R*z*z]))}),rt=g?10:p?18:16,st=g?25:p?30:33;kt(t,s,ot.slice(0,rt+1)),kt(t,xt,ot.slice(rt,st+1).map(mt=>mt.slice(4,-4))),kt(t,s,ot.slice(st));for(let mt of ti){let J=(R,A)=>mt<0?R[A]:R.at(-1-A);kt(t,s,ot.slice(rt,st+1).map(R=>mt<0?R.slice(0,5):R.slice(-5)));let $=ot.slice(rt,st+1).map(R=>J(R,4));U(p?c:n,$,.022),((R,A,z,Z)=>{let et=ot.slice(R,A+1).map((q,vt)=>{let at=vt/(A-R)*4,Et=Math.floor(at);return Mt(...J(q,Et)).lerp(Mt(...J(q,Et+1)),at-Et).toArray()});U(Z,et,z)})(g?1:2,rt,g?.045:.029,p?c:n);let lt=ot.slice(st);if(kt(t,p?c:n,lt.map((R,A)=>[J(R,4),J(R,3),J(R,2),J(R,1),J(R,0)].map(([z,Z,et],q)=>[z+mt*.009,Z+.004,et+q/4*.012]))),!p){let R=ot[g?16:27];U(r,[0,1,2,3,4].map(A=>J(R,A)),g?.041:.022)}}}for(let k of ti){let ot=at=>it.reduce((Et,Pt)=>Math.abs(Et[0]-at)<Math.abs(Pt[0]-at)?Et:Pt),rt=[2,5,8,11].includes(e),st=[1,4,7,10].includes(e),mt=[.45,.27,.52,.41,.17,.52,.49,.18,.55,.38,.19,.51][e],[,J,,$]=ot(mt),_t=S+($-S)*.714,lt=rt?c:I;if(L(T,k*J,_t,mt,.029,.053,.246,.013),L(lt,k*(J+.02),_t+.003,mt,.018,.026,.193,.009),st&&e!==4){let[,at,,Et]=ot(.71);L(T,k*at,S+(Et-S)*.714,.71,.035,.05,.195,.012),L(I,k*(at+.02),S+(Et-S)*.714,.71,.018,.021,.156)}let R=[-.86,-.61,-.31,0,.31,.61,.86].map(at=>[k*(ot(at)[1]-.017),S+.087,at]);U(lt,R,.012);let A=rt?.726:-.746,[,z,,Z]=ot(A),et=S+(Z-S)*.52;L(c,k*(z-.024),et,A,.055,rt?.245:.134,.18,.014);for(let at=-1;at<=1;at++)L(rt?l:I,k*(z+.009),et+at*(rt?.067:.034),A,.019,.011,.136).rotation.x=rt?-.12:.08;L(N,k*(z+.006),et+.1,A,.012,.018,.081);for(let at of E){let Et=(yt,Vt)=>Array.from({length:33},(Ft,St)=>{let Jt=Math.PI*St/32;return[k*Vt,w+(F+yt)*Math.sin(Jt),at+(F+yt)*Math.cos(Jt)]}),Pt=y?y.flare[at<0?0:1]:g?1.162:p?at<0?1.109:1.14:at<0?1.085:1.11;kt(t,T,[Et(.012,.76),Et(0,Pt-.02)]);let ft=[Et(-.003,Pt-.027),Et(.012,Pt),Et(g?.071:.028,Pt-.008),Et(g?.104:.046,Pt-.093)];for(let yt of ft){let[Vt,,Ft]=yt[0],St=yt.at(-1);yt.unshift([Vt-k*.028,S,Ft+.036]),yt.push([Vt-k*.028,S,St[2]-.036])}if(kt(t,g?r:n,ft),g)for(let yt of[-1,1])L(T,k*1.058,.335,at+yt*.54,.206,.27,.062,.019)}if(y)continue;let q=g?1.258:p?.799:.973,vt=g?-.614:p?-.38:-.579;if(G(r,[k*(p?.625:.841),q-.093,vt+.046],[k*1.072,q,vt],.03),L(r,k*1.1,q,vt,.241,.119,.162,.055),L(g?C:p?c:n,k*1.1,q+.032,vt-.016,.245,.081,.16,.04),L(s,k*1.1,q+.003,vt+.083,.197,.075,.014,.007),L(D[k>0?1:0],k*1.105,q-.008,vt-.084,.16,.014,.01),L(c,k*(g?1.055:1.005),S+.039,0,g?.19:.119,.096,g?1.956:2.025,.03),L(p?C:g?l:n,k*(g?1.104:1.058),S+.073,0,.028,.018,1.913,.008),!p)for(let at of g?[-.135,.582]:[.413])L(c,k*(g?1.002:.975),g?1.064:.758,at,.043,.032,.141,.012)}G_(i,g,p,w,E);let Ot=(k,ot,rt,st,mt=.018)=>{let J=(_t,lt)=>[k*_t,lt,Y(_t,ot)+Math.sign(ot)*mt],$=Ce(st,4);kt(t,rt,$.map(([_t,lt,R])=>[J(_t,lt),J(_t,R)]))},Rt=(k,ot,rt,st,mt,J=.035)=>U(rt,st.map(([$,_t])=>[k*$,_t,Y($,ot)+Math.sign(ot)*J]),mt),Zt={head:g?[.809,.935,-2.486,.89,.32]:p?[.876,.557,-2.141,.71,.31]:[.789,.551,-2.269,.864,.29],tail:g?[.887,.863,2.39,.62,.76]:p?[.729,.653,2.24,1.08,.32]:[.681,.747,2.22,.99,.3],pipe:g?[.799,.333,2.53,.51,.44]:p?[.11,.516,2.37,.51,.47]:[.711,.31,2.277,.73,.47],strength:.31,indicate(k,ot){D.forEach((rt,st)=>rt.color.set(k*ti[st]>.4&&ot<.45?16753180:3741459))}};y&&(Object.assign(Zt,y.optics),Kd({...i,rows:ht,black:T,chrome:I,lamps:D,b:L,line:U,tube:G,facet:Ot,trace:Rt,base:S,front:v,rear:b,zAt:Y,axles:E}));for(let k of ti){let ot=D[k>0?1:0];if(!y){if(g){Ot(k,v,r,[[0,.597,1.046],[.586,.6,1.044],[.721,.718,1.042],[.971,.747,1.024],[1.013,.84,.959]],.036);for(let J=0;J<6;J++)L(c,k*.281,.677+J*.057,-2.538,.569,.025,.027,.008);L(T,.806*k,.89,-2.516,.405,.269,.076,.038),Rt(k,v,u,[[.66,.958],[.795,.971],[.956,.971]],.017,.113),Rt(k,v,u,[[.677,.873],[.731,.819],[.928,.824],[.958,.868]],.016,.116),L(ot,.805*k,.763,-2.56,.245,.018,.014),L(r,k*.883,.843,2.36,.213,.591,.096,.044);for(let J=0;J<4;J++)L(m,k*.882,.646+J*.132,2.418,.133,.086,.02,.01);L(ot,k*.883,1.116,2.416,.146,.042,.018,.009),L(T,k*.876,1.249,1.543,.124,.126,1.573,.036),G(c,[k*.798,1.235,.913],[k*.798,1.691,.902],.057),G(c,[k*.798,1.691,.902],[k*.798,1.25,1.655],.058);for(let J of[-2.521,2.465])L(T,k*.802,.495,J,.513,.217,.187,.053),Wt(t,new Ue(.067,.022,8,18),C,k*.574,.454,J+Math.sign(J)*.132);for(let J=0;J<4;J++)L(N,k*(.073+J*.149),1.842,-.686,.115,.065,.035,.014);for(let J=0;J<4;J++)L(c,k*(.395+J*.052),1.178,-1.566,.031,.025,.618,.011);U(C,[[k*.188,1.188,1.034],[k*.188,1.44,1.149],[k*.188,1.464,1.591],[k*.188,1.44,1.964],[k*.188,1.187,2.13]],.024),L(I,k*.188,1.44,1.93,.063,.028,.099,.008),L(r,k*.972,.269,2.041,.274,.295,.049,.014),G(c,[k*.805,1.637,.808],[k*.847,1.191,.803],.054);for(let J=0;J<3;J++)L(c,k*.756,.516+J*.039,-2.621,.251,.021,.023,.01)}else if(p){let J=Ce([[-2.389,.047,.329,.286],[-2.241,.142,.404,.336],[-1.934,.264,.5,.415],[-1.408,.344,.556,.511],[-1.081,.339,.576,.547]],5);kt(t,c,J.map(([R,A,z,Z])=>[[0,z,R],[k*A*.69,z-.005,R],[k*A,Z,R]])),x[1]||U(C,J.map(([R,A,z])=>[k*.94*A,z+.004,R]),.011,20);let $=Ce([[.731,.446,.531],[.788,.358,.601],[.894,.287,.64],[.973,.286,.563],[1.003,.343,.411]],5);kt(t,T,$.map(([R,A,z])=>[[k*R,A,-2.284+.41*(R-.761)],[k*R,z,-2.202+.36*(R-.761)]]));for(let R=0;R<3;R++){let A=-2.235+R*.015;L(u,k*.867,.454+R*.078,A,.154,.022,.021,.01)}L(ot,k*.871,.406,-2.247,.134,.014,.022),Ot(k,v,T,[[0,.122,.267],[.226,.116,.26],[.517,.147,.217],[.563,.192,.201]]);let _t=Ce([[.506,.155,.183],[.751,.123,.296],[.947,.142,.313],[1.036,.182,.227]],4);kt(t,T,_t.map(([R,A,z])=>[[k*R,A,-2.444+.498*(R-.49)],[k*R,z,-2.388+.461*(R-.49)]])),U(c,[[k*.5,.134,-2.421],[k*.824,.126,-2.292],[k*1.042,.165,-2.186],[k*1.079,.254,-1.961]],.036),U(C,[[0,.107,-2.487],[k*.642,.114,-2.413],[k*1.056,.119,-2.218],[k*1.091,.185,-1.844]],.013);for(let R=0;R<5;R++)L(c,k*.875,.871-R*.009,-1.433+R*.069,.212,.021,.034,.008);let lt=Ce([[-.51,.935,.24,.258],[.014,.974,.208,.432],[.591,1.039,.205,.675],[.866,1.077,.26,.731],[.969,1.09,.361,.588]],4);kt(t,T,lt.map(([R,A,z,Z])=>[[k*A,z,R],[k*(A+.019),Z,R]])),U(n,lt.map(([R,A,z,Z])=>[k*(A+.019),Z,R]),.029),U(c,[[k*.531,1.041,.294],[k*.615,.921,.864],[k*.728,.864,1.432],[k*.841,.837,1.981]],.047),Ot(k,b,T,[[0,.332,.72],[.413,.314,.701],[.772,.36,.765],[.993,.439,.7],[1.018,.594,.639]],.042);for(let R of[.577,.637])Rt(k,b,m,[[.384,R-.047],[.552,R+.021],[.78,R+.055],[.918,R+.021],[.978,R-.036]],.014,.068);Rt(k,b,ot,[[.767,.53],[.883,.512],[.959,.482]],.013,.072);for(let R=0;R<4;R++)L(r,k*(.191+R*.22),.217,2.19,.039,.336,.469,.019).rotation.x=-.16;Rt(k,b,C,[[0,.087],[.473,.087],[.796,.12],[1.03,.306]],.013,.197)}else{Ot(k,v,T,[[.035,.17,.232],[.123,.164,.378],[.272,.167,.448],[.551,.169,.448],[.672,.176,.392],[.714,.192,.253]],.034);for(let $=0;$<11;$++){let _t=.13+$*.047,lt=.177+Math.sin($*.3)*.074;L(c,k*_t,.185+lt/2,Y(_t,v)-.041,.011,lt,.016)}for(let $ of[.218,.267,.316,.365])Rt(k,v,c,[[.13,$],[.368,$],[.622,$]],.006,.048);Ot(k,v,r,[[.744,.196,.227],[.812,.205,.366],[.881,.246,.427],[.938,.278,.304]],.019);let J=Ce([[.494,.51,-2.316,.004],[.664,.541,-2.279,.066],[.855,.572,-2.227,.083],[.938,.627,-2.134,.052],[.964,.697,-2.029,.004]],5);kt(t,T,J.map(([$,_t,lt,R])=>[[k*$,_t-R*.61,lt],[k*$,_t,lt-.016],[k*$,_t+R*.77,lt+.044],[k*$,_t+R,lt+.093]]));for(let $ of[.718,.826]){let _t=$<.8?-2.29:-2.259,lt=$<.8?.557:.58;G(I,[k*$,lt,_t+.052],[k*$,lt,_t],.04,16),G(u,[k*$,lt,_t],[k*$,lt,_t-.004],.024,16)}U(u,J.map(([$,_t,lt,R])=>[k*$,_t-R*.565,lt-.008]),.011),U(ot,[[k*.879,.548,-2.23],[k*.938,.598,-2.156],[k*.966,.67,-2.076]],.012),Ot(k,b,r,[[.291,.767,.774],[.535,.692,.796],[.812,.685,.815],[.965,.764,.821],[.981,.799,.806]],.027),Rt(k,b,m,[[.327,.752],[.543,.706],[.804,.705],[.949,.768]],.012,.043);for(let $=0;$<3;$++){let _t=.579+$*.101;Rt(k,b,m,[[_t,.727],[_t+.032,.75],[_t+.055,.792]],.015,.047)}Rt(k,b,ot,[[.704,.656],[.829,.67],[.941,.709]],.012,.049),Ot(k,b,r,[[0,.128,.401],[.321,.128,.425],[.639,.148,.47],[.861,.176,.419],[.938,.219,.311]],.023);for(let $=0;$<3;$++)L(c,k*(.067+$*.141),.19,2.204,.024,.169,.246,.011).rotation.x=-.22;U(n,[[0,1.007,2.212],[k*.445,1.005,2.187],[k*.733,.975,2.157],[k*.898,.917,2.103]],.022)}let[rt,st,mt]=Zt.pipe;for(let[J,$,_t]of[[I,g?.063:.099,.011],[T,g?.051:.082,.019]]){let lt=G(J,[k*rt,st,mt-(p?.289:.175)],[k*rt,st,mt-.054+_t],$,28);lt.scale.x=p||g?1:1.34}}if(M===1)for(let rt of[v,b]){let st=rt+Math.sign(rt)*(g?.195:.102),mt=k*.386,J=S+.124;G(T,[mt,J,rt-.15*Math.sign(rt)],[mt,J,st],.026),Wt(t,new Ue(.053,.014,6,18),h,mt,J,st)}if(M===2)for(let rt of[.142,.377]){let st=g?.798:p?.303:.392;G(r,[k*rt,st,v+.056],[k*rt,st,v-.152],.104,20),G(u,[k*rt,st,v-.152],[k*rt,st,v-.161],.082,20)}if(M===4){for(let rt of[-.75,.75])L(c,k*1.039,S+.085,rt,.043,.169,.411,.018).rotation.x=rt*.33;L(h,k*1.04,S+.009,0,.045,.046,1.913,.015)}if(M===5){let rt=S+.108;L(r,k*.651,rt,v-.008,.377,.137,.179,.04);for(let st=-1;st<=1;st++)L(u,k*.651+st*.106,rt,v-.102,.083,.072,.017,.008)}if(M===3)for(let rt=0;rt<3;rt++)L(c,k*(.977+rt*.021),S+.08+rt*.072,v+.316,.225,.028,.462,.012).rotation.x=-.165}if(g){L(xt,0,1.759,.069,1.681,.088,1.412,.044),L(r,0,1.828,-.594,1.311,.132,.153,.044),L(T,0,1.175,1.567,1.796,.075,1.528,.018),L(n,0,1.197,2.363,1.786,.098,.149,.032),L(r,0,1.041,2.442,.384,.084,.036,.014),L(m,0,1.687,.789,.398,.036,.051,.016),G(c,[-.806,1.69,.9],[.806,1.69,.9],.056);for(let k=-5;k<=5;k++)L(r,k*.14,1.211,1.57,.048,.037,1.375,.012);G(o,[0,1.207,1.586],[0,1.442,1.586],.437,40),G(a,[0,1.438,1.586],[0,1.448,1.586],.243,32),G(T,[0,1.447,1.586],[0,1.452,1.586],.193,32);for(let k=0;k<32;k++){let ot=k*To/32;L(o,.417*Math.cos(ot),1.333,1.586+.417*Math.sin(ot),.075,.225,.048).rotation.y=-ot}for(let k of[-2.522,2.436]){L(r,0,.493,k,1.959,.211,.157,.036),L(l,0,.391,k+Math.sign(k)*.067,.859,.209,.086,.031);for(let ot=-2;ot<=2;ot++)L(T,.123*ot,.379,k+Math.sign(k)*.114,.067,.087,.019,.007)}}else{for(let k of[v,b]){let ot=Array.from({length:37},(rt,st)=>{let mt=(st-18)*.056,J=mt*mt,$=Math.sign(k),_t=k+$*(.072-J*((p||e===2)&&k<0?.269:.175)-.209*J**6),lt=S-.031+J**3*.046;return[[mt,lt,_t-$*.325],[mt,lt,_t],[mt,lt+.013,_t+$*.008],[mt,lt+.045,_t],[mt,lt+.056,_t-$*.281]]});kt(t,c,ot,!0)}if(p){for(let k=0;k<8;k++)L(c,0,.833-k*.012,1.18+k*.117,.846,.038,.087,.016).rotation.x=.196;L(T,0,.263,2.251,1.584,.261,.141,.049)}}if(!y&&(f||p)){let k=f>=2||!f&&p,ot=g?1.246:p?.827:1.006,rt=ot+(k?p?.363:.265:.021),st=b-.148;if(k)for(let mt of ti)U(c,[[mt*.633,ot-.165,st+.03],[mt*.587,rt-.209,st-.055],[mt*.547,rt,st]],.043),L(r,mt*1.04,rt+.011,st,.038,f===3?.245:.141,.396,.017).rotation.x=-.1;for(let mt=0;mt<(f===3?2:1);mt++){let J=Array.from({length:21},($,_t)=>{let lt=(_t-10)*(k?.105:.088),R=rt+.043*lt*lt+.105*mt,A=st-.113*lt*lt;return[[lt,R,A-.156],[lt,R+.022,A-.112],[lt,R+.039,A+.145],[lt,R+.009,A+.158],[lt,R-.017,A-.092],[lt,R,A-.156]]});kt(t,c,J,!0)}}let X=e===2||p,j=X?.32:.462,ut=X?-.538:0,Tt=[.537,.724,.481,.468,.831,.476,.662,.586,.321,.483,.711,.548][e],wt=Y(ut,b)+(X?.088:.037);L(c,ut,Tt,wt-.038,j+.053,.148,.102,.021),L(I,ut,Tt,wt+.014,j,.119,.006),L(T,ut,Tt,wt+.019,j-.012,.106,.006);for(let k=0;k<3;k++)L(k===2?I:h,ut-.102+.026*k,Tt,wt+.026,.018,.071,.008).rotation.z=-.32;let Kt=["07","24","38","46","55","91","68","32","86","17","63","99"][e],De=["abcdef","bc","abdeg","abcdg","bcfg","acdfg","acdefg","abc","abcdefg","abcdfg"];for(let k=0;k<2;k++){let ot=ut+.004+k*.072;for(let rt of De[Kt[k]]){let st="abcdefg".indexOf(rt),mt=st===0||st===3||st===6,J=[0,1,1,0,-1,-1,0][st]*.022,$=[2,1,-1,-2,-1,1,0][st]*.018;L(u,ot+J+$*.12,Tt+$,wt+.026,mt?.05:.012,mt?.011:.036,.005)}}let B=_.at(-1)[2]-.055;L(c,0,B,b+.015,.352,.044,.042,.008);for(let k=-5;k<=5;k++)L(m,k*.029,B,b+.04,.025,.017,.008);return Zt}function Qd(i,t,e,n,s=0){let r=n===1&&!s,o=s===1||!s&&[2,3,4,7,8,9,11].includes(n),a=r?"vec3(.94,.97,1.)":n===5&&!s?"vec3(.0,.47,.50)":["vec3(.009,.013,.021)","vec3(0.)","vec3(.93,.95,1.)","vec3(1.,.19,.012)","vec3(.014,.69,.86)","vec3(.94,.016,.031)","vec3(.98,.60,.048)","vec3(.96,.94,.84)","vec3(.22,1.,.69)","vec3(1.,.37,.009)","vec3(.84,.97,1.)"][s];i.onBeforeCompile=l=>{hr(l,t),l.uniforms.scenery={value:t},l.vertexShader=`varying vec3 chassis;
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
    outgoingLight=vec3(.004,.009,.017)+reflected*(.34+angle*.53);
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
  #include <opaque_fragment>`)},i.customProgramCacheKey=()=>e?"gp-glass":"gp-lacquer-"+n+"-"+s}var Uh;function H_(i){if(!Uh){let s=function(r,o,a,l,c,h){n.filter="blur("+h+"px)",n.fillStyle="rgba(3,6,13,"+c+")",n.beginPath(),n.roundRect(r-a/2,o-l/2,a,l,a*.21),n.fill()},e=document.createElement("canvas");e.width=256,e.height=512;let n=e.getContext("2d");s(128,256,148,342,.68,13),s(128,256,147,343,.91,4);for(let r of[52,204])for(let o of[149,363])s(r,o,28,46,.99,3);Uh=new Xe(e)}let t=new se({map:Uh,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2});Wt(i,new Me(3.3,6.6),t,0,.033,0).rotation.x=-Math.PI/2}function t0(i,t,e,n=[0,0,0,0,0,0]){let s=new ne,r=new ne,o=[];s.add(r);let[a,l,,c]=n,h=(D,L=.45,U=.12)=>new je({color:D,roughness:L,metalness:U,side:ce}),u=new ao({color:ci[t],roughness:.185,metalness:.55,clearcoat:.96,clearcoatRoughness:.088,side:ce}),m=h(595487,.095,.54),d=h(1054241),x=h(921620,.91),g=h([12897493,4277842,14190160,16764231,14409963,7653887,14559302,2023588,16750190,16252159,15314262,1513249][a],.2,.67),p=h(5727339,.5,.6);Qd(u,e,!1,i,l),Qd(m,e,!0,i);let f=h(1514529,.26,.49),M=h(14651443,.34,.45),y=new se({color:[15400959,3464191,16757015,13597951,6684606,16742307,16774239,16750960,10205439][c]}),_=new se({color:16721208});a||g.color.set([7897228,16448250,4539204,13867617,11893057,4542814,12832466,2634561,14733207,14267776,2238261,14542831][i]),i===1&&!a&&(g.metalness=.21);let v=jd({body:r,root:s,wheels:o,index:i,enamel:u,glass:m,trim:d,tyre:x,rim:g,disc:p,lip:f,brass:M,led:y,red:_,mat:h,kit:n}),[b,w,E,S,T]=[[.711,.31,2.247,.095,1.34],[.094,.311,2.07,.074,1],[.111,.481,2.517,.09,1],[.702,.259,2.163,.067,1.64],[.799,.333,2.5,.061,1],[.11,.516,2.34,.095,1],[.693,.301,2.39,.084,1],[.687,.366,2.35,.084,1],[.141,.433,2.49,.084,1],[.663,.279,2.448,.084,1],[.714,.381,2.27,.084,1],[.33,.345,2.547,.084,1]][i];for(let D of[-1,1]){for(let[G,F,Y]of[[p,S,0],[f,S*.82,.004]])Wt(r,new Ue(F,.006,6,32),G,D*b,w,E+Y).scale.x=T;let L=[.36,.43,.52,.39,.42,.46,.36,.35,.54,.34,.431,.535][i],U=i===4?.265:.142;for(let G of[L,L+.122]){let F=tt(r,f,D*G,U,E-.395,.026,.109,.66,.01);F.rotation.x=-.13,tt(r,p,D*G,U-.011,E-.068,.028,.088,.013).rotation.x=-.13}}nn(r);let I=Yd(r,u,m,f,p,o);H_(s),s.traverse(D=>{D.isMesh&&!D.material.transparent&&(D.receiveShadow=!0)});let C=i===11&&!n[2]?new ne:null;if(C){r.add(C),C.position.set(0,.826,2.18),tt(C,f,0,.035,.123,1.873,.052,.304,.021),tt(C,_,0,.045,.282,.721,.014,.012);for(let D of[-1,1])tt(C,f,D*.9,.075,.12,.028,.102,.309,.01)}let N=W_(r,v,y.color);return{root:s,body:r,wheels:o,red:_,finish(D,L){I(D,L),C&&(C.rotation.x=-Math.min(1,D.v/38)*(.135+(D.brake?.787:0)))},lightColor:y.color,glow(D,L,U,G,F=0){N(D,L,F),v.indicate(U,G)}}}var Nh;function W_(i,t,e){if(!Nh){let a=document.createElement("canvas");a.width=a.height=96;let l=a.getContext("2d"),c=l.createRadialGradient(48,48,0,48,48,48);for(let[h,u]of[[0,1],[.12,.75],[.34,.28],[.7,.065],[1,0]])c.addColorStop(h,"rgba(255,255,255,"+u+")");l.fillStyle=c,l.fillRect(0,0,96,96),Nh=new Xe(a)}let n=(a,l)=>new Js({map:Nh,color:a,opacity:l,transparent:!0,blending:Mi,depthWrite:!1}),s=n(e,t.strength),r=n(16717320,.47),o=n(6744831,0);for(let a of[-1,1])for(let[l,c,h,u,m,d]of[[s,...t.head],[r,...t.tail],[o,...t.pipe]]){let x=new $r(l);x.position.set(c*a,h,u),x.scale.set(m,d,1),i.add(x)}return(a,l,c)=>{s.opacity=t.strength+.34*c,r.opacity=a?1:.44+.28*c,o.opacity=l>0?.96:0}}var ms=[126],Xn=i=>i%2?1:-1,X_=[[[350,399],[788,844]],[[430,527],[1086,1160]],[[312,422],[658,802],[1172,1332]],[[539,698],[1190,1341],[1665,1730]]],q_=[[48,217],[938,1102]];function qc(i,t,e){let n=e?.scene==="span"?q_:e?.gaps??X_[t],s=Math.min(...n.map(([r,o])=>Math.max(r-i,i-o)));return cs.smoothstep(s,-12,29)}function ei(i,t,e){return qc(i,t,e)*([1.85,3.1,.85,.48][t]+[.66,1.3,.45,.08][t]*Math.sin(i/zt*Math.round(zt*.0075)*2*Math.PI))}function e0(i,t,e,n,s){let r=Xn(n),o=new Map;function a(h){let u=2*Math.PI*h/zt,m=ei(h,n,s),d=qc(h,n,s),x=.68*Math.sin(39*u)+.28*Math.cos(75*u),g=(v,b)=>e(h,r*v,b),p=11.9+x,f=[e(h,-r*8.12,-.06),e(h,-r*7.34,-.016),g(7.34,-.016),g(8.12,-.06),g(p,-.21),g(p+.17,m),g(14,m-.04)],M=gs(h,n),y=([6,10,21,0][n]+[3,6,12,0][n]*Math.sin(u*5)+(n===3?.3:2.35)*Math.sin(17*u)+1.1*Math.cos(58*u)+x)*d;for(let v=1;v<=7;v++){let b=.49*Math.sin(117*u+v)+.82*Math.sin(u*39+v*.3),w=[0,.09,.24,.29,.56,.61,.94,1][v];f.push(g(14+v*1.28+b,m-.04+w*y*(M+(1-M)*cs.smoothstep(v,5,7))+b*.5))}let _=f.at(-1).y-e(h).y;for(let v=1;v<=4;v++){let b=_-(_+e(h).y+6)*[0,.17,.52,.79,1][v];f.push(g(22.9+v*1.14+1.04*Math.sin(u*36+v)+x,b+Math.sin(77*u+v)*.92))}if(d<1)for(let v=4;v<f.length;v++){let b=g(8.11+(v-4)*.067,-1.65);b.y=Math.min(b.y,-5.3),f[v].lerp(b,1-d)}return f}function l(h,u,m,d,x,g,p,f,M,y){o.has(h)||o.set(h,{pos:[],uv:[]});let{pos:_,uv:v}=o.get(h);for(let b of[u,m,d,m,x,d])_.push(b.x,b.y,b.z);if(y)for(let b of[u,m,d,m,x,d])v.push(b===u||b===m?g:p,b.y/y+(b===u||b===d?f:M));else v.push(g,f,g,M,p,f,g,M,p,M,p,f)}let c=a(0);for(let h=0;h<zt;h+=2){let u=a(h+2);for(let m=0;m<c.length-1;m++){if(m===1)continue;let d=m>=6&&n!==3,x=m===4||m>4&&n===3,g=x?"stone":d?n===2?"sandstone":"granite":"ground",p=d?n===2?27:13:x?4:5,f=d?(m-6)*.06:0,M=d?.06:x?.024:.73;l(g,c[m],c[m+1],u[m],u[m+1],h/p,(h+2)/p,f,f+M,d||x?p:0)}c=u}for(let[h,{pos:u,uv:m}]of o){let d=t[h];d.wrapS=d.wrapT=Gs,d.anisotropy=4;let x=new ae;x.setAttribute("position",new $t(u,3)),x.setAttribute("uv",new $t(m,2)),x.computeVertexNormals();let g=new dn({map:d,side:ce,color:h==="ground"?[12571020,12570013,16759698,7829381][n]:16777215});h==="ground"&&(g.onBeforeCompile=f=>{f.fragmentShader=f.fragmentShader.replace("#include <map_fragment>",`
       vec3 grass=texture2D(map,vMapUv).rgb;
       vec3 soil=texture2D(map,vMapUv.yx*2.7+.45).rgb;
       float dry=smoothstep(.015,.26,texture2D(map,vMapUv*.29).r);
       diffuseColor.rgb*=mix(grass,soil,.28)*mix(vec3(.76,.88,.65),vec3(1.22,1.,.88),dry);
      `)}),(h==="granite"||h==="sandstone")&&(g.onBeforeCompile=f=>{f.fragmentShader=f.fragmentShader.replace("#include <map_fragment>",`
        vec2 uvRock=vMapUv;
        float mask=texture2D(map,uvRock*.41+.17).r;
        vec3 fine=texture2D(map,uvRock*1.13+mask*.09).rgb;
        vec3 coarse=texture2D(map,uvRock*vec2(-.61,.74)+.28).rgb;
        diffuseColor.rgb*=mix(fine,coarse,clamp(mask*2.4,.07,.77))*(.81+mask*.84);
        `)});let p=Wt(i,x,g);p.castShadow=p.receiveShadow=!0}}var n0=[[44,72,156,246,275,463,567,681,758,889,981,1035,1144],[56,135,265,365,565,736,853,989,1197,1366],[51,82,284,447,537,851,955,1067,1126,1390,1552],[36,64,92,163,261,291,321,373,456,739,817,868,928,958,1037,1138,1164,1368,1440,1470,1543,1631,1755]];function gs(i,t){let e=Math.min(...n0[t].map(n=>Math.min(Math.abs(i-n),zt-Math.abs(i-n))));return cs.smoothstep(e,10,24)}function i0(i,t,e,n,s,r,o){let a=s(2303788),l=s(5847080),c=s(15722452),h=f=>new se({color:f,side:ce}),u=h(16186111),m=h(16762232),d=[],x=r[["villa","lodge","workshop","warehouse"][e]];x.anisotropy=8;function g(f,M,y,_,v,b=e){let w=new ne;w.position.copy(f),w.rotation.y=M,w.updateMatrix();let E=new Rn(y,_,v);E.translate(0,_/2,0),E.applyMatrix4(w.matrix),d.push(E);let S=[s(10044712),s(5328716),s(7879463),a][b];if(tt(w,s(7234392),0,-1.36,0,y+.3,2.76,v+.32),tt(w,a,0,_,0,y+.53,.26,v+.72),b<2){let C=b===1?.46:.22,N=y/2*Math.tan(C),D=new ae().setFromPoints([Mt(-y/2,_,0),Mt(0,_+N,0),Mt(y/2,_,0)]);D.computeVertexNormals();for(let L of[-1,1])Wt(w,D.clone(),b?l:c,0,0,L*v/2),tt(w,S,L*y*.25,_+N*.5,0,(y*.5+1.2)/Math.cos(C),.32,v+1.5).rotation.z=-L*C,tt(w,b?l:c,L*y*.25,_+N*.5,v/2+.76,(y*.5+1.2)/Math.cos(C),.22,.16).rotation.z=-L*C;tt(w,s(7955541),-y*.29,_+N*.5,0,.92,N+1.6,.93)}let T=b===2?_*.68:_*.49,I=[c,l,a,a][b];tt(w,I,0,T,v/2+.56,y+.6,.21,1.43);for(let C=0;C<=4;C++){let N=(C/4-.5)*y;tt(w,I,N,T/2,v/2+1,.18,T,.18),b===3&&tt(w,m,N,T*.69,v/2+1.12,.21,.47,.16)}if(b<2){for(let C=-9;C<=9;C++)tt(w,I,y*C/19,T+.52,v/2+1.21,.069,1.01,.07);for(let C=-1;C<=1;C++){let N=tt(w,b===0?c:l,C*y*.329,_*.88,v/2+.51,y*.276,.11,1.08);N.rotation.x=.23}}else for(let C=-2;C<=2;C++)tt(w,b===3?m:a,C*y*.219,T-.25,v/2+1.17,1.28,.072,.32);if(b<2)for(let C of[.41,.97])tt(w,a,0,T+C,v/2+1.23,y,.063,.07);b===3&&tt(w,m,0,_-.27,v/2+.1,y,.072,.1),Cd(w,b,y,_,v,T,s,m,u,o);for(let C of[...w.children])C.applyMatrix4(w.matrix),t.add(C)}for(let f of n0[e]){if(Qn(o,f,12))continue;let M=Xn(e),y=n(f,-M).sub(n(f)),_=n(f,M*(18.25+Math.cos(f)*.68),ei(f,e,o)-.13);if(g(_,Math.atan2(y.x,y.z),[17,13,20,21][e]+2*Math.sin(f),[8,7,6,10][e]+Math.sin(f*3),8.5+Math.sin(f*1.6)),f%3!==0){let v=n(f+3,M*23,ei(f,e,o)+[3.7,3,1,6.7][e]);g(v,Math.atan2(y.x,y.z)+.16*Math.cos(f),[13,10,12,15][e],e===3?10+5*Math.sin(f):4.9,6.6)}}if(e===0&&o?.biome==null)for(let f of ms){let M=n(f-7,34,.33);g(M,f*.31,7.2,3.9,5)}let p=Wt(i,Gc(d),e===3?new se({map:x}):new dn({map:x,emissive:2369322,emissiveMap:x}));if(p.castShadow=p.receiveShadow=!0,o?.biome!=null&&qd(t,o.scene,n,s),e===1&&o?.biome==null){let f=[];for(let M of[115,365,739,1015,1355]){let y=n(M-27,-39,14),_=n(M+11,14,22);for(let v of[y,_])te(t,a,Mt(v.x,-5,v.z),v,.41,8,.23),tt(t,a,v.x,v.y,v.z,1,1,5);for(let v of[-2,2]){let b=y.clone().add(Mt(0,0,v)),w=_.clone().add(Mt(0,0,v));te(t,a,b,w,.048,5),f.push({at:E=>b.clone().lerp(w,E),heading:Math.atan2(b.z-w.z,w.x-b.x)})}}Wc(t,f,s)}if(e===3){let f=s(5265510),M=[];for(let w=0;w<zt;w+=20){if(Qn(o,w))continue;let E=w%40===0,S=E?-7.99:8.14,T=n(w,S,-.23),I=n(w,S,E?9.3:5.2);te(t,f,T,I,.126,8,.081),M.push([I,E]);let C=new ne;C.position.copy(I);let N=n(w-1).sub(n(w));if(C.rotation.y=Math.atan2(N.x,N.z)+(E?.63:-.8),C.rotation.x=.37,E){tt(C,a,0,0,0,1.96,1.23,.19);for(let D=-2;D<3;D++)for(let L=-1;L<2;L++)tt(C,u,D*.38,L*.39,.109,.315,.323,.06)}else tt(C,f,0,0,0,.62,.14,.59),tt(C,m,0,-.3,0,.39,.57,.38);C.updateMatrix();for(let D of[...C.children])D.applyMatrix4(C.matrix),t.add(D)}let y=new tn({transparent:!0,depthWrite:!1,blending:Mi,vertexShader:`varying vec2 offset;varying vec3 tint;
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
      }`}),_=new an(new Me,y,M.length);M.forEach(([w,E],S)=>{_.setMatrixAt(S,new re().makeScale(E?9:5,1,1).setPosition(w)),_.setColorAt(S,new Ut(E?13098239:16759915))}),i.add(_);let v=n(162,0,12),b=(w,E,S=0)=>v.clone().add(Mt(w,E,S));tt(t,f,...v.toArray(),527,2,12);for(let w of[-5.7,5.7]){te(t,u,b(-263,1,w),b(263,1,w),.13);for(let E of[-72,52,180,-199]){let S=b(E,39,w*.28);te(t,c,b(E,0,w),S,1.71,8,.74),te(t,u,b(E,0,w+Math.sign(w)*1.47),S,.19,6),te(t,f,b(E,-31,w),b(E,-.75,w),2.12);for(let T=1;T<=8;T++)for(let I of[-1,1])te(t,u,b(E,21+2*T,w*.33),b(E+I*(7+7*T),1,w),.086,4)}}}}function Y_(i){let t=[],e=[],n=(o,a,l,c)=>[a*Math.cos(o)-c*Math.sin(o),l,a*Math.sin(o)+c*Math.cos(o)];function s(o,a,l,c){for(let h of[o,a,l]){t.push(...h);let u=(.39+.85*h[1])*c;e.push(u,u,u*.89)}}for(let o=0;o<(i?36:22);o++){let a=o*2.39996,l=Math.sqrt((o+.5)/(i?36:22)),c=.98-.48*l+.21*Math.sin(a*4),h=i?.075:.028,u=n(a,l*.27,0,0),m=n(a,l*.56,c*.67,h),d=n(a,l*.52,c*.71,0),x=n(a,l*.56,c*.67,-h),g=n(a,l*.94,c,0);s(u,m,d,.84),s(u,d,x,1.11),s(d,m,g,.98),s(d,g,x,1.23)}let r=new ae;return r.setAttribute("position",new $t(t,3)),r.setAttribute("color",new $t(e,3)),r.computeVertexNormals(),r}function Yc(i,t,e){let n=i.onBeforeCompile,s=i.customProgramCacheKey();i.customProgramCacheKey=()=>s+"-gust-"+e,i.onBeforeCompile=function(r,o){n.call(this,r,o),r.uniforms.gust=t,r.vertexShader=`uniform float gust;
`+r.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   float phase=dot(instanceMatrix[3].xz,vec2(.24,.087));
   float tipWeight=${e<.1?"pow(clamp(position.y+.5,0.,1.),2.)":"position.y*position.y"};
   transformed.x+=${e.toFixed(3)}*tipWeight*(sin(phase+gust*1.74)+.37*sin(gust*3.73+phase*2.));
   `)}}function s0(i,t,e,n,s){let r=[],o=[],a=[[9020738,5797684,10008151],[10130734,7967319,11501864],[13935445,9663545,9998413],[3302994,3561539,4549462]][e];for(let l=0;l<zt;l+=2){if(Qn(n,l)||ei(l,e,n)<.39)continue;let c=Math.sin(l*.173)+.42*Math.cos(l*3.7);if(!(c<-.67))for(let h=0;h<3;h++){let u=l*1.761+h*2.38,m=h===2,d=(m?.97:.57)+.24*c+.14*Math.sin(u),x=Xn(e)*((m?9.85:8.84)+.3*Math.sin(u*3)),g=new re().makeRotationY(u);g.scale(new O(d*(m?.95:.72),d*1.32,d*.76)),g.setPosition(t(l+h*.68,x,-.11)),(m?o:r).push([g,new Ut(a[(l+h)%3]).multiplyScalar(.83+.21*Math.cos(u))])}}for(let l of[r,o]){if(!l.length)continue;let c=new dn({vertexColors:!0,side:ce});Yc(c,s,.175);let h=new an(Y_(l===o),c,l.length);l.forEach(([u,m],d)=>{h.setMatrixAt(d,u),h.setColorAt(d,m)}),h.name=l===o?"Roadside shrubs":"Grass",h.receiveShadow=!0,i.add(h)}}function r0(i,t,e,n,s){let r=[],o=[],a=[[16765826,16744814,16774111],[16036163,16046712,14970171],[16113303,14981192,15188858],[12298476,7570877,8435136]][e];function l(d,x,g,p){r.push(...d,...x,...g);for(let f of[.65,1,.86])o.push(...new Ut(p).multiplyScalar(f).toArray())}for(let d=0;d<10;d++){let x=.75*Math.cos(2.4*d),g=.52*Math.sin(3.8*d),p=.56+.36*Math.sin(d*1.3)**2,f=[x,p,g],M=[x+.18,p*.78,g+.05];l([x-.02,0,g],[x+.025,0,g],f,5862203),l([x,p*.34,g],M,[x+.06,p*.52,g+.04],9019461);let y=(_,v,b)=>[x+Math.cos(_)*v,p+b,g+Math.sin(_)*v];for(let _=0;_<5;_++){let v=_*1.257+d;l(f,y(v,.087,.03),y(v+.91,.102,.058),a[d%3]),l(f,y(v+.91,.102,.058),y(v+.35,.069,.096),a[(d+1)%3])}}let c=new ae;c.setAttribute("position",new $t(r,3)),c.setAttribute("color",new $t(o,3)),c.computeVertexNormals();let h=new dn({side:ce,vertexColors:!0});Yc(h,s,.14);let u=[];for(let d=7;d<zt-3;d+=4)if(!(Qn(n,d)||ei(d,e,n)<.45||Math.sin(.172*d)+Math.cos(.059*d)<(e===2?.56:0)))for(let x=0;x<3;x++){let g=d*1.237+x*1.72,p=new re().makeRotationY(g);p.scale(new O(.82,1.16+.28*Math.sin(g),.76)),p.setPosition(t(d+x*1.18,Xn(e)*(9.35+.64*Math.cos(g)),-.14)),u.push(p)}if(!u.length){c.dispose(),h.dispose();return}let m=new an(c,h,u.length);m.name="Wildflowers",m.receiveShadow=!0,u.forEach((d,x)=>m.setMatrixAt(x,d)),i.add(m)}function o0(i,t,e,n,s,r){let o=[],a=[],l=[],c=Mt(0,1,0),h=Xn(n),u=17475+n,m=()=>(u=Math.imul(1664525,u)+1013904223>>>0)/4294967296,d=(I,C)=>I+m()*(C-I);function x(I,C,N,D,L){I.push([new re().compose(C,D,N),L])}let g=I=>new fn().setFromAxisAngle(c,I);function p(I,C,N){let D=C.clone().sub(I);x(o,I.clone().lerp(C,.5),Mt(N,D.length()+.04,N),new fn().setFromUnitVectors(c,D.normalize()),new Ut(5849397).multiplyScalar(d(.69,1.35)))}function f(I,C,N,D,L){for(let U of[D,D+1.571])x(a,I,Mt(C,N,1),g(U),L)}function M(I,C,N,D){let L=e(I,C,N),U=e(I,0,N).sub(L).normalize(),G=(Y,it=0)=>L.clone().addScaledVector(U,it).addScaledVector(c,Y*D),F=new Ut([13886127,13885899,16766110,10060904][n]).multiplyScalar(d(.58,1.08));if(n===1){p(L,G(.91),.02*D);for(let Y=0;Y<9;Y++){let it=I+Y*2.4,ht=.24+.064*Y,xt=G(ht-.045).addScaledVector(Mt(Math.sin(it),0,Math.cos(it)),Math.min(Math.abs(C)-7.47,D*(.22-.015*Y)));p(G(ht),xt,D*(.007-Y*44e-5)),f(xt,D*(.25-Y*.013),D*.174,it,F.clone().multiplyScalar(.8+.042*Y))}f(G(.5),D*.57,D,m()*3,F)}else{let Y=G(.26,.48);p(L,Y,.037*D);for(let it=0;it<5;it++){let ht=it*2.4+I,xt=Mt(Math.cos(ht),0,Math.sin(ht)),Ot=G(d(.42,.54),.74).addScaledVector(xt,D*.145),Rt=G(d(.54,.73),.93).addScaledVector(xt,D*.255);p(Y,Ot,D*.022),p(Ot,Rt,D*.013);let Zt=Rt.clone().addScaledVector(Mt(-xt.z,.53,xt.x),D*.123);p(Ot,Zt,D*.007),f(Zt,D*.274,D*.192,ht+1.23,F.clone().multiplyScalar(1.21)),f(Rt,D*d(.47,.65),D*d(.42,.62),ht,F.clone().multiplyScalar(d(.79,1.1)))}}s.push([I,C,D*.7,D*.46])}function y(I,C,N){let D=g(m()*6.28);D.multiply(new fn().setFromAxisAngle(Mt(0,0,1),d(-.52,.52))),x(l,I,Mt(C,N,C*d(.64,1.14)),D,new Ut(n===2?16763813:15064528).multiplyScalar(d(.56,1.14)))}for(let I=0;I<zt;I+=4){if(Qn(r,I))continue;let C=ei(I,n,r);if(!(C<.37)&&(n===1?(I%24===0&&gs(I,n)>.42&&M(I,10.9,-.46,d(9,14)),I%12===0&&gs(I,n)>.28&&M(I,22,C+d(-2,0),d(14,21)),I%84===8&&M(I,-8.05,-.68,d(8,13))):(n===0&&I%44===8||n===2&&I%40===0||n===3&&I%40===8)&&M(I,h*d(9.85,10.7),-.25,n===2?d(6,9):d(9.8,13.8)),n!==3&&m()>.26)){let N=d(.35,1.32);y(e(I,h*(9.69+.6*m()),-.27),N,N*d(.6,1.21)),gs(I,n)>.4&&(y(e(I+1,h*14,C-.2),d(1.62,3.12),d(.91,3.3)),y(e(I+2,h*11.68,-.36),d(.62,1.26),d(.72,1.79)))}}if(n===0&&r?.biome==null)for(let I of[...ms,442,878]){let C=e(I,34);for(let N=0;N<48;N++){let D=2.4*N,L=d(7,15.8);y(Mt(C.x+L*Math.cos(D),-3.85,C.z+L*.84*Math.sin(D)),d(2.7,4.4),d(2.1,4.4)+(16-L)*.47)}}function _(I,C,N){let D=new an(C,N,I.length);I.forEach(([L,U],G)=>{D.setMatrixAt(G,L),D.setColorAt(G,U)}),D.castShadow=!0,D.receiveShadow=!0,i.add(D)}let v=new dn;v.onBeforeCompile=I=>{I.vertexShader=`varying vec3 localBark;
`+I.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
localBark=position;`),I.fragmentShader=`varying vec3 localBark;
`+I.fragmentShader.replace("#include <color_fragment>",`
     #include <color_fragment>
     float theta=atan(localBark.x,localBark.z);
     float groove=sin(theta*27.+1.23*sin(localBark.y*15.+theta*3.));
     diffuseColor.rgb*=.86+.17*groove+.088*sin(theta*77.+localBark.y*17.)+.25*localBark.y;
   `)},_(o,new In(.56,1,1,9),v);let b=new Me(1,1,2,3),w=b.attributes.uv,E=[.315,0,.36,.315][n];for(let I=0;I<w.count;I++)w.setY(I,E+(1-E)*w.getY(I));let S=new se({map:t[["plane","fir","juniper","plane"][n]],side:ce,alphaTest:.46,alphaToCoverage:!0});S.onBeforeCompile=I=>{I.fragmentShader=I.fragmentShader.replace("#include <alphatest_fragment>",`
      float feather=smoothstep(.0,.19,(vMapUv.y-${E.toFixed(3)})/(1.-${E.toFixed(3)}));
      vec2 ellipse=vec2(vMapUv.x-.5,(vMapUv.y-(.5+.5*${E.toFixed(3)}))/(1.-${E.toFixed(3)}));
      float edge=length(ellipse)+.11*(.21-diffuseColor.g)+.026*sin(vMapUv.x*62.);
      diffuseColor.a*=feather*${n===1?"1.":"(1.-smoothstep(.4,.55,edge))"};
      diffuseColor.rgb*=.53+.56*smoothstep(.2,.9,vMapUv.y);
      #include <alphatest_fragment>`)};let T=i.userData.gust={value:0};if(Yc(S,T,.022),_(a,b,S),s0(i,e,n,r,T),r0(i,e,n,r,T),l.length){let I=new so(1,1),C=I.attributes.position;for(let N=0;N<C.count;N++){let D=C.getX(N),L=C.getY(N),U=C.getZ(N),G=1+.16*Math.sin(5*D+2*L)*Math.cos(U*8);C.setXYZ(N,D*G,Math.min(.69,L*G),U*G)}I.computeVertexNormals(),_(l,I,new dn({map:t.granite||t.sandstone}))}}async function a0(i,t){let e=[["bay","port","palm","bush","plane","flowers","villa","granite"],["alps","fir","lodge","granite"],["mesa","workshop","juniper","yucca","sandstone"],["night","warehouse","plane"]][i];t?.biome!=null&&e.splice(0,i===0?2:1,t.expanse?"expanse":"horizons"),e.push("track","stone","ground");let n=new lo;return Object.fromEntries(await Promise.all(e.map(async s=>{let r=await n.loadAsync("art/gp-"+s+".webp");return r.colorSpace=Ae,[s,r]})))}function c0(i,t,e){let n=document.createElement("canvas");n.width=4096,n.height=2048;let s=n.getContext("2d"),r=s.createLinearGradient(0,0,0,2048);for(let[d,x]of[[0,"#12356e"],[.27,"#2272c4"],[.5,"#e8fbff"],[.52,"#1783a8"],[.7,"#244561"],[1,"#282936"]])r.addColorStop(d,x);s.fillStyle=e===3?"#100f39":r,s.fillRect(0,0,4096,2048);function o(d,x,g,p,f){let M=document.createElement("canvas");M.width=2144,M.height=p;let y=M.getContext("2d");e===3&&(y.filter="saturate(.52) hue-rotate(-9deg)"),e===2&&(y.filter="saturate(.81)"),y.drawImage(d,0,0,2144,p),y.filter="none",y.globalCompositeOperation="destination-in";let _=y.createLinearGradient(0,0,0,p);for(let[v,b]of[[0,"transparent"],[.105,"black"],[.91,"black"],[1,"transparent"]])_.addColorStop(v,b);if(y.fillStyle=_,y.fillRect(0,0,2144,p),f){let v=y.createLinearGradient(0,0,2144,0);for(let[b,w]of[[0,"transparent"],[.044,"black"],[.956,"black"],[1,"transparent"]])v.addColorStop(b,w);y.fillStyle=v,y.fillRect(0,0,2144,p)}for(let v of[-4096,0,4096])s.drawImage(M,x+v,1024-p*g)}if(t.horizons||t.expanse){let d=(t.expanse??t.horizons).image,x=document.createElement("canvas"),g=[[2,308],[316,307],[630,306],[943,308]][e];x.width=d.width,x.height=g[1];let p=x.getContext("2d");p.drawImage(d,0,g[0],d.width,g[1],0,0,d.width,g[1]);let f=t.expanse?[.832,.85,.847,.66][e]:[.847,.89,.88,.812][e],M=[389,408,423,428][e];o(x,-48,f,M,!1),p.translate(x.width,0),p.scale(-1,1),p.drawImage(d,0,g[0],d.width,g[1],0,0,d.width,g[1]),o(x,2e3,f,M,!0)}else if(e){let d=[null,t.alps,t.mesa,t.night][e].image,x=[0,.7,.706,.64][e],g=document.createElement("canvas");g.width=d.width,g.height=d.height;let p=g.getContext("2d");p.translate(d.width,0),p.scale(-1,1),p.drawImage(d,0,0);let f=[0,424,452,472][e];for(let M of[-390,1658,3706])s.save(),s.translate(M,0),s.scale(.5,1),o(d,-48,x,f,!1),o(g,2e3,x,f,!0),s.restore();e===3&&(s.fillStyle="rgba(3,12,29,.29)",s.fillRect(0,0,4096,2048))}else o(t.port.image,-48,.715,619,!1),o(t.bay.image,2e3,.627,647,!0);let a=new Xe(n);a.colorSpace=Ae;let l=Wt(i,new Gn(610,88,44),new se({side:en,map:a,depthWrite:!1,fog:!1}));l.renderOrder=-100;let c=document.createElement("canvas");c.width=1024,c.height=512;let h=c.getContext("2d");h.drawImage(n,0,0,1024,512);let u=h.createLinearGradient(0,260,0,512);u.addColorStop(0,"#393a41"),u.addColorStop(.21,"#202329"),u.addColorStop(1,"#14161c"),h.fillStyle=u,h.fillRect(0,260,1024,252),h.fillStyle="#fff8da",h.fillRect(0,259,1024,2);let m=new Xe(c);return m.colorSpace=Ae,m.mapping=er,i.environment=m,i.environmentIntensity=e===3?.98:1.52,l}function l0(i,t,e,n){i.wrapS=i.wrapT=ki,i.anisotropy=Math.min(8,t.capabilities.getMaxAnisotropy());let s=new je({map:i,color:[14866384,12960447,12498089,4737876][e],roughness:e===3?.27:.83,metalness:.03,side:ce}),r=Array.from({length:4},()=>new xe);return s.userData.shadows=r.map(()=>new xe),s.userData.beams=r,s.userData.tints=r.map(()=>new Ut),s.customProgramCacheKey=()=>e===3?"night-asphalt":"day-asphalt",s.onBeforeCompile=o=>{o.vertexShader=`attribute float apex; varying float lineX;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
lineX=apex;`),o.fragmentShader=`varying float lineX;
`+o.fragmentShader,hr(o,n),o.uniforms.harbour={value:n},o.uniforms.beams={value:r},o.uniforms.tints={value:s.userData.tints},o.fragmentShader=`uniform float skyTime;uniform sampler2D harbour; uniform vec4 beams[4];uniform vec3 tints[4];
`+o.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
       // Broken highlights from the quay lamps and the lit warehouse frontage.
       float shimmer=clamp(.38+4.5*(grain.r-.065)+1.6*(cloudy-.08),.05,1.);
       if(wet>0. || ${e===3?"true":"false"}){
       float pool=wet*smoothstep(.28,.85,.29*sin(x*3.2+sin(d*1.8))+.36*cos(d*.84+x*1.6)+.53*cloudy+.4*smoothstep(3.8,5.4,abs(x)));
       vec2 rainCell=vec2(x,d)*2.25;
       float splash=fract(skyTime*1.43+fract(sin(dot(floor(rainCell),vec2(23.,19.)))*372.36));
       float ring=exp(-53.*abs(length(fract(rainCell)-.5)-splash*.47))*(1.-splash);
       float ripple=(grain.g-.08)*3.5+wet*.15*sin(x*20.+d*5.);
       ripple=mix(ripple,ring*.19,pool);
       totalEmissiveRadiance+=vec3(.21,.26,.33)*pool*ring;
       vec3 reflected=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
       vec2 skyUv=vec2(fract(atan(reflected.z,-reflected.x)*.159155+1.+ripple*.008),.5+.21*abs(reflected.y)+ripple*.058);
       vec3 city=texture2D(harbour,skyUv,-1.6).rgb;
       totalEmissiveRadiance+=skyGrade(city)*(${e===3?"1.":".34"}+.22*wet)*(.19+.82*shimmer+.35*pool)*(1.-smoothstep(.09,.6,abs(reflected.y)));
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
        float ahead=mod(vMapUv.y-car.y+${zt.toFixed(1)}+30.,${zt.toFixed(1)})-30.;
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
  `),Pd(o,s),Gd(o,s,e)},s}function h0(i,t,e){let n=new se({color:1146780,fog:!1}),s={value:0};n.onBeforeCompile=o=>{hr(o,e),o.uniforms.waveTime=s,o.uniforms.horizonMap={value:e},o.vertexShader=`uniform float waveTime; varying vec3 coast;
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
   `)};let r=Wt(i,new Me(1760,1760,236,236),n,155,-4.65,0);return r.rotation.x=-Math.PI/2,s}function u0(i,t,e,n,s){let r=new Map,o=[];function a(c,h,u,m,d=16777215){r.has(c)||r.set(c,[]),r.get(c).push([h,u,u*m,d])}let l=Xn(n);for(let c=0;c<zt;c+=4){let h=Math.sin(c*71.31),u=Math.cos(c*4.34),m=ei(c,n,s);if(Qn(s,c)||m<.42)continue;let d=gs(c,n),x=(g,p=0)=>e(c,l*g,p);n===0?(c%24===0&&o.push([c,-9.85,9,3.8]),c%24===0&&a("palm",x(9.85),10.6+h*2,.69),u>-.63&&a(h>0?"flowers":"bush",x(9.2+.67*u,-.25),1.67+.74*h,1.91),c%8===0&&a("bush",x(14,m-.58),2.57+h,1.93)):n===1?(u>.15&&d>.72&&a("fir",x(10.3+.92*h,-.29),10+5*h,.58),c%8===0&&d>.64&&a("fir",x(14.4,m-.84),12+u*6,.64,u>.44?16757051:14544363),h>-.21&&d>.34&&a("fir",x(20,m-.3),14+6*h,.61)):n===2?(c%36===0&&d>.3&&a("juniper",x(10.86,-.13),7+h*2,1.24),u>-.83&&a("yucca",x(9.31+.71*u,-.15),1.7+.52*h,1.61),c%12===4&&a("yucca",x(14,m-.18),2+h,1.5)):c%40===28&&a("plane",x(10,.01),10.4+h*2,1.05,c%40===8?8621718:13343069)}if(n===0&&s?.biome==null)for(let c of ms){let h=e(c,34,-7);for(let u=0;u<38;u++){let m=.52+.31*Math.cos(u*7.91),d=-7+(h.y+16.6)*Math.sqrt(1-m*m);a("bush",Mt(h.x+17*m*Math.cos(u*2.4),d-.85,h.z+15*m*Math.sin(u*2.4)),2.5+.7*Math.sin(u),2)}}if(n===1){let c=Array.from({length:zt/3|0},(h,u)=>e(u*3));for(let h=0;h<zt;h+=4)for(let u of[0,1]){let m=Math.sin(h*33.256+u*1.82),d=e(h+u*2,26.5+4*u+1.6*m);if(c.some(g=>(d.x-g.x)**2+(d.z-g.z)**2<121))continue;d.y=u?-5.1:Math.max(-4.9,d.y-4.8);let x=(u?11:17)+4.8*m+3.2*Math.cos(h*.191);a("fir",d,x,.59,m>.77?11969113:u?7902597:10072233)}}for(let[c,h]of r){let u=t[c],m=new se({map:u,alphaTest:.42,side:ce,alphaToCoverage:!0}),d=new an(new Me,m,h.length),x=new Re;h.forEach(([g,p,f,M],y)=>{x.position.copy(g),x.position.y+=p/2,x.scale.set(y%2?-f:f,p,1),x.rotation.y=y*.57,x.updateMatrix(),d.setMatrixAt(y,x.matrix);let _=.77+.21*(.5+.5*Math.sin(y*47.1));d.setColorAt(y,new Ut(M).multiplyScalar(_))}),d.material.onBeforeCompile=g=>{g.vertexShader=g.vertexShader.replace("#include <project_vertex>",`
    vec3 origin=instanceMatrix[3].xyz;
    vec3 across=normalize(vec3(cameraPosition.z-origin.z,0.,origin.x-cameraPosition.x));
    float flip=determinant(mat3(instanceMatrix))<0.?-1.:1.;
    vec3 world=origin+across*(position.x*length(instanceMatrix[0].xyz)*flip)+vec3(0.,position.y*instanceMatrix[1].y,0.);
    vec4 mvPosition=viewMatrix*vec4(world,1.);
    gl_Position=projectionMatrix*mvPosition;`)},d.castShadow=!0,d.frustumCulled=!1,i.add(d)}return o0(i,t,e,n,o,s),o}function f0(i,t,e){let n=e(16644583),s=e(598851),r=e(16738099),o=e(6648701);for(let[a,l,c]of[[18,-56,1],[127,-72,1.4],[175,-80,.65],[896,-62,.85],[1030,-56,1.1],[772,-96,1.5],[65,56,1.1],[950,63,.82]]){let h=t(a,l);h.y=-4.5;let u=(d,x,g)=>h.clone().add(Mt(d,x,g).multiplyScalar(c)),m=new Gn(1,16,6);m.scale(4.9*c,.86*c,1.4*c),Wt(i,m,n,h.x,h.y,h.z),te(i,o,h,u(0,13,0),.068),te(i,s,u(-3.8,.67,0),u(3.8,.67,0),.13),tt(i,n,...u(-1,1.03,0).toArray(),c*2.85,.55*c,1.5*c);for(let d of[-1,1]){let x=new ae().setFromPoints([u(d*.2,1.6,0),u(d*4.2,1.35,.6),u(d*.2,d>0?10:12.7,0)]);x.computeVertexNormals(),Wt(i,x,d===1?r:n)}}}function d0(i,t,e,n,s){let r=t(2305853),o=t(10786944),a=t(16381413);for(let l=0;l<32;l++){let c=l*Math.PI/16,h=Math.cos(c),u=Math.sin(c),m=Mt(e+h*2.78,n+17.6,s+u*2.78);if(te(i,r,m,m.clone().add(Mt(0,1.02,0)),.042,4),l%4===0){let x=Mt(e+h*1.98,n+17.57,s+u*1.98);te(i,r,x,x.clone().add(Mt(0,2.78,0)),.102,6)}let d=new eo(1.1+Math.sin(l*49)*.5,1);d.scale(1.53,1.49,1.2),d.rotateZ(l*51.6),Wt(i,d,t([8091500,4672588,7761249,5987929][l%4]),e+h*14.15,-3+.87*Math.sin(l*71),s+u*11.79)}for(let l of[18.15,18.61])Wt(i,new Ue(2.78,.043,4,32),r,e,n+l,s).rotation.x=Math.PI/2;for(let l of[0,3.4,6.8,10.2,13.6,16.98]){let c=3.66-l*.103;if(te(i,l===0?o:a,Mt(e,n+l,s),Mt(e,n+l+.102,s),c,28),!(l>15))for(let h of[0,1,2,3]){let u=h*Math.PI/2+.6,m=tt(i,r,e+Math.sin(u)*(c-.2),n+l+1.55,s+Math.cos(u)*(c-.2),.76,1.29,.227);m.rotation.y=u}}te(i,a,Mt(e,n+22,s),Mt(e,n+24.2,s),.071,6)}var xs,Eo;function p0(i,t){yr(i,t);let e=new Vi(Mn[i].points.map(u=>Mt(...u)),!0);e.arcLengthDivisions=e.points.length*512;let n=zt/e.getLength(),s=u=>e.getPointAt((u%zt+zt)%zt/zt).multiplyScalar(n);xs=Array.from({length:zt*2},(u,m)=>{let d=m*.5,x=s(d+.3).sub(s(d-.3)).normalize(),g=Mt(-x.z,0,x.x).normalize();return{pos:s(d),t:x,right:g,up:g.clone().cross(x),q:new fn().setFromRotationMatrix(new re().makeBasis(g,g.clone().cross(x),x.clone().negate()))}});let r=xs.map(u=>u.pos.x),o=xs.map(u=>u.pos.z),a=Math.min(...r),l=Math.max(...r),c=Math.min(...o),h=Math.max(...o);Eo={x:(a+l)/2,z:(c+h)/2,scale:Math.min(250/(l-a),174/(h-c))}}p0(0,2);function Fh(i){return[150+(i.x-Eo.x)*Eo.scale,110+(i.z-Eo.z)*Eo.scale]}function qn(i){return xs[(Math.floor(i*2)%xs.length+xs.length)%xs.length]}function be(i,t=0,e=0){let n=qn(i);return n.pos.clone().lerp(qn(i+.5).pos,i*2-Math.floor(i*2)).addScaledVector(n.right,t).addScaledVector(n.up,e)}function m0(i){return qn(i).t.y}function xn(i){let t=qn(i-4).t,e=qn(i+4).t;return(t.x*e.z-t.z*e.x)/8}function Z_(i,t,e,n,s,r,o){let a=new ne;i.add(a);let l=new Map,c=C=>(l.has(C)||l.set(C,new dn({color:C,side:ce})),l.get(C)),h=c(16776433),u=c(15743528),m=c(1254977),d=c(16760345),x=[Hc(14735304,t.track),Hc(13316129,t.track)],g=Hc(12567237,t.track,!0),p=new se({color:n===3?16764554:16729636,side:ce}),f=l0(t.track,e,n,s),M=[],y=[],_=new Map;function v(C,N,D,L,U,G=0,F=G){_.has(C)||_.set(C,[]);let Y=_.get(C),it=be(N,L,G),ht=be(N,U,F),xt=be(D,L,G),Ot=be(D,U,F);for(let Rt of[it,ht,xt,ht,Ot,xt])Y.push(Rt.x,Rt.y,Rt.z)}for(let C=0;C<zt;C+=2){v(f,C,C+2,-7,7),M.push(-7,C,7,C,-7,C+2,7,C,7,C+2,-7,C+2);let N=U=>3.5*Math.tanh(23*(xn(U-12)+xn(U)+xn(U+12))),D=N(C),L=N(C+2);y.push(D,D,L,D,L,L);for(let U of[-1,1]){let G=C+2,F=U===Xn(n);if(U*(xn(C-8)+xn(C)+xn(C+8))>.012){let Y=x[C%4?1:0];v(Y,C,G,U*6.22,U*6.78,.012,.103),v(Y,C,G,U*6.78,U*7,.103,.018)}if(C%4===0&&Math.abs(xn(C))>.011&&v(h,C,C+.46,U*5.72,U*6.01,.012),v(c(4539459),C,G,U*7,U*7.36,0,-.02),C%24===0&&v(m,C,C+1,U*7.04,U*7.32,.006),(!F||qc(C,n,o)<.93)&&(v(c(10788233),C,G,U*8.12,U*8.12,-.06,-.85),v(c(6578006),C,G,U*8.12,U*7.7,-.85,-1.3),v(c(9012343),C,G,U*7.7,U*7.7,-1.3,-1.82),C%20===0)){let Y=be(C,U*6.3,-1.28);te(a,c(8617844),Mt(Y.x,-5,Y.z),Y,1.08,8,1.43),tt(a,c(9012343),...Y.toArray(),3.28,1.42,2.9)}if(!F&&(n===3||n===2)&&(v(c(9539206),C,G,U*7.31,U*7.52,0,.62),v(c(10722964),C,G,U*7.52,U*7.52,.62,.79),v(g,C,G,U*7.52,U*7.9,.79,.8)),n!==3||F){for(let[Y,it,ht,xt]of[[7.52,.28,7.41,.37],[7.41,.37,7.41,.44],[7.41,.44,7.53,.52],[7.53,.52,7.41,.6],[7.41,.6,7.41,.67],[7.41,.67,7.52,.77],[7.52,.77,7.66,.77]])v(g,C,G,U*Y,U*ht,it,xt);C%4===0&&tt(a,c(5395286),...be(C,U*7.62,.34).toArray(),.16,.91,.16)}C%8===0&&v(p,C,C+.21,U*7.38,U*7.38,.605,.68)}}for(let C=-10;C<10;C++)for(let N=0;N<3;N++)v((C+N)%2?h:m,3+N*.6,3+(N+1)*.6,C*.6,(C+1)*.6,.033);for(let[C,N]of Ii){v(d,C-5,C+1,N-1.8,N+1.8,.05);for(let D=0;D<3;D++)for(let L of[-1,1]){let U=be(C-4+D*1.64,N+L*1.51,.091),G=be(C-3+D*1.64,N,.091);te(a,h,U,G,.159,5)}}for(let[C,N]of _){let D=new ae;D.setAttribute("position",new $t(N,3)),D.computeVertexNormals(),C===f?(D.setAttribute("apex",new $t(y,1)),D.setAttribute("uv",new $t(M,2)),Wt(i,D,C).receiveShadow=!0):Wt(a,D,C)}let b=h0(i,n,s);f.userData.clock=b,e0(i,t,be,n,o);let w=u0(i,t,be,n,o);t.canopy=f.userData.canopy=zd(n,w,be,r),i0(i,a,n,be,c,t,o),o.scene==="bay"&&f0(a,be,c);for(let C of o.scene==="bay"?ms:[]){let N=be(C,34,-7),D=new Gn(1,36,16);D.scale(17,N.y+16.6,15);let L=Wt(i,D,new dn({map:t.granite}),N.x,-7,N.z);L.receiveShadow=!0;let U=D.attributes.uv;for(let it=0;it<U.count;it++)U.setXY(it,U.getX(it)*6,U.getY(it)*3);let G=N.y+8.6,F=N.x,Y=N.z;d0(a,c,F,G,Y);for(let it=0;it<5;it++)te(a,h,Mt(F,G+it*3.4,Y),Mt(F,G+(it+1)*3.4,Y),3.6-it*.35,20,3.25-it*.35);for(let[it,ht,xt,Ot,Rt]of[[17,2.96,m,.67,2.96],[17.65,1.97,d,2.54,1.97],[20.2,2.8,u,2.29,0]])te(a,xt,Mt(F,G+it,Y),Mt(F,G+it+Ot,Y),ht,20,Rt)}for(let C=0;C<zt;C+=20){let N=xn(C);if(Math.abs(N)<.008)continue;let D=Math.sign(N),L=be(C,-D*8.24,1.42),U=new ne;U.position.copy(L),U.quaternion.copy(qn(C).q),tt(U,n===2?d:h,0,0,0,1.53,1.03,.11);for(let G of[-.32,.32])for(let F of[-1,1])tt(U,m,G,F*.201,.072,.65,.23,.032).rotation.z=-D*F*.76;tt(U,m,0,-.94,0,.15,1,.16),U.updateMatrix();for(let G of[...U.children])G.applyMatrix4(U.matrix),a.add(G)}Rd(a,i,zt,be,xn,c);let E=document.createElement("canvas");E.width=1024,E.height=128;let S=E.getContext("2d");S.fillStyle="#102140",S.fillRect(0,0,1024,128),S.fillStyle="#fff",S.textAlign="center",S.font="italic 900 94px Arial",S.fillText("COASTLINE",432,98),S.fillStyle="#ffcd34",S.fillText("GP",795,98);for(let C of[0,896])for(let N=0;N<4;N++)for(let D=0;D<4;D++)(N+D)%2&&S.fillRect(C+N*32,D*32,32,32);let T=new Xe(E);T.colorSpace=Ae;let I=new ne;i.add(I),I.position.copy(be(9)),I.quaternion.copy(qn(9).q);for(let C of[-1,1])tt(I,m,C*7,3.1,0,.6,6.2,.69),tt(I,d,C*7,2.4,0,.72,3.8,.74);return tt(I,m,0,6,0,15.1,1.96,.63),Wt(I,new Me(15,1.87),new se({map:T}),0,6,.33),nn(a),a.traverse(C=>{C.isMesh&&!C.isInstancedMesh&&(C.castShadow=!0,C.receiveShadow=!0),C.material?.isMeshBasicMaterial&&!C.material.map&&C.layers.enable(2)}),I.traverse(C=>{C.isMesh&&(C.castShadow=!0)}),{machines:a.userData.machines??[],water:b,road:f,shadows:f.userData.shadows,beams:f.userData.beams,tints:f.userData.tints}}async function Bh(i,t=0,e=2,n=null,s=br(null)){let r=Mn[t],o=r.biome??t,a=await a0(o,r),l=n?.renderer??new kc({canvas:i,antialias:!0,alpha:!1}),c=new is,h=new Ve(54,1,.12,850);n?.dispose(),p0(t,e);let u=c0(c,a,o);c.fog=new Yr([12048098,9808574,14787451,1648975][o],[.00275,.00235,.00295,.00235][o]);let m=new tr([16769713,15661567,16760448,10207231][o],o===3?1.22:3.38);if(m.position.set(o===0?-168:495,o===2?211:301,-176),m.target.position.set(180,0,-4),c.add(m,m.target,new uo(o===3?9018108:15070463,o===3?5584995:13350560,1.22)),o===3){let j=new tr(16775662,2.75);j.position.set(-4,8,-4),c.add(j)}let d=Math.min(l.capabilities.maxTextureSize,innerWidth<750?2048:3072);l.shadowMap.enabled=!0,l.shadowMap.type=po,l.shadowMap.autoUpdate=!1,l.shadowMap.needsUpdate=!0,m.castShadow=!0,m.shadow.mapSize.set(d,d),Object.assign(m.shadow.camera,{left:-375,right:375,bottom:-320,top:320,near:5,far:900}),m.shadow.camera.updateProjectionMatrix(),m.shadow.normalBias=.061,m.shadow.bias=-22e-5,m.shadow.radius=1.5;let x=m.position.clone().sub(m.target.position),{machines:g,road:p,water:f,beams:M,tints:y,shadows:_}=Z_(c,a,l,o,u.material.map,x,r),v=Id(l,c,p,be);for(let j of c.children)j.isLight&&j.layers.enable(2);c.add(h);let b=Bd(h),w=kd(l),E=Ld(c,m,u,o,p),S=Ud(c,o),T=Ad(c,be),I=wd(c,be(-29,4.64,.012),qn(-29).q),C=x.clone(),N=-1,D,L=[],U=0;function G(j){T.reset();for(let ut of L)c.remove(ut.root),ut.root.traverse(Tt=>{Tt.isSprite&&Tt.material.dispose(),Tt.isMesh&&(Tt.geometry.dispose(),Tt.material.map&&!Tt.material.transparent&&Tt.material.map.dispose(),Tt.material.dispose())});D=j.map(()=>({x:0,roll:0,valid:!1})),L=j.map(ut=>{let Tt=t0(ut.car,ut.color,u.material.map,ut.kit);return Tt.root.traverse(wt=>{wt.isMesh&&!wt.material.transparent&&wt.layers.enable(2)}),c.add(Tt.root),Tt})}let F=0,Y=0,it=1,ht=0,xt=c.getObjectByName("Grass"),Ot=c.getObjectByName("Wildflowers"),Rt;function Zt(){Rt=s.quality,xt&&(xt.visible=Rt!=="Economy"&&it>.81),Ot&&(Ot.visible=Rt!=="Economy");let j=Rt==="Economy"?1024:Rt==="Balanced"?Math.min(d,2048):d;m.shadow.mapSize.x!==j&&(m.shadow.map?.dispose(),m.shadow.map=null,m.shadow.mapSize.set(j,j),l.shadowMap.needsUpdate=!0);let ut={High:2,Auto:1.7,Economy:1,Balanced:1.35}[Rt],Tt=Rt==="High"?2304:Rt==="Economy"?1050:1800;l.setPixelRatio(Math.min(devicePixelRatio,ut,Tt/innerWidth,Tt*.74/innerHeight)*(Rt==="Auto"?it:Rt==="Balanced"?.91:Rt==="Economy"?.79:1)),l.setSize(innerWidth,innerHeight,!1)}Zt();function X(j,ut,Tt,wt=0){if(!ut&&wt>0&&T.update(j,L,s.weather),Rt!==s.quality&&(it=1,ht=0,Zt()),!ut&&s.motion&&wt>0){F+=wt;for(let $ of g)$(F)}c.userData.gust.value=F;let Kt=E(s,F);I(j[0],ut);let De=s.front?.sun||0,B=Math.round(De*(Rt==="Economy"?8:36));B!==N&&(N=B,x.copy(C).applyAxisAngle(Mt(0,1,0),De*.83),x.y*=1-De*.48,m.position.copy(m.target.position).add(x),l.shadowMap.needsUpdate=!0),Y=(Y+wt)%.9,ut?(ht=0,it!==1&&(it=1,Zt())):Rt==="Auto"&&wt>0&&(ht=Math.max(0,ht+(wt>.043?1:-2)),ht>22&&it>.7&&(ht=0,it-=.16,Zt()));let k=innerWidth,ot=innerHeight,rt=Tt&&k/ot<1.38,st=Tt&&!rt?k/2:k,mt=rt?ot/2:ot,J=st/mt;j.forEach(($,_t)=>{let lt=L[_t];lt.root.position.copy(be($.d,$.x,.035)),lt.root.quaternion.copy(qn($.d).q),Ed(lt,$),lt.root.rotateY(ut?U:-$.gear.yaw+(s.motion?$.suspension.yaw:0)-$.dx*.019+$.slip*xn($.d)*1.1),lt.finish($,s.weather),lt.glow($.brake,$.boost,$.turn,Y,Kt);let R=$.suspension,A=ut?0:s.motion?1:.32;lt.body.rotation.z=R.roll*A,lt.body.rotation.x=R.pitch*A,lt.body.position.y=R.heave*A,lt.red.color.set($.brake?16752242:16715809);for(let z of lt.wheels){let Z=(z.position.z>0?2:0)+(z.position.x>0?1:0),et=R.road[Z];z.position.y=z.userData.radius+et,z.userData.brake.position.y=z.position.y,z.rotation.order="YXZ",z.rotation.y=z.position.z<0?-$.turn*.24+$.gear.yaw*.61:0,z.rotation.x=(-$.d+(Z>1?$.gear.rearSlipDistance:0))/z.userData.radius}}),l.setScissorTest(!0);for(let $=0;$<(Tt?2:1);$++){let _t=$*st*(rt?0:1),lt=rt&&$===0?mt:0;l.setViewport(_t,lt,st,mt),l.setScissor(_t,lt,st,mt),h.aspect=J,h.clearViewOffset();let R=j[$],A=L[$].root.position;if(ut){let et=(k<=740||k<ot)&&ot>525,q=et?Math.max(1.53,1.26/J):Math.max(1.02,2.07/J),vt=Math.min(1.32,q);h.fov=2*cs.radToDeg(Math.atan(Math.tan(Math.PI/10)*q/vt)),h.position.copy(A).add(Mt(4.32,R.car===4?1.72:1.42,-5.43).applyAxisAngle(Mt(0,1,0),Math.atan2(-qn(R.d).t.x,-qn(R.d).t.z)).multiplyScalar(vt*(R.car===4?1.09:1))),h.lookAt(A.clone().add(Mt(0,R.car===4?.94:R.car===5?.6:.72,0))),h.setViewOffset(st,mt,et?st*.018:-st*.165,et?mt*(ot<660?.242:ot>960?.18:.199):0,st,mt)}else if(R.pit?.phase==="service"){let et=J>1;h.fov=et?48:56;let q=s.motion?.6*(1-R.pit.remaining/5):.3;h.position.copy(A).add(Mt(-5.8,2.4,3.95).applyAxisAngle(Mt(0,1,0),q).multiplyScalar(et?1.08:Math.max(1.35,.94/J)).applyQuaternion(L[$].root.quaternion)),h.lookAt(A.clone().add(Mt(0,et?1.13:1.5,0))),D[$].valid=!1}else Od(h,R,s,be,xn,D[$],wt);let z=!ut&&R.pit?.phase!=="service"&&s.camera==="Cockpit";b(R,z,s,F),j.forEach((et,q)=>{let vt=R.d-et.d;L[q].root.visible=$===q?!z:vt<-3||vt>11||Math.abs(et.x-R.x)>2.05}),Vd(j,L,_,x,be,ut),u.position.copy(h.position),f.value=F,Kt&&M.forEach((et,q)=>{let vt=j[q];!vt||!L[q].root.visible&&q!==$||ut?et.set(0,0,0,0):(et.set(vt.x,vt.d,Kt,vt.brake?1.7:.36),y[q].copy(L[q].lightColor))}),h.updateProjectionMatrix();let Z=s.motion?F:0;if(!Kt)for(let et of M)et.z=0;if(S(j,L,s,ut,Z,Kt===1,R),z){let et=J>1.32&&!Tt&&s.quality==="High";et&&(L.forEach((q,vt)=>q.root.visible=$!==vt&&j[vt].d<R.d),p.userData.mirror.mirrorGain.value=0),b.mirror.render(l,c,R,be,et),et&&j.forEach((q,vt)=>{let at=R.d-q.d;L[vt].root.visible=$!==vt&&(at<-3||at>11||Math.abs(q.x-R.x)>2.05)})}v.render(h,R,s,Tt,ut,Kt===1,it),l.render(c,h),!ut&&!z&&w.draw(_t,lt,st,mt,R,s)}}return{renderer:l,dispose(){b.mirror.dispose(),v.dispose(),w.dispose(),G([]),c.traverse(j=>{j.geometry?.dispose(),j.material?.map?.dispose(),j.material?.dispose(),j.isInstancedMesh&&j.dispose()}),m.shadow.dispose(),c.environment.dispose(),Object.values(a).forEach(j=>j.dispose()),l.renderLists.dispose()},reset:G,draw:X,resize:Zt,turn(j){U=j}}}var nt=i=>document.getElementById(i),$_=["Ruby red","Azure","Sunshine","Deep teal","Pearl silver","Violet","Tangerine","Lime","Lagoon","Berry","Solar yellow","Lavender"],g0="shire.gp.cup.1",x0,Zc;try{x0=localStorage.getItem(g0),Zc=Number(localStorage.getItem("shire.gp.best.1"))}catch{}var Fe=xu(x0);!Fe.times["0-2"]&&Zc>0&&Number.isFinite(Zc)&&(Fe.times["0-2"]=Zc);var He=Fe.drivers,qi=0,Ne=-1,ni=!1,$c=!0,Be=()=>gr(Ne),me=()=>Be()||Zn[Ne],Ai=null,_0=()=>Ai?.road||bs[Ri.weather],ur=()=>me()?.laps||2,Hh=()=>Be()?"endurance-"+(-2-Ne):fl(qi,ur(),Ri.weather,Ne),Jc=!1;function Wh(){if(!ve)try{localStorage.setItem(g0,JSON.stringify(Fe)),$c=!0}catch{$c=!1}}function v0(){let{car:i,kit:t}=He[Ze];nt("kitName").textContent=Je[i].name,nt("fittings").replaceChildren(),Bo(i).forEach(([e,...n],s)=>{let r=document.createElement("label");r.textContent=e;let o=document.createElement("select");o.id="part"+s,n.forEach((a,l)=>{let c=vr(s,l),h=c>Fe.completed,u=new Option(a+(h?" \xB7 Level "+c:""),String(l));u.disabled=h,o.add(u)}),o.value=String(t[s]),o.onchange=()=>{let a=Number(o.value);vr(s,a)>Fe.completed||(t[s]=a,Wh(),si=[.8,0,Math.PI,0,0,.8,i===2?.68:.22][s],We.turn(si),y0())},r.append(o),nt("fittings").append(r)})}function y0(){let{car:i,color:t,kit:e}=He[Ze];Ht=[Ms(i,t,0)],Object.assign(Ht[0],{kit:e,x:0,d:-21}),We.reset(Ht),We.draw(Ht,!0,!1)}function Xh(){nt("designs").hidden=ve||ni,nt("normal").hidden=ni,nt("custom").hidden=!ni,nt("modes").hidden=ni||ve,nt("toolbar").hidden=ve||ni,nt("record").hidden=ni,ni&&v0()}nt("factory").onclick=()=>{let i=He[Ze];Object.assign(i,dl(i.car)),si=0,We.turn(si),v0(),oi()};nt("fit").onclick=()=>{ni=!0,Xh()};nt("doneKit").onclick=()=>{ni=!1,Xh(),si=0,We.turn(0),oi()};async function Qc(i,t=-1){if(ue==="loading"||t>Fe.completed||ve)return;nt("box").close(),ue="loading",nt("race").hidden=!0,nt("garage").hidden=!0,nt("load").hidden=!1,nt("loadingName").textContent="Loading "+Mn[i].name+"\u2026",dr(),Ai=null;let e=gr(t)?.laps||Zn[t]?.laps||2;try{i!==qi?We=await Bh(nt("road"),i,e,We,Ri):yr(i,e),Ne=t,qi=i,me()&&(_e=!1),ni=!1,Ze=0,si=0,We.turn(0),Xh(),ue="garage",nt("load").hidden=!0,nt("garage").hidden=!1,oi()}catch(n){console.error(n),nt("load").hidden=!0,ue="garage",Un("Track unavailable","Check your connection and try loading the circuit again.",[["Retry",()=>Qc(i,t)],["Reload",()=>location.reload()]])}}function M0(){let i=Fe.endurance;Un("Endurance \xB7 "+i.reduce((e,n)=>e+n,0)+"/40",(ol(i)?"<b>Endurance champion!</b> ":"")+"Book a pit stop before the final lap. Finish each target to take the title. Best finishes earn 10, 7, 5 or 3 points.",[["Back to Cup",()=>qh(!0)],["Garage",()=>{}]]);let t=document.createElement("div");t.className="courses events",Uo.forEach((e,n)=>{let s=Mn[e.track],r=document.createElement("button");r.id="stint"+n,r.innerHTML='<img alt="" src="art/gp-card-'+s.scene+'.webp?v=11"><div><b>'+e.title+"</b><small>"+s.name+" \xB7 "+e.laps+" laps</small><small>"+e.weather+" \u2192 "+e.front+" \u2192 "+e.weather+"</small><em>"+e.goal+"</em></div><strong>"+i[n]+" pts</strong>",r.onclick=()=>Qc(e.track,e.id),t.append(r)}),nt("info").append(t)}function qh(i){Un(i?"Coastline Cup":"Quick race",i?"Win parts in 32 levels or choose Endurance below for four longer races with pit stops.":"Pick a circuit for two laps. All tracks support split screen.",[...i?[["Endurance",M0]]:[],["Back",()=>{}]]);let t=document.createElement("div");if(t.className="courses",(i?Zn:Mn).forEach((e,n)=>{let s=i?e.track:n,r=Mn[s],o=i&&n>Fe.completed,a=i&&n<Fe.completed,l=document.createElement("button");l.id="route"+n,l.disabled=o,l.setAttribute("aria-pressed",i?Ne===n:Ne<0&&qi===s);let c=Fe.times[fl(s,2,Se.weather,-1)],h=c?" \xB7 "+ii(c):"";l.innerHTML='<img alt="" src="art/gp-card-'+r.scene+'.webp?v=11"><div><b>'+(i?n+1+". "+e.title:r.name)+"</b><small>"+(i?r.name+(e.weather?" \xB7 "+e.weather:"")+" \xB7 "+e.laps+(e.laps===1?" lap":" laps"):r.tag+" \xB7 "+(r.length*2/1e3).toFixed(1)+" km"+h)+"</small>"+(i?"<em>"+e.goal+"</em>":"")+"</div><strong>"+(o?"Locked":a?"\u2713":"\u203A")+"</strong>",l.onclick=()=>Qc(s,i?n:-1),t.append(l)}),nt("info").append(t),i){t.classList.add("events");let e=t.querySelector("#route"+Math.min(Fe.completed,Zn.length-1));e.classList.add("current"),Ne<0&&e.scrollIntoView({block:"center"})}t.querySelector("button:not(:disabled)[aria-pressed=true]")?.scrollIntoView({block:"nearest"})}nt("routes").onclick=()=>qh(!1);nt("cup").onclick=()=>qh(!0);var Ze=0,_e=!1,Ht=[],We,ue="garage",pn=0,fr,Io,Ei=0,ve=window.parent!==window&&new URLSearchParams(location.search).has("student"),b0="shire.gp.options.1",S0=matchMedia("(prefers-reduced-motion: reduce)").matches,w0;try{w0=localStorage.getItem(b0)}catch{}var Se=br(w0,S0),ri=wu(),Ri=Object.create(Se,{weather:{get:()=>Ai?.weather||(me()?me().weather||"Clear":Se.weather)},front:{get:()=>Ai},time:{get:()=>Ai?.time||(me()?me().time||"Circuit":Se.time)}}),J_={Clear:"Dry road. Brake before tight bends and accelerate out.",Rain:"Wet road. Brake early and steer gently to avoid sliding.",Mist:"Damp road. Visibility is short, so watch the corner warning.",Dust:"Loose surface. Ease off before bends and leave room to stop."};function T0(){nt("roadHint").textContent=(Be()?"Endurance weather changes during the race. ":me()?"Cup conditions are fixed. ":"")+J_[nt("weather").value]}nt("weather").onchange=T0;var E0=Se.volume||35;function tl(){try{localStorage.setItem(b0,JSON.stringify(Se))}catch{}nt("views").classList.toggle("cockpit",Se.camera==="Cockpit"),nt("camera").querySelector("span").textContent=Se.camera,nt("camera").setAttribute("aria-label","Switch camera, currently "+Se.camera)}function A0(){ue==="race"&&(Se.camera=Mr[(Mr.indexOf(Se.camera)+1)%Mr.length],tl())}function C0(i){nt("lens").value=i.camera;for(let t of["quality","weather","time","volume"])nt(t).value=i[t];nt("skill").value=i.skill,nt("skill").parentElement.hidden=!!me()||_e||ve;for(let t of["weather","time"])nt(t).disabled=!!me(),me()&&(nt(t).value=Ri[t]);T0(),nt("motion").checked=i.motion,nt("volume").oninput()}function R0(){!We||ue==="loading"||(C0(Se),nt("options").showModal())}nt("camera").onclick=A0;nt("settings").onclick=R0;nt("volume").oninput=()=>{nt("soundLevel").value=+nt("volume").value?nt("volume").value+"%":"Muted"};nt("defaults").onclick=()=>C0(br(null,S0));nt("options").querySelector("form").onsubmit=()=>{ue==="paused"&&Ri.weather!==nt("weather").value&&(Jc=!0),Se.camera=nt("lens").value,!me()&&!_e&&!ve&&(Se.skill=nt("skill").value);for(let i of["quality","weather","time"])nt(i).disabled||(Se[i]=nt(i).value);Se.motion=nt("motion").checked,Se.volume=+nt("volume").value,Se.volume&&(E0=Se.volume),tl(),ue==="garage"?oi():We.draw(Ht,!1,_e)};nt("options").onclose=()=>{ue==="paused"&&U0()};tl();var K_="https://acornandshine.com",kh,_s,Ti,el=0,Yh,I0,Co=new Set,Kc=new Map,P0=["left","right","brake","gas","drift"],zh=[["ArrowLeft","ArrowRight","ArrowDown","ArrowUp","Space"],["KeyA","KeyD","KeyS","KeyW","KeyF"]],ii=i=>Math.floor(i/60)+":"+String(Math.floor(i%60)).padStart(2,"0")+"."+String(Math.floor(i*100)%100).padStart(2,"0");ve&&He.forEach((i,t)=>{i.car=t,i.color=t,i.kit.fill(0)});function dr(){Co.clear(),Kc.clear(),document.querySelectorAll(".held").forEach(i=>i.classList.remove("held"))}function Un(i,t,e){dr();let n=nt("box");n.querySelector("h2").textContent=i,nt("info").innerHTML=t,nt("actions").replaceChildren();for(let[s,r]of e){let o=document.createElement("button");o.textContent=s,nt("actions").children.length||(o.className="go"),o.onclick=()=>{n.close(),r()},nt("actions").append(o)}n.open||n.showModal()}nt("box").oncancel=i=>{i.preventDefault(),ue==="paused"?$h():ue==="garage"&&nt("box").close()};nt("help").onclick=()=>Un("How to race","<p>Choose <b>Tracks</b> for a quick race or <b>Cup</b> for 32 solo challenges. Choose <b>Cup \u2192 Endurance</b> for changing weather. Tap <b>Pit</b> or press B before the last 165 m of a lap to book repairs and fresh tyres. Tap Auto to choose Wet or Road. Service takes five seconds. Stops are optional in solo quick races. Use Accessories to fit parts. Progress stays in this browser. Your car cruises and follows the bends. Hold <b>GO</b> to accelerate. Steer into yellow strips for a boost and brake before tight turns.</p><p>Set rival skill in Settings. Rain and dust reduce grip. Brake when the red turn cue appears. Follow close behind another car for a slipstream. Avoid the rails. Leave room to overtake. Tyres gain grip as they warm up. Ease off the brakes between corners so the discs can cool. Hard hits dent panels and cancel boost. Heavy damage adds drag. Repairs are automatic at the next start.</p><p><b>Drift</b> above 60 km/h. Steer and briefly hold Drift (Space for P1, F for P2). Release and steer the other way to straighten up. Rain makes slides last longer.</p><p><b>Player 1</b> uses the arrow keys. <b>Player 2</b> uses W, A, S and D. On touchscreens, use the buttons in your view. Tap the camera or press C to change views. Pause for settings. Press M to mute or restore sound.</p>",[["Got it",()=>{}]]);function oi(){Ei=Fe.times[Hh()]||0,nt("where").textContent=Mn[qi].name.toUpperCase()+"  /  "+ur()+(ur()===1?" LAP":" LAPS")+"  /  "+Ri.weather.toUpperCase(),nt("cup").textContent="Cup "+Fe.completed+"/"+Zn.length,nt("cup").setAttribute("aria-pressed",!!me()),nt("routes").setAttribute("aria-pressed",!me()),nt("road").setAttribute("aria-label","3D race on "+Mn[qi].name);let{car:i,color:t}=He[Ze],e=Je[i];nt("driver").textContent=_e?"PLAYER "+(Ze+1)+"  /  CHOOSE YOUR CAR":"CAR "+(i+1)+" / "+(ve?3:Je.length),nt("name").textContent=e.name,nt("type").textContent=e.type,nt("specs").innerHTML=[["Top speed",e.max/65,Math.round(e.max*3.6)+" km/h"],["Acceleration",e.acc/13,e.acc+" m/s\xB2"],["Grip",e.grip/1.25,["Balanced","High","Sport","Precise","All-road","Race","Touring","Rally","Sport","Touring","All-road","Race"][i]]].map(([n,s,r])=>'<div class="stat">'+n+'<i style="--n:'+100*Math.min(1,s)+'%"></i><span>'+r+"</span></div>").join(""),nt("paint").replaceChildren(),ci.forEach((n,s)=>{if(ve&&s>=6)return;let r=document.createElement("button");r.style.backgroundColor=n,r.setAttribute("aria-label",$_[s]),r.setAttribute("aria-pressed",t===s),r.onclick=()=>{He[Ze].color=s,oi(),nt("paint").children[s].focus({preventScroll:!0})},nt("paint").append(r)}),nt("solo").setAttribute("aria-pressed",!_e),nt("split").setAttribute("aria-pressed",_e),nt("go").textContent=ve?"Find a racer":_e&&!Ze?"Choose Player 2\u2019s car":_e?"Start split-screen race":me()?Be()?"Start endurance":"Start level "+(Ne+1):"Start race",nt("record").textContent=_e?Ze?"Player 2 \xB7 W A S D or touch":"Player 1 \xB7 Arrows or touch":Ei?"Personal best  \xB7  "+ii(Ei):(Nn/1e3).toFixed(1)+" km \xB7 3 computer rivals",Be()&&(nt("where").textContent=Mn[qi].name.toUpperCase()+" / "+ur()+" LAPS / "+Be().weather.toUpperCase()+" \u2192 "+Be().front.toUpperCase()),me()&&(nt("record").textContent=me().goal+(Ei?" \xB7 Best "+ii(Ei):"")),Wh(),$c||(nt("record").textContent+=" \xB7 Session only"),y0()}function Zh(i){ve?He[Ze].car=i:_u(He[Ze],i),si=0,We.turn(0),oi()}nt("prev").onclick=()=>{let i=ve?3:Je.length;Zh((He[Ze].car+i-1)%i)};nt("next").onclick=()=>Zh((He[Ze].car+1)%(ve?3:Je.length));var Vh=[[0,"marlin","Ruby red coup\xE9 with twin graphite stripes"],[1,"kestrel","Azure rally hatch with white wheels and a roof scoop"],[2,"skyrill","Sunburst gold long-tail with a full-width wing"],[3,"solara","Violet speedster with bronze wheels and caramel seats"],[4,"ridgeline","Teal pickup with an ivory roof and bronze rims"],[5,"vortex","Pearl silver prototype with teal accents and a carbon wing"],[6,"sable","Tangerine fastback with triple rear lamps"],[7,"tern","Lime estate with roof rails and rally wheels"],[8,"lucent","Lagoon prototype with a central fin and bridge wing"],[9,"brisa","Berry grand tourer with loop lamps and a contrast roof"],[10,"torren","Yellow all-terrain rally car with a roof light bar"],[11,"velune","Lavender ground-effect racer with an active air brake"]];function D0(i){let[t,e,n]=Vh[i];Un("Design studio",'<div class="design-tabs">'+Vh.map(([s],r)=>'<button aria-pressed="'+(r===i)+'">'+Je[s].name+"</button>").join("")+'</div><img id="concept" alt="'+n+', front and rear views" src="art/gp-'+e+'.webp">'+(t<6?"<p>Concept art \xB7 ":"<p>In-game model \xB7 ")+n+"</p>",[["Choose car",()=>Zh(t)],["Back",()=>{}]]),nt("info").querySelectorAll("button").forEach((s,r)=>{s.onclick=()=>{D0(r),nt("info").querySelectorAll("button")[r].focus({preventScroll:!0})}})}nt("designs").onclick=()=>D0(Math.max(0,Vh.findIndex(([i])=>i===He[Ze].car)));nt("solo").onclick=()=>{_e=!1,Ze=0,oi()};nt("split").onclick=()=>{_e=!0,Ne=-1,Ai=null,yr(qi,2),Ze=0,oi()};nt("go").onclick=()=>{if(ve)return nv();if(_e&&!Ze){Ze=1,He[1].car===He[0].car&&He[1].color===He[0].color&&(He[1].color=(He[1].color+1)%ci.length),oi();return}nl()};function L0(){let i=Ht[0],t=i?.pit;!t||ue!=="race"||(t.phase==="booked"?t.phase="road":ll(i,zt,Nn),Ro[0](i))}function j_(i,t){let e=document.createElement("div");e.className="pitPanel",e.innerHTML='<button class="pitCall" aria-label="Book or cancel pit stop"></button><button class="compound" aria-label="Next tyres"></button><small></small>',i.append(e);let n=document.createElement("div");n.className="serviceCard",n.hidden=!0,n.innerHTML="<b></b><strong></strong><i></i><span></span>",i.append(n);let[s,r,o]=e.children,a=matchMedia("(pointer:coarse)").matches?"Pit stop":"Pit \xB7 B";return s.onclick=L0,r.onclick=()=>{let l=t.pit;l.choice={Auto:"Wet",Wet:"Road",Road:"Auto"}[l.choice],Ro[0](t)},()=>{let l=t.pit,c=l.phase==="booked",h=l.phase==="service",u=l.phase==="in",m=zt*(Math.floor((t.d+165)/zt)+1)>=Nn;if(s.disabled=h||u||!c&&m,r.hidden=!c,s.textContent=u?"PIT IN":h?"SERVICE":c?"Cancel":m?"Closed":a,s.setAttribute("aria-label",c?"Cancel pit stop":"Book pit stop"),s.classList.toggle("booked",c),o.textContent=c?Math.ceil(l.target-t.d)+" m":l.tyre+" \xB7 "+Math.round(100*l.wear)+"% wear",r.textContent=l.choice+" \u21BB",n.hidden=!h,h){let[d,x,g,p]=n.children;d.textContent="PIT SERVICE  /  "+l.fit.toUpperCase(),x.textContent=l.remaining.toFixed(1)+" s",g.style.setProperty("--done",100-l.remaining*20+"%"),p.textContent=l.remaining>3.8?"Lifting car":l.remaining>2?"Changing tyres":l.remaining>.75?"Repairing panels":"Lowering car"}if(!h){let d=i.querySelector(".note");u?d.textContent="Pit entry \xB7 auto braking":l.exit>0?d.textContent="Repaired \xB7 fresh "+l.tyre.toLowerCase()+" tyres":Be()&&(d.textContent=(l.stops?"\u2713 Stop complete":c?"Pit booked":m?"Stop missed":"Book a pit stop")+" \xB7 "+(Be().place===1?"Win":"Top "+Be().place))}}}function Oh(i){let t=document.createElement("section");t.className="view",t.innerHTML='<div class="hud"><strong></strong><span></span><time></time></div><div class="telemetry"><div><b></b><span></span></div><div class="grip"><i></i></div><small></small><div class="tyre"></div><em></em></div><canvas width="300" height="220" class="map"></canvas><div class="speed"><b></b>KM/H</div><div class="note"></div><div class="keys"></div>';let e=Ht[i].pit?j_(t,Ht[i]):null,n=t.querySelector(".keys");P0.forEach((l,c)=>{let h=document.createElement("button");h.className=l,h.setAttribute("aria-label","Player "+(i+1)+" "+l),h.innerHTML=["\u2039","\u203A","Brake","GO","Drift"][c]+"<small>"+(i?["A","D","S","W","F"]:["\u2190","\u2192","\u2193","\u2191","Space"])[c]+"</small>",h.onpointerdown=u=>{u.preventDefault(),h.setPointerCapture(u.pointerId),Kc.set(u.pointerId,{i,key:l}),h.classList.add("held")},h.onlostpointercapture=h.onpointerup=h.onpointercancel=u=>{Kc.delete(u.pointerId),h.classList.remove("held")},h.oncontextmenu=u=>u.preventDefault(),n.append(h)}),nt("views").append(t);let s=t.querySelector("canvas").getContext("2d"),r=new Path2D;for(let l=0;l<zt;l+=5){let c=be(l);r.lineTo(...Fh(c))}r.closePath();let o=new Map,a=l=>(o.has(l)||o.set(l,t.querySelector(l)),o.get(l));return l=>{let c=1+Ht.filter(x=>x.d>l.d||x.done&&(l.done?x.done<l.done:!1)).length;a("strong").textContent=(_e?"P"+(i+1)+" \xB7 ":"")+c+"/"+Ht.length,a("span").textContent="LAP "+Math.min(ur(),1+Math.floor(l.d/zt))+"/"+ur(),a("time").textContent=ii(l.done||Math.max(0,pn));let h=_0(),u=ml(l,h,xn),m=l.v>u.speed*1.08+1&&!l.done,d=m?"brake":l.slip>.18?"slide":l.draft>.18?"draft":"normal";a(".telemetry").dataset.state=d,a(".telemetry b").textContent=Ri.weather.toUpperCase(),a(".telemetry span").textContent=me()?Be()?"E"+(-Ne-1):"LV "+(Ne+1):_e||ve?"DUEL":Se.skill.toUpperCase(),a(".grip i").style.width=Math.max(5,Math.round(h.grip*(1-.68*l.slip)*100))+"%",a(".telemetry small").textContent=l.done?"Finish":l.contact>0?"Contact":m?u.curve>0?"Brake  \u21B1":"\u21B0  Brake":d==="slide"?"Sliding":d==="draft"?"Slipstream":l.splits.length&&pn-l.last<4?"Lap "+ii(l.splits.at(-1)):"Grip "+Math.round(h.grip*100)+"%",a(".tyre").textContent=l.tyres.fade>.03?"Brake fade":Math.round(l.tyres.temperature)+"\xB0C tyres",a(".telemetry em").textContent=l.gear.damage>0?"Damage "+Math.ceil(l.gear.damage*100)+"%":"",l.gear.sliding&&(a(".telemetry small").textContent="Drift "+Math.floor(l.gear.chain)+" m"),a(".speed b").textContent=Math.round(l.v*3.6),a(".speed").style.setProperty("--power",l.v/65*100+"%"),a(".speed").classList.toggle("turbo",l.boost>0),a(".hud").style.setProperty("--progress",Math.max(0,l.d/Nn*100)+"%"),a(".note").textContent=l.done?"Finished \xB7 "+ii(l.done):l.hit?"Rail hit":l.gear.sliding?"Drifting \xB7 "+Math.floor(l.gear.chain)+" m":l.boost?"Turbo!":pn>0&&pn<4&&!N0(i).gas?"Hold GO to speed up":me()?ul(me(),l,pn):"",e?.(),s.clearRect(0,0,300,220),s.lineWidth=7,s.strokeStyle="#adccdb",s.stroke(r);for(let x of[...Ht.filter(g=>g!==l),l]){let g=be(x.d,x.x);s.beginPath(),s.arc(...Fh(g),x===l?13:9,0,7),s.fillStyle=ci[x.color],s.fill(),s.strokeStyle=x===l?"white":"#152337",s.lineWidth=4,s.stroke()}}}var Ro=[];function nl(i){Ai=Be()?al(Be(),0,bs):null,dr(),Jc=!1,Ei=Fe.times[Hh()]||0,ri.start(Se.volume),ue="race",pn=i?i.ms/1e3:-3,nt("box").close(),nt("garage").hidden=!0,nt("race").hidden=!1;let t=He[0],e=He[1];if(Ht=[{...Ms(t.car,t.color,i?.slot||0),kit:t.kit}],i)Ht.push(Ms(i.car,i.color,1-i.slot));else if(_e)Ht.push({...Ms(e.car,e.color,1),kit:e.kit});else for(let n=0;n<3;n++){let s=Ms((t.car+n+1)%Je.length,(t.color+n+1)%ci.length,n!==1);s.d=n===0?0:-6.4,Ht.push(s)}!_e&&!ve&&Ne<0&&(Ht[0].pit=cl(),Ht.slice(1).forEach((n,s)=>{n.pit=cl(),Be()&&(ll(n,zt,Nn,s+1),s===1&&(n.pit.target+=zt))})),nt("views").replaceChildren(),nt("views").classList.toggle("two",_e),Ro=_e?[Oh(0),Oh(1)]:[Oh(0)],We.reset(Ht),fr=performance.now(),Jh(fr)}function Ci(){Ai=null,ri.quiet(),pr(),cancelAnimationFrame(Io),ue="garage",Ze=0,dr(),nt("box").close(),nt("garage").hidden=!1,nt("race").hidden=!0,oi(),ve&&ev()}function il(){if(ue==="race"){if(ve){Un("Online race","The clock keeps running for both racers.",[["Keep racing",()=>{}],["Leave",Ci],["Block racer",()=>{pr("block"),Ci()}]]);return}ue="paused",cancelAnimationFrame(Io),ri.quiet(),U0()}}function U0(){Un("Race paused","Resume from this bend or choose a different car.",[["Resume",$h],["Settings",R0],["Restart",()=>nl()],["Garage",Ci]])}function $h(){nt("box").close(),ri.start(Se.volume),ue="race",fr=performance.now(),Jh(fr)}nt("pause").onclick=il;addEventListener("blur",()=>{dr(),ve||il()});document.addEventListener("visibilitychange",()=>{document.hidden&&(dr(),ve||il())});addEventListener("keydown",i=>{if(!nt("options").open){if(ue==="race"&&!i.repeat&&!i.metaKey&&!i.ctrlKey&&!i.altKey&&(i.code==="KeyB"&&L0(),i.code==="KeyC"&&A0(),i.code==="KeyM"&&(Se.volume=Se.volume?0:E0,Se.volume?ri.start(Se.volume):ri.quiet(),tl())),ue==="paused"&&i.code==="KeyP"){$h();return}if(ue==="race"){if(["Escape","KeyP"].includes(i.code)&&!nt("box").open){i.preventDefault(),il();return}zh.flat().includes(i.code)&&(i.preventDefault(),Co.add(i.code))}}});addEventListener("keyup",i=>Co.delete(i.code));function N0(i){let t={};P0.forEach((e,n)=>t[e]=Co.has(zh[i][n])||!_e&&Co.has(zh[1][n]));for(let e of Kc.values())e.i===i&&(t[e.key]=!0);return t}function Jh(i){if(ue!=="race")return;let t=ve?Math.max(0,(i-I0)/1e3-pn):Math.min(.3,(i-fr)/1e3);fr=i;let e=Ro.map((s,r)=>N0(r)),n=Math.min(t,ve?2:.3);for(;n>0;){let s=Math.min(n,.011111111111111112);n-=s,pn+=s,!(pn<=0)&&(Be()&&(Ai=al(Be(),pn,bs)),Su(Ht,e,xn,m0,Math.min(s,pn),pn,_0(),yu(Be()?16:Ne,Se.skill),ve))}if(ve&&Ti){let s=Ht[1];s.d=Math.min(Nn,Ti.d+Ti.v*Math.min(1.3,Ti.age+(i-Ti.at)/1e3)),s.x+=(Ti.x-s.x)*Math.min(1,t*5),s.done=Ti.peerTime/1e3}if(ri.update(Ht,e,Ri),We.draw(Ht,!1,_e,t),Ro.forEach((s,r)=>s(Ht[r])),nt("count").textContent=pn<0?Math.ceil(-pn):pn<.8?"GO!":"",!ve&&Ht[0].done&&(!_e||Ht[1].done))return Q_();ve&&Ht[0].done&&!kh&&(kh=!0,F0()),Io=requestAnimationFrame(Jh)}function Q_(){ri.quiet(),ue="result";let i=Ht[0].done,t=Ht.slice().sort((o,a)=>(o.done||1/0)-(a.done||1/0)||a.d-o.d),e=Be()?su(Fe.endurance,Ne,t.indexOf(Ht[0])+1,Ht[0]):me()&&mu(me(),Ht[0],t.indexOf(Ht[0])+1),n=e&&Fe.completed===Ne;n&&Fe.completed++;let s=(!Be()||Ht[0].pit.stops>0)&&!Jc&&!_e&&(!Ei||i<Ei);s&&(Ei=i,Fe.times[Hh()]=i),Wh();let r=Be()?e?ol(Fe.endurance)?"Endurance champion!":"Round complete!":"Try again":me()?e?Ne===Zn.length-1?"Cup champion!":"Level complete!":"Try again":_e?Ht[0].done===Ht[1].done?"Dead heat!":(t[0]===Ht[0]?"Player 1":"Player 2")+" wins!":t[0]===Ht[0]?"You won!":"Race complete";Un(r,t.map((o,a)=>"<p><b>"+(a+1)+". "+(_e?"Player "+(Ht.indexOf(o)+1):o===Ht[0]?"You":pl[Ht.indexOf(o)-1].name)+"</b> \xB7 "+Je[o.car].name+" \xB7 "+(o.done?ii(o.done):Math.ceil(Nn-o.d)+" m left")+"</p>").join("")+(_e?"":'<div class="raceStats"><span>Best lap<b>'+ii(Ht[0].fastest)+"</b></span><span>Peak<b>"+Ht[0].peak+" km/h</b></span><span>Boosts<b>"+Ht[0].boosts+"</b></span><span>Rail hits<b>"+Ht[0].hits+"</b></span><span>Contacts<b>"+Ht[0].contacts+"</b></span></div><p>Longest drift <b>"+Math.floor(Ht[0].gear.best)+" m</b> \xB7 Damage <b>"+Math.ceil(Ht[0].gear.damage*100)+"%</b> \xB7 Repaired for next race</p>")+(Jc&&!_e?"<p>Weather changed mid-race. Best time unchanged.</p>":"")+(s?"<p><b>New personal best!</b></p>":"")+(me()?"<p>"+me().goal+(me().boosts||me().hits!=null||me().fast||me().peak?" \xB7 "+ul(me(),Ht[0],i):"")+"</p>":"")+(Be()?"<p>"+(Ht[0].pit.stops?Ht[0].pit.stops+" stops \xB7 "+Fe.endurance[-2-Ne]+" best points":"Pit stop missed \xB7 no points")+" \xB7 Series "+Fe.endurance.reduce((o,a)=>o+a,0)+"/40</p>":"")+(n?"<p><b>Unlocked "+gu(Ne+1)+"</b></p>":"")+($c?"":"<p>Storage unavailable. Progress lasts for this session.</p>"),[...Be()?[["Endurance",()=>{Ci(),M0()}]]:e&&Ne<Zn.length-1?[["Next level",()=>Qc(Zn[Ne+1].track,Ne+1)]]:[],["Race again",()=>nl()],["Garage",Ci]])}addEventListener("resize",()=>{We&&ue!=="loading"&&(We.resize(),We.draw(Ht,ue==="garage",_e&&ue!=="garage"))});function jc(i){return new Promise((t,e)=>{let n=new MessageChannel,s=setTimeout(()=>{n.port1.close(),e(Error("timeout"))},9e3);n.port1.onmessage=r=>{clearTimeout(s),n.port1.close(),t(r.data)},parent.postMessage({game:"coastline",req:i},K_,[n.port2])})}function pr(i="leave"){el++,clearTimeout(Yh),_s&&jc({op:i,id:_s}).catch(()=>{}),_s=null,Ti=null,kh=!1}function tv(i){ri.quiet(),ue="result",cancelAnimationFrame(Io),pr(),Un("Race unavailable",i,[["Garage",Ci]])}async function ev(){nt("record").textContent="Checking Play Together permissions\u2026",nt("go").disabled=!0;try{let{modes:i}=await jc({op:"modes"});nt("scope").replaceChildren(...i.map(t=>new Option({class:"My class",quick:"My year",family:"My family"}[t],t))),nt("go").disabled=!i.length,nt("record").textContent=i.length?"Only approved, available racers can join.":"Ask a parent or teacher to enable Play Together."}catch{nt("record").textContent="Online racing isn\u2019t available yet."}}async function nv(){pr();let i=el;ue="waiting",Un("Finding a racer","Waiting for another approved student to choose the same group.",[["Cancel",Ci]]);let t=He[0];await B0({op:"join",mode:nt("scope").value,car:t.car,color:t.color},i)}var Gh=!1;function F0(){if(Gh||!_s)return;clearTimeout(Yh);let{d:i,x:t,v:e}=Ht[0];B0(ue==="waiting"?{op:"tick",id:_s}:{op:"tick",id:_s,d:i,x:t,v:e},el)}async function B0(i,t){let e=performance.now();Gh=!0;let n;try{n=await jc(i)}catch{}if(t!==el){n?.id&&i.op==="join"&&jc({op:"leave",id:n.id}).catch(()=>{});return}if(Gh=!1,!n||!["race","waiting"].includes(n.state))return tv({denied:"Play Together permission is required.",busy:"An earlier race is still open. Close it or wait a few seconds.",closed:"The session ended. Check your group and try again."}[n?.state]||"Connection lost. Please try again.");if(_s=n.id,n.state==="race"){let s=performance.now();if(Ti={...n,at:s},ue==="waiting"&&(I0=(e+s)/2-n.ms,nl(n)),n.win!==null){ri.quiet(),ue="result",cancelAnimationFrame(Io),pr(),Un(n.win===0?"Dead heat!":n.win>0?"You won!":"Race complete","You \xB7 "+ii(n.time/1e3)+"<br>Rival \xB7 "+ii(n.peerTime/1e3),[["Garage",Ci]]);return}}Yh=setTimeout(F0,n.state==="waiting"?1600:550)}addEventListener("pagehide",()=>pr());async function iv(){try{We=await Bh(nt("road"),0,2,null,Ri),nt("load").hidden=!0,nt("garage").hidden=!1,ve&&(nt("designs").hidden=!0,nt("modes").hidden=!0,nt("toolbar").hidden=!0,nt("online").hidden=!1,nt("pause").textContent="\u22EF",nt("pause").setAttribute("aria-label","Race options")),Ci()}catch(i){nt("load").hidden=!0,console.error(i),Un("3D graphics unavailable","Open the game in a browser with WebGL 2 enabled.",[["Acorn Shire",()=>{location.href="./"}]])}}iv();var si=0,Ao;function O0(i){ue!=="garage"||!We||(si=(si+i)%(2*Math.PI),We.turn(si),We.draw(Ht,!0,!1))}nt("turnCar").onclick=()=>O0(Math.PI/4);nt("garage").addEventListener("pointerdown",i=>{i.target!==nt("garage")||!i.isPrimary||(Ao=i.clientX,nt("garage").setPointerCapture(i.pointerId))});nt("garage").addEventListener("pointermove",i=>{if(Ao==null||!i.isPrimary||!nt("garage").hasPointerCapture(i.pointerId))return;let t=i.clientX-Ao;Ao=i.clientX,O0(t*6/Math.min(innerWidth,950))});nt("garage").addEventListener("lostpointercapture",()=>{Ao=null});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
