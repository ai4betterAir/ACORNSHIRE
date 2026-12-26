(()=>{var zc=[[2.81,.96,13,1430,4.54],[2.52,.94,12,1200,4.06],[2.81,.99,16,1110,4.86],[2.68,.95,14,1230,4.4],[3.06,.99,10,2190,4.98],[2.86,1,18,980,4.65],[2.77,.97,12,1620,4.67],[2.68,.94,11,1505,4.49],[2.93,1,17,1040,4.88]],pn=(i,t,e)=>Math.min(e,Math.max(t,i));function Uh(){return{pitch:0,roll:0,heave:0,load:1,stroke:[0,0,0,0],velocity:[0,0,0,0],road:[0,0,0,0],yaw:0,yawRate:0}}function Nh(i,t,e,n=0){let[s,r,o]=zc[i.car],a=i.suspension,l=i.v,c=pn(i.accel,-22,21),h=pn(t*l*l+1.3*i.dx,-32,32),u=13/o,p=pn(n*l*l,-6,6),f=0,g=0,x=0,m=0;for(let d=0;d<4;d++){let y=d%2?1:-1,_=d<2?-1:1,v=i.d-_*s/2,M=pn((Math.abs(i.x+y*r)-6.17)*5,0,1),S=.003*Math.sin(v*1.14+y)+M*(.058+.025*Math.cos(Math.PI*v));a.road[d]=S;let C=S+u*(y*h*.00155-_*c*.0022-p*.004)-a.stroke[d],b=o*o*C-1.43*o*a.velocity[d];a.velocity[d]+=b*e;let w=a.stroke[d]=pn(a.stroke[d]+a.velocity[d]*e,-.107,.122);g+=y*w,x-=_*w,f+=w,m+=Math.max(0,w-S-.024)}a.roll=g/(4*r),a.pitch=x/(2*s),a.heave=f/4,a.load=pn(1+p*.019-m*.46-.35*Math.abs(a.roll),.79,1.09),a.yawRate+=(-97*a.yaw-13*a.yawRate)*e,a.yaw=pn(a.yaw+a.yawRate*e,-.115,.115)}function Fh(i,t,e){for(let n=0;n<i.length;n++)for(let s=n+1;s<i.length;s++){let r=i[n],o=i[s];if(r.done||o.done)continue;let a=o.d-r.d-Math.round((o.d-r.d)/t)*t;if(Math.abs(a)>5.8)continue;let l=o.x-r.x,c=zc[r.car],h=zc[o.car],u=c[1]+h[1]+.13,p=(c[4]+h[4])*.5,f=u-Math.abs(l),g=p-Math.abs(a),x=Math.sign(l)||1,m=Math.sign(a)||1,d=(r.v-o.v)*m;if(f<=0||g+Math.max(0,d*e)<=0)continue;let y=h[3]/(c[3]+h[3]),_=1-y,v=g>f,M;if(v){let S=Math.max(0,(r.dx-o.dx)*x),T=S*1.18;r.dx-=x*T*y,o.dx+=x*T*_;let C=Math.min(.32,f+.012);r.x=pn(r.x-x*C*y,-5.8,5.8),o.x=pn(o.x+x*C*_,-5.8,5.8);let b=Math.min(1.8,S*.28);r.v=Math.max(0,r.v-b*y),o.v=Math.max(0,o.v-b*_),M=S}else{if(d<=0)continue;let S=d*1.14;r.v=pn(r.v-m*S*y,0,65),o.v=pn(o.v+m*S*_,0,65);let T=pn(l*d*.17,-3.8,3.8);r.dx-=T*y,o.dx+=T*_,M=d}if(M>1.1)for(let S of[r,o]){S.contact<=0&&S.contacts++,S.contact=.39;let T=pn(M*.135,0,1.65);S.suspension.yawRate+=(S===r?-1:1)*x*m*T,M>5&&(S.boost=0)}}}var Pn=[{name:"Lighthouse Loop",scene:"bay",length:1200,tag:"Coastal bends",points:[[0,0,0],[0,0,-95],[45,3,-166],[153,8,-169],[208,10,-84],[302,5,-59],[360,2,18],[307,0,95],[207,1,99],[114,4,163],[14,2,114]]},{name:"Alpine Crest",scene:"alps",length:1400,tag:"Mountain switchbacks",points:[[0,1,0],[12,6,-97],[80,14,-159],[152,19,-126],[157,14,-44],[234,9,-39],[293,13,-116],[361,15,-95],[370,9,12],[301,4,85],[218,1,92],[138,2,48],[62,0,103],[4,0,75]]},{name:"Copper Canyon",scene:"mesa",length:1600,tag:"Sweeping desert turns",points:[[0,0,0],[-54,3,-123],[-9,6,-196],[104,3,-173],[199,2,-206],[261,6,-158],[217,11,-47],[275,12,15],[373,8,25],[388,3,104],[298,0,173],[162,5,189],[47,7,147],[41,4,67]]},{name:"Midnight Quay",scene:"night",length:1800,tag:"City lights and chicanes",points:[[0,0,0],[0,0,-132],[50,2,-182],[212,2,-182],[265,1,-126],[240,0,-48],[289,1,0],[405,5,0],[457,4,54],[450,0,161],[380,0,206],[300,1,145],[221,0,148],[151,1,205],[55,0,205],[0,0,149],[51,2,78]]},{name:"Skyspan Bay",scene:"span",biome:0,length:1680,tag:"Cable bridges and marinas",points:[[0,2,0],[0,5,-175],[37,5,-260],[155,1,-284],[225,0,-208],[306,2,-163],[415,4,-202],[502,7,-127],[488,5,-7],[396,4,53],[222,4,53],[147,0,126],[44,1,116],[0,2,62]]},{name:"Cedar Pass",scene:"cedar",biome:1,length:1840,tag:"Forest climbs and galleries",points:[[0,1,0],[0,10,-146],[55,17,-214],[145,24,-189],[172,27,-93],[220,23,-32],[308,17,-82],[360,15,-195],[444,9,-205],[508,4,-127],[486,1,-15],[394,6,81],[284,12,92],[196,9,167],[111,4,149],[48,2,84]]},{name:"Sunstone Circuit",scene:"sunstone",biome:2,length:1960,tag:"Pit straight and desert esses",points:[[0,0,0],[0,0,-212],[64,3,-283],[205,5,-272],[266,10,-192],[358,15,-178],[439,11,-247],[536,8,-207],[594,5,-98],[564,1,66],[480,4,124],[400,5,74],[332,2,13],[194,0,61],[75,0,123],[0,0,76]]},{name:"Prism Marina",scene:"prism",biome:3,length:2040,tag:"Illuminated waterfront",points:[[0,3,0],[0,3,-183],[69,3,-257],[162,4,-231],[237,6,-123],[356,2,-116],[440,3,-215],[562,3,-184],[615,1,-90],[592,2,38],[518,5,87],[387,5,92],[286,2,173],[200,2,162],[154,2,80],[60,3,80]]}],kc=[["Wheels","Factory","Graphite","Bronze","Champion gold","Silver","Glacier blue","Crimson","Emerald","Copper rose","Polar white"],["Stripes","Factory","Clean","Ice white","Sunset","Ocean","Ember","Crown gold","Circuit checks","Aurora"],["Rear aero","Factory","Carbon lip","Race wing","Twin wing"],["Lights","Clear","Ice blue","Amber","Violet","Mint","Rose","Lemon"],["Trim","Standard","Tow loops","Rally lamps","Carbon fins","Aero fences","Pod lamps"],["Spokes","Original","Six spoke","Cross mesh","Turbine","Star ten"]],Bh={6:["Roof","Body colour","Black lacquer","Ivory"],7:["Roof rack","Rails","Touring basket","Clean"],8:["Dorsal fin","Carbon","Body colour","Smooth"],1:["Roof","Rally scoop","Smooth","Painted scoop"],2:["Accents","Sunburst","Ice white","Copper"],3:["Seats","Caramel","Espresso","Ivory"]};function yo(i){return Bh[i]?[...kc,Bh[i]]:kc}var Jd=[[0,2],[3,2],[2,2],[1,2],[4,2],[3,3],[4,3],[0,3],[0,5],[1,4],[3,4],[0,6],[1,5],[3,5],[0,7],[1,6],[5,4],[0,8],[4,4],[1,7],[3,6],[4,5],[0,9],[1,8]],Gn=[{track:0,laps:1,title:"First flag",goal:"Finish one lap"},{track:1,laps:1,title:"Peak boost",goal:"Hit one boost strip",boosts:1},{track:2,laps:1,title:"Desert sprint",goal:"Finish within 49 seconds",limit:49},{track:3,laps:1,title:"City podium",goal:"Finish in the top three",place:3},{track:0,laps:2,title:"Clean coast",goal:"Hit the rails at most twice",hits:2},{track:1,laps:2,title:"Summit run",goal:"Collect four boosts",boosts:4},{track:2,laps:2,title:"Copper chase",goal:"Finish in the top two",place:2},{track:3,laps:2,title:"Harbour final",goal:"Win the night race",place:1},{track:0,laps:1,title:"Coastal shower",weather:"Rain",time:"Day",goal:"Finish with no rail hits",hits:0},{track:1,laps:2,title:"Cloud line",weather:"Mist",time:"Day",goal:"Set a lap under 36 s",fast:36},{track:2,laps:2,title:"Dust runner",weather:"Dust",time:"Sunset",goal:"Reach 185 km/h and finish",peak:185},{track:3,laps:2,title:"Neon spray",weather:"Rain",time:"Night",goal:"Top three with four boosts",place:3,boosts:4},{track:0,laps:3,title:"Golden hour",weather:"Clear",time:"Sunset",goal:"Three laps within 88 s",limit:88},{track:1,laps:3,title:"Mountain storm",weather:"Rain",time:"Day",goal:"Six boosts, at most four hits",boosts:6,hits:4},{track:2,laps:3,title:"Canyon rally",weather:"Dust",time:"Day",goal:"Top two and a lap under 43 s",place:2,fast:43},{track:3,laps:3,title:"Midnight crown",weather:"Rain",time:"Night",goal:"Win \xB7 6 boosts \xB7 max 3 hits",place:1,boosts:6,hits:3},{track:4,title:"Bridge sprint",weather:"Clear",time:"Day",laps:2,goal:"Top three \xB7 195 km/h",place:3,peak:195},{track:5,title:"Forest ascent",weather:"Clear",time:"Day",laps:2,goal:"Two laps \xB7 max one rail hit",hits:1},{track:6,title:"Slipstream cup",weather:"Clear",time:"Sunset",laps:2,goal:"Top two \xB7 6 boosts",place:2,boosts:6},{track:7,title:"Prism pursuit",weather:"Clear",time:"Night",laps:2,goal:"Podium \xB7 lap under 48 s",place:3,fast:48},{track:4,title:"Crosswind",weather:"Rain",time:"Sunset",laps:3,goal:"At least 2 boosts each lap",each:2},{track:5,title:"Cloud forest",weather:"Mist",time:"Day",laps:3,goal:"Top two \xB7 max 3 rail hits",place:2,hits:3},{track:6,title:"Dust endurance",weather:"Dust",time:"Day",laps:3,goal:"Beat 143 s \xB7 8 boosts",limit:143,boosts:8},{track:7,title:"Marina masters",weather:"Rain",time:"Night",laps:3,goal:"Win \xB7 8 boosts \xB7 max 3 hits",place:1,boosts:8,hits:3}];function Oh(i,t,e){return t.done>0&&(!i.each||t.lapBoosts?.length===i.laps&&t.lapBoosts.every(n=>n>=i.each))&&e<=(i.place??4)&&t.done<=(i.limit??1/0)&&t.boosts>=(i.boosts??0)&&t.hits<=(i.hits??1/0)&&(!i.fast||t.fastest<i.fast)&&(!i.peak||t.peak>=i.peak)}function cr(i,t){if(i===6||t<2||i===0&&t===4)return 0;if(i===5&&t<4)return t===2?2:5;let e=Jd.findIndex(([n,s])=>i===n&&t===s);return e<0?i===1?3:6:e+1}function zh(i){let t=[];return kc.forEach(([e,...n],s)=>n.forEach((r,o)=>{i>0&&cr(s,o)===i&&t.push(e.toLowerCase()+" \xB7 "+r)})),t.join(" and ")}function Vc(i,t,e){let n=[];return i.each&&n.push(t.lapBoosts.some(s=>s<i.each)?"Lap target missed":"Lap boosts "+(t.boosts-t.lastBoosts)+"/"+i.each),i.place&&n.push(i.place===1?"Win":"Top "+i.place),i.boosts&&n.push("Boosts "+t.boosts+"/"+i.boosts),i.hits===0?n.push(t.hits?"Rail touched":"Keep clear of rails"):i.hits!=null&&n.push("Hits "+t.hits+"/"+i.hits),i.peak&&n.push("Peak "+t.peak+"/"+i.peak+" km/h"),i.fast&&n.push("Lap "+(Number.isFinite(t.fastest)?t.fastest.toFixed(2):"\u2013")+" / "+i.fast+" s"),i.limit&&n.push(Math.max(0,i.limit-Math.max(0,e)).toFixed(1)+" s left"),n.join(" \xB7 ")||i.goal}function Gc(i,t,e,n){return n>=0?"cup-"+n:i+"-"+t+(e==="Clear"?"":"-"+e)}function kh(i){let t={completed:0,times:{},drivers:[]},e={};try{e=JSON.parse(i)||{}}catch{}Number.isInteger(e.completed)&&e.completed>=0&&e.completed<=Gn.length&&(t.completed=e.completed);for(let[r,o]of Object.entries(e.times||{}))/^(?:[0-7]-[12](?:-Rain|-Dust|-Mist)?|cup-(?:[0-9]|1[0-9]|2[0-3]))$/.test(r)&&Number.isFinite(o)&&o>0&&(t.times[r]=o);let n=r=>Number.isInteger(r)&&r>=0&&r<vo.length;function s(r,o){return{color:n(r?.color)?r.color:vo[o],kit:yo(o).map((a,l)=>{let c=r?.kit?.[l];return Number.isInteger(c)&&c>=0&&c<a.length-1&&cr(l,c)<=t.completed?c:0})}}for(let r=0;r<2;r++){let o=e.drivers?.[r],a=n(o?.car)?o.car:r,l={};for(let c=0;c<vo.length;c++)c!==a&&o?.setups?.[c]&&(l[c]=s(o.setups[c],c));t.drivers.push({car:a,...s(o,a),setups:l})}return t}var vo=[0,1,2,5,3,4,6,7,8];function Hc(i){return{color:vo[i],kit:yo(i).map(()=>0)}}function Vh(i,t){i.car!==t&&(i.setups[i.car]={color:i.color,kit:i.kit},Object.assign(i,{car:t},i.setups[t]??Hc(t)),delete i.setups[t])}var cn=[{name:"Marlin GT",type:"All-round coup\xE9",max:53,acc:11,grip:1.02},{name:"Kestrel R",type:"Agile rally hatch",max:49,acc:13,grip:1.22},{name:"Skyrill S",type:"Long-tail racer",max:57,acc:9,grip:.88},{name:"Solara RS",type:"Open speedster",max:54,acc:12,grip:1.08},{name:"Ridgeline X",type:"4\xD74 rally truck",max:48,acc:14,grip:1.31},{name:"Vortex P1",type:"Track prototype",max:60,acc:8,grip:.93},{name:"Sable V8",type:"Heritage fastback",max:56,acc:11.5,grip:.97},{name:"Tern XR",type:"Rally estate",max:51,acc:13.4,grip:1.24},{name:"Lucent LM",type:"Endurance prototype",max:61,acc:8.8,grip:.95}],si=["#be1026","#1262c8","#ffb91c","#007774","#e2e5eb","#812894","#ff591b","#90cc22","#14dce5"],Xt=1200,bi=Xt*2,Mi=[[88,-3],[271,3],[492,-2.8],[698,3],[901,-3],[1082,2.5]],Gh=Mi;function lr(i,t=2){Xt=Pn[i].length,bi=Xt*t,Mi=i===0?Gh:Gh.map(([e,n],s)=>[Math.round((e+s*4)*Xt/1200),n*(i%2?-1:1)])}var ke=(i,t,e)=>Math.max(t,Math.min(e,i));function gs(i,t,e){return{car:i,color:t,x:e?2.6:-2.6,d:0,v:0,dx:0,boost:0,hit:0,turn:0,done:0,brake:!1,boosts:0,hits:0,throttle:0,slip:0,accel:0,draft:0,contacts:0,contact:0,suspension:Uh(),peak:0,splits:[],lapBoosts:[],lastBoosts:0,last:0,fastest:1/0,passLane:0,passUntil:-1/0}}var hr={Clear:{grip:1,drive:1,stop:1,sight:115,pace:1},Rain:{grip:.72,drive:.81,stop:.71,sight:83,pace:.916},Mist:{grip:.91,drive:.95,stop:.91,sight:58,pace:.962},Dust:{grip:.81,drive:.86,stop:.82,sight:75,pace:.944}},Wc=[{name:"Apex",pace:48.8,line:1.1,vision:1,attack:.95,pads:[0,2,3,5]},{name:"Comet",pace:47.5,line:-1.9,vision:.84,attack:1.12,pads:[1,2,4]},{name:"Reef",pace:44.6,line:2.3,vision:1.1,attack:.86,pads:[0,3,4]}];function Hh(i,t="Club"){return i<0?{Rookie:-10,Club:0,Expert:7}[t]??0:i<8?-8+i*1.3:i<16?-4+(i-8)*1.35:1.6+(i-16)*.65}function Wh(i,t){return t.grip*i.suspension.load*(1+(cn[i.car].grip-1)*.55)*(Math.abs(i.x)>5.19?.8:1)}function Xh(i,t,e){return Math.sqrt(31*Wh(i,e)/Math.max(.001,Math.abs(t)))}function Xc(i,t,e,n=1){let s=72,r=0,o=0,a=Math.min(t.sight,14+i.v*1.72*n);for(let l=0;l<=a;l+=9){let c=e(i.d+l),h=Xh(i,c,t),u=Math.sqrt(h*h+28*t.stop*Math.max(0,l-i.v*.19));u<s&&(s=u,r=c,o=l)}return{speed:s,curve:r,distance:o}}function Kd(i,t){if(i.v<16)return 0;let e=0;for(let n of t){let s=n.d-i.d;n.done||s<4.6||s>22||(e=Math.max(e,(1-Math.abs(n.x-i.x)/1.65)*(1-(s-4.6)/17.4)))}return e}function jd(i,t,e,n,s,r=hr.Clear,o=0,a=0){if(i.done)return;let l=cn[i.car],c=i.v,h=Wh(i,r);i.draft=a,i.contact=Math.max(0,i.contact-n),i.boost=Math.max(0,i.boost-n),i.hit=Math.max(0,i.hit-n),i.brake=!!t.brake,i.brake&&(i.boost=0);let u=t.steer??+!!t.right-+!!t.left;i.turn+=(u-i.turn)*(1-Math.exp(-n*(12-c*.085)*r.grip));let p=Xh(i,e,r),f=c/p,g=ke(.59*f*f+.18*Math.abs(i.turn),0,.93),x=Math.sqrt(1-g*g),m=i.boost?65:l.max*r.pace*(t.gas?1:.6),d=t.gas||i.boost?1:.59;i.throttle=i.brake?0:i.throttle+(d-i.throttle)*(1-Math.exp(-n*10));let y=.34+c*c*.00131*(1-.55*a),_=l.acc*i.throttle*(1-.16*c/l.max)+(i.boost?11:0)+a*1.55,v=Math.min(_,(i.boost?24:14)*r.drive*x),M=20.5*r.stop*(.42+.58*x),S=ke((f-1)*1.4,0,1),T=Math.abs(i.x)>5.19,C=(i.brake?-M:c>m+.01?-4.8:v)-y-o*9.81-S*9-(T?2.65:0);i.v=ke(c+(i.hit>0?Math.min(-3,C):C)*n,0,Math.max(c,m)),i.accel=(i.v-c)/n,i.slip=S,i.peak=Math.max(i.peak,Math.round(i.v*3.6));let b=ke(-e*c*c*(.063+.039*S)/h,-8,8),w=(1-.39*S)*(i.brake?.81:1),P=Math.abs(u)<.01?ke(i.x*(c<35?.89:.43),-4,4):0,A=(i.turn*9.9*h*w-P)*Math.min(1,i.v/7)+b;if(i.dx+=(A-i.dx)*(1-Math.exp(-n*7.8*h)),i.x+=i.dx*n,Math.abs(i.x)>5.8){if(!i.hit){let D=Math.abs(i.dx);i.v*=ke(.965-.049*D-.25*D/Math.max(12,c),.49,.935),i.suspension.yawRate+=Math.sign(i.x)*Math.min(1.8,D*.28),i.hits++,i.hit=.29+.06*Math.min(9,D)}i.x=Math.sign(i.x)*5.64,i.dx=-Math.sign(i.x)*Math.min(4,1.9+Math.abs(i.dx)*.22),i.boost=0}let L=i.d;i.d+=n*(i.v+c)*.5;for(let[D,N]of Mi){let X=D+Math.floor(L/Xt)*Xt;L<X&&i.d>=X&&Math.abs(N-i.x)<1.85&&(i.brake||(i.boost=2.15),i.boosts++)}let O=(i.splits.length+1)*Xt;if(i.d>=O){let D=s-(i.d-O)/Math.max(.1,(c+i.v)*.5),N=D-i.last;i.splits.push(N),i.lapBoosts.push(i.boosts-i.lastBoosts),i.lastBoosts=i.boosts,i.fastest=Math.min(i.fastest,N),i.last=D,i.d>=bi&&(i.done=D,i.d=bi,i.v=0)}}function Qd(i,t,e,n=0,s=hr.Clear,r=()=>e,o=[]){let a=Wc[t],l=Xc(i,s,r,a.vision),c=(i.d%Xt+Xt)%Xt,h=Mi.findIndex(([S])=>S>c),u=h<0?0:h,p=Mi[u][0]-c+(h<0?Xt:0),f=ke(r(i.d+9)*115,-2.65,2.65),g=a.line*.58+f;l.distance>30&&(g=a.line*.42-Math.sign(l.curve)*2.3),p<62&&(a.pads.includes(u)||n>2&&t===0)&&l.speed>24&&(g=Mi[u][1]);let x=Math.min(a.pace+n,cn[i.car].max)*s.pace,m=null,d=1/0;for(let S of o){if(S===i||S.done)continue;let T=S.d-i.d;T>0&&T<d&&T<22&&Math.abs(S.x-i.x)<2.45&&(m=S,d=T)}if(m&&i.d>=i.passUntil&&(i.v>m.v-.8||d<10)){let S=[m.x-2.93,m.x+2.93].filter(T=>Math.abs(T)<4.83&&!o.some(C=>C!==i&&!C.done&&Math.abs(C.d-i.d)<13&&Math.abs(T-C.x)<2.32));S.length?(i.passLane=S.sort((T,C)=>Math.abs(g-T)-Math.abs(g-C))[0],i.passUntil=i.d+Math.max(25,i.v*1.24)):x=Math.min(x,Math.max(0,m.v+(d-8)*.73))}i.d<i.passUntil&&(g=i.passLane);for(let S of o)S===i||S.done||Math.abs(S.d-i.d)>5.3||Math.abs(S.x-g)>2.42||(g=ke(S.x+(i.x>=S.x?2.55:-2.55),-4.85,4.85));let y=g-i.x-i.dx*.23+e*i.v*i.v*.016/s.grip,_=l.speed*(a.attack+.17+n*.026),v=Math.min(x,_),M=i.v>_+2.1||m&&d<7&&i.v>x+2;return{steer:ke(y*.56,-1,1),gas:!M&&i.v<v,brake:M}}function qh(i,t,e,n,s,r,o,a,l=!1){let c=l?i.slice(0,1):i,h=c.map((p,f)=>t[f]||Qd(p,f-1,e(p.d),a,o,e,i));l||Fh(c,Xt,s);let u=c.map(p=>l?0:Kd(p,i));c.forEach((p,f)=>{jd(p,h[f],e(p.d),s,r,o,n(p.d),u[f]),Nh(p,e(p.d),s,(n(p.d+2)-n(p.d-2))/4)})}var ur=["Chase","Cinematic","Bonnet","Cockpit"];function fr(i,t=!1){let e={camera:"Chase",skill:"Club",quality:"Auto",weather:"Clear",time:"Circuit",volume:35,motion:!t},n;try{n=JSON.parse(i)}catch{return e}if(!n)return e;for(let[s,r]of Object.entries({camera:ur,skill:["Rookie","Club","Expert"],quality:["Auto","Economy","Balanced","High"],weather:["Clear","Rain","Mist","Dust"],time:["Circuit","Day","Sunset","Night"],motion:[!0,!1]}))r.includes(n[s])&&(e[s]=n[s]);return Number.isInteger(n.volume)&&(e.volume=ke(n.volume,0,100)),e}var tp=[[860,7300,6,.43],[1050,7950,4,.71],[1130,8950,10,.35],[920,8100,8,.53],[680,5400,8,.84],[1240,9700,6,.26],[760,6950,8,.66],[975,7850,5,.53],[1160,9390,10,.31]];function qc(i){let[t,e,n,s]=tp[i.car],r=i.v/cn[i.car].max,o=[.205,.352,.51,.68,.843,1.12],a=o.findIndex(u=>r<u),l=a<0?5:a,c=ke(r/o[l],0,1),h=Math.round(t+(e-t)*c);return{rpm:h,gear:l+1,rev:c,frequency:h*n/120,edge:s}}function Yh(){let i,t,e=[],n,s;function r(){i=new AudioContext,t=i.createGain(),t.gain.value=0,t.connect(i.destination);let a=i.createBuffer(1,i.sampleRate*2,i.sampleRate),l=a.getChannelData(0);for(let u=0;u<l.length;u++)l[u]=Math.random()*2-1;function c(u,p,f){let g=i.createBiquadFilter(),x=i.createGain();return g.type=p,g.frequency.value=f,x.gain.value=0,u.connect(g).connect(x).connect(t),u.start(),{source:u,level:x.gain,hz:g.frequency}}let h=u=>{let p=i.createBufferSource();return p.buffer=a,p.loop=!0,c(p,"bandpass",u)};n=h(3100),e=[0,1].map(()=>{let u=i.createOscillator(),p=i.createOscillator();return u.setPeriodicWave(i.createPeriodicWave(new Float32Array(9),new Float32Array([0,1,.56,.31,.2,.3,.1,.11,.04]))),p.type="triangle",{high:c(u,"lowpass",800),low:c(p,"lowpass",360),tyre:h(1600)}})}function o(a,l,c=.045){a.setTargetAtTime(l,i.currentTime,c)}return{start(a){if(clearTimeout(s),!!a)try{i||r(),i.state==="suspended"&&i.resume().catch(()=>{})}catch{t=null}},quiet(){t&&(o(t.gain,0,.012),clearTimeout(s),s=setTimeout(()=>i.suspend().catch(()=>{}),320))},update(a,l,c){if(!t)return;let h=document.hidden||!document.hasFocus()?0:c.volume;o(t.gain,h/(l.length===2?160:100),.025),o(n.level,c.weather==="Rain"?.068:0),e.forEach(({high:u,low:p,tyre:f},g)=>{let x=l[g],m=a[g];if(!x||m.done){for(let M of[u,p,f])o(M.level,0);return}let{frequency:d,edge:y,rev:_}=qc(m),v=m.brake?.13:m.boost?1.1:x.gas?1:.55;o(u.source.frequency,d),o(p.source.frequency,d*.5),o(u.hz,200+_*1150+v*y*1650),o(u.level,.042+v*(.07+.09*_)),o(p.level,.12*y+.085*v),o(f.hz,m.brake?1170+_*470:m.boost?2700:630),o(f.level,Math.min(1,m.v/11)*(m.brake?.31:m.hit?.27:m.boost?.18:.03+Math.abs(m.turn)*.08+m.slip*.13))})}}}var vu=0,El=1,yu=2;var to=1,Mu=2,Yn=3,di=0,$e=1,he=2,mi=0,Zi=1,ts=2,Al=3,Cl=4,bu=5,Ii=100,Su=101,wu=102,Tu=103,Eu=104,Au=200,Cu=201,Ru=202,Iu=203,qo=204,Yo=205,Pu=206,Du=207,Lu=208,Uu=209,Nu=210,Fu=211,Bu=212,Ou=213,zu=214,ba=0,Sa=1,wa=2,$i=3,Ta=4,Ea=5,Aa=6,Ca=7,Ra=0,ku=1,Vu=2,gi=0,Gu=1,Hu=2,Wu=3,Xu=4,qu=5,Yu=6,Zu=7;var Rl=300,es=301,ns=302,Zs=303,Ia=304,eo=306,Pi=1e3,Ri=1001,Fs=1002,Qe=1003,$u=1004;var no=1005;var ln=1006,Pa=1007;var Bi=1008;var On=1009,Il=1010,Pl=1011,$s=1012,Da=1013,Oi=1014,zn=1015,Js=1016,La=1017,Ua=1018,Ks=1020,Dl=35902,Ll=35899,Ul=1021,Nl=1022,Cn=1023,Bs=1026,js=1027,Na=1028,Fa=1029,Fl=1030,Ba=1031;var Oa=1033,io=33776,so=33777,ro=33778,oo=33779,za=35840,ka=35841,Va=35842,Ga=35843,Ha=36196,Wa=37492,Xa=37496,qa=37808,Ya=37809,Za=37810,$a=37811,Ja=37812,Ka=37813,ja=37814,Qa=37815,tc=37816,ec=37817,nc=37818,ic=37819,sc=37820,rc=37821,oc=36492,ac=36494,cc=36495,lc=36283,hc=36284,uc=36285,fc=36286;var Er=2300,Zo=2301,Wo=2302,vl=2400,yl=2401,Ml=2402;var Ju=3200,Ku=3201;var dc=0,ju=1,xi="",Ie="srgb",Ji="srgb-linear",Ar="linear",pe="srgb";var Yi=7680;var bl=519,Qu=512,tf=513,ef=514,Bl=515,nf=516,sf=517,rf=518,of=519,$o=35044,Ol=35048;var zl="300 es",Fn=2e3,Cr=2001;var pi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Zh=1234567,br=Math.PI/180,Os=180/Math.PI;function ui(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ke[i&255]+Ke[i>>8&255]+Ke[i>>16&255]+Ke[i>>24&255]+"-"+Ke[t&255]+Ke[t>>8&255]+"-"+Ke[t>>16&15|64]+Ke[t>>24&255]+"-"+Ke[e&63|128]+Ke[e>>8&255]+"-"+Ke[e>>16&255]+Ke[e>>24&255]+Ke[n&255]+Ke[n>>8&255]+Ke[n>>16&255]+Ke[n>>24&255]).toLowerCase()}function te(i,t,e){return Math.max(t,Math.min(e,i))}function kl(i,t){return(i%t+t)%t}function ep(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function np(i,t,e){return i!==t?(e-i)/(t-i):0}function Sr(i,t,e){return(1-e)*i+e*t}function ip(i,t,e,n){return Sr(i,t,1-Math.exp(-e*n))}function sp(i,t=1){return t-Math.abs(kl(i,t*2)-t)}function rp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function op(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function ap(i,t){return i+Math.floor(Math.random()*(t-i+1))}function cp(i,t){return i+Math.random()*(t-i)}function lp(i){return i*(.5-Math.random())}function hp(i){i!==void 0&&(Zh=i);let t=Zh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function up(i){return i*br}function fp(i){return i*Os}function dp(i){return(i&i-1)===0&&i!==0}function pp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function mp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function gp(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),p=o((t-n)/2),f=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*p,a*c);break;case"YZY":i.set(l*p,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*p,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Nn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function fe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ao={DEG2RAD:br,RAD2DEG:Os,generateUUID:ui,clamp:te,euclideanModulo:kl,mapLinear:ep,inverseLerp:np,lerp:Sr,damp:ip,pingpong:sp,smoothstep:rp,smootherstep:op,randInt:ap,randFloat:cp,randFloatSpread:lp,seededRandom:hp,degToRad:up,radToDeg:fp,isPowerOfTwo:dp,ceilPowerOfTwo:pp,floorPowerOfTwo:mp,setQuaternionFromProperEuler:gp,normalize:fe,denormalize:Nn},Et=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},rn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],p=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=p,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==p||c!==f||h!==g){let m=1-a,d=l*p+c*f+h*g+u*x,y=d>=0?1:-1,_=1-d*d;if(_>Number.EPSILON){let M=Math.sqrt(_),S=Math.atan2(M,d*y);m=Math.sin(m*S)/M,a=Math.sin(a*S)/M}let v=a*y;if(l=l*m+p*v,c=c*m+f*v,h=h*m+g*v,u=u*m+x*v,m===1-a){let M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],p=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*f-c*p,t[e+1]=l*g+h*p+c*u-a*f,t[e+2]=c*g+h*f+a*p-l*u,t[e+3]=h*g-a*u-l*p-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),p=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=p*h*u+c*f*g,this._y=c*f*u-p*h*g,this._z=c*h*g+p*f*u,this._w=c*h*u-p*f*g;break;case"YXZ":this._x=p*h*u+c*f*g,this._y=c*f*u-p*h*g,this._z=c*h*g-p*f*u,this._w=c*h*u+p*f*g;break;case"ZXY":this._x=p*h*u-c*f*g,this._y=c*f*u+p*h*g,this._z=c*h*g+p*f*u,this._w=c*h*u-p*f*g;break;case"ZYX":this._x=p*h*u-c*f*g,this._y=c*f*u+p*h*g,this._z=c*h*g-p*f*u,this._w=c*h*u+p*f*g;break;case"YZX":this._x=p*h*u+c*f*g,this._y=c*f*u+p*h*g,this._z=c*h*g-p*f*u,this._w=c*h*u-p*f*g;break;case"XZY":this._x=p*h*u-c*f*g,this._y=c*f*u-p*h*g,this._z=c*h*g+p*f*u,this._w=c*h*u+p*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],p=n+a+u;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,p=Math.sin(e*h)/c;return this._w=o*u+this._w*p,this._x=n*u+this._x*p,this._y=s*u+this._y*p,this._z=r*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($h.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($h.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Yc.copy(this).projectOnVector(t),this.sub(Yc)}reflect(t){return this.sub(Yc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Yc=new z,$h=new rn,Jt=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],p=n[2],f=n[5],g=n[8],x=s[0],m=s[3],d=s[6],y=s[1],_=s[4],v=s[7],M=s[2],S=s[5],T=s[8];return r[0]=o*x+a*y+l*M,r[3]=o*m+a*_+l*S,r[6]=o*d+a*v+l*T,r[1]=c*x+h*y+u*M,r[4]=c*m+h*_+u*S,r[7]=c*d+h*v+u*T,r[2]=p*x+f*y+g*M,r[5]=p*m+f*_+g*S,r[8]=p*d+f*v+g*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,p=a*l-h*r,f=c*r-o*l,g=e*u+n*p+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=p*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Zc.makeScale(t,e)),this}rotate(t){return this.premultiply(Zc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Zc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Zc=new Jt;function Vl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function zs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function af(){let i=zs("canvas");return i.style.display="block",i}var Jh={};function ks(i){i in Jh||(Jh[i]=!0,console.warn(i))}function cf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Kh=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jh=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xp(){let i={enabled:!0,workingColorSpace:Ji,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===pe&&(s.r=fi(s.r),s.g=fi(s.g),s.b=fi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pe&&(s.r=Ns(s.r),s.g=Ns(s.g),s.b=Ns(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===xi?Ar:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ks("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ks("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ji]:{primaries:t,whitePoint:n,transfer:Ar,toXYZ:Kh,fromXYZ:jh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ie},outputColorSpaceConfig:{drawingBufferColorSpace:Ie}},[Ie]:{primaries:t,whitePoint:n,transfer:pe,toXYZ:Kh,fromXYZ:jh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ie}}}),i}var oe=xp();function fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ns(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var xs,Jo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{xs===void 0&&(xs=zs("canvas")),xs.width=t.width,xs.height=t.height;let s=xs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=xs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=zs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=fi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(fi(e[n]/255)*255):e[n]=fi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},_p=0,Vs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=ui(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push($c(s[o].image)):r.push($c(s[o]))}else r=$c(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function $c(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Jo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var vp=0,Jc=new z,qe=class i extends pi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ri,s=Ri,r=ln,o=Bi,a=Cn,l=On,c=i.DEFAULT_ANISOTROPY,h=xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=ui(),this.name="",this.source=new Vs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Jc).x}get height(){return this.source.getSize(Jc).y}get depth(){return this.source.getSize(Jc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Rl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Pi:t.x=t.x-Math.floor(t.x);break;case Ri:t.x=t.x<0?0:1;break;case Fs:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Pi:t.y=t.y-Math.floor(t.y);break;case Ri:t.y=t.y<0?0:1;break;case Fs:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};qe.DEFAULT_IMAGE=null;qe.DEFAULT_MAPPING=Rl;qe.DEFAULT_ANISOTROPY=1;var Se=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],p=l[1],f=l[5],g=l[9],x=l[2],m=l[6],d=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,v=(f+1)/2,M=(d+1)/2,S=(h+p)/4,T=(u+x)/4,C=(g+m)/4;return _>v&&_>M?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=S/n,r=T/n):v>M?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=S/s,r=C/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=T/r,s=C/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(p-h)*(p-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-x)/y,this.z=(p-h)/y,this.w=Math.acos((c+f+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ko=class extends pi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new qe(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:ln,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Vs(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},bn=class extends Ko{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Rr=class extends qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var jo=class extends qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wn=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Dn):Dn.fromBufferAttribute(r,o),Dn.applyMatrix4(t.matrixWorld),this.expandByPoint(Dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Mo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Mo.copy(n.boundingBox)),Mo.applyMatrix4(t.matrixWorld),this.union(Mo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Dn),Dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(dr),bo.subVectors(this.max,dr),_s.subVectors(t.a,dr),vs.subVectors(t.b,dr),ys.subVectors(t.c,dr),Si.subVectors(vs,_s),wi.subVectors(ys,vs),Hi.subVectors(_s,ys);let e=[0,-Si.z,Si.y,0,-wi.z,wi.y,0,-Hi.z,Hi.y,Si.z,0,-Si.x,wi.z,0,-wi.x,Hi.z,0,-Hi.x,-Si.y,Si.x,0,-wi.y,wi.x,0,-Hi.y,Hi.x,0];return!Kc(e,_s,vs,ys,bo)||(e=[1,0,0,0,1,0,0,0,1],!Kc(e,_s,vs,ys,bo))?!1:(So.crossVectors(Si,wi),e=[So.x,So.y,So.z],Kc(e,_s,vs,ys,bo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ri=[new z,new z,new z,new z,new z,new z,new z,new z],Dn=new z,Mo=new Wn,_s=new z,vs=new z,ys=new z,Si=new z,wi=new z,Hi=new z,dr=new z,bo=new z,So=new z,Wi=new z;function Kc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Wi.fromArray(i,r);let a=s.x*Math.abs(Wi.x)+s.y*Math.abs(Wi.y)+s.z*Math.abs(Wi.z),l=t.dot(Wi),c=e.dot(Wi),h=n.dot(Wi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var yp=new Wn,pr=new z,jc=new z,Di=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):yp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;pr.subVectors(t,this.center);let e=pr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(pr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(jc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(pr.copy(t.center).add(jc)),this.expandByPoint(pr.copy(t.center).sub(jc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},oi=new z,Qc=new z,wo=new z,Ti=new z,tl=new z,To=new z,el=new z,Qo=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,oi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=oi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(oi.copy(this.origin).addScaledVector(this.direction,e),oi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Qc.copy(t).add(e).multiplyScalar(.5),wo.copy(e).sub(t).normalize(),Ti.copy(this.origin).sub(Qc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(wo),a=Ti.dot(this.direction),l=-Ti.dot(wo),c=Ti.lengthSq(),h=Math.abs(1-o*o),u,p,f,g;if(h>0)if(u=o*l-a,p=o*a-l,g=r*h,u>=0)if(p>=-g)if(p<=g){let x=1/h;u*=x,p*=x,f=u*(u+o*p+2*a)+p*(o*u+p+2*l)+c}else p=r,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*l)+c;else p=-r,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*l)+c;else p<=-g?(u=Math.max(0,-(-o*r+a)),p=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+p*(p+2*l)+c):p<=g?(u=0,p=Math.min(Math.max(-r,-l),r),f=p*(p+2*l)+c):(u=Math.max(0,-(o*r+a)),p=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+p*(p+2*l)+c);else p=o>0?-r:r,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Qc).addScaledVector(wo,p),f}intersectSphere(t,e){oi.subVectors(t.center,this.origin);let n=oi.dot(this.direction),s=oi.dot(oi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-p.z)*u,l=(t.max.z-p.z)*u):(a=(t.max.z-p.z)*u,l=(t.min.z-p.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,oi)!==null}intersectTriangle(t,e,n,s,r){tl.subVectors(e,t),To.subVectors(n,t),el.crossVectors(tl,To);let o=this.direction.dot(el),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ti.subVectors(this.origin,t);let l=a*this.direction.dot(To.crossVectors(Ti,To));if(l<0)return null;let c=a*this.direction.dot(tl.cross(Ti));if(c<0||l+c>o)return null;let h=-a*Ti.dot(el);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},re=class i{constructor(t,e,n,s,r,o,a,l,c,h,u,p,f,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,p,f,g,x,m)}set(t,e,n,s,r,o,a,l,c,h,u,p,f,g,x,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=p,d[3]=f,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ms.setFromMatrixColumn(t,0).length(),r=1/Ms.setFromMatrixColumn(t,1).length(),o=1/Ms.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let p=o*h,f=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=p-x*c,e[9]=-a*l,e[2]=x-p*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){let p=l*h,f=l*u,g=c*h,x=c*u;e[0]=p+x*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=x+p*a,e[10]=o*l}else if(t.order==="ZXY"){let p=l*h,f=l*u,g=c*h,x=c*u;e[0]=p-x*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=x-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let p=o*h,f=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=p*c+x,e[1]=l*u,e[5]=x*c+p,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let p=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-p*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=p-x*u}else if(t.order==="XZY"){let p=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=p*u+x,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=x*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Mp,t,bp)}lookAt(t,e,n){let s=this.elements;return mn.subVectors(t,e),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),Ei.crossVectors(n,mn),Ei.lengthSq()===0&&(Math.abs(n.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),Ei.crossVectors(n,mn)),Ei.normalize(),Eo.crossVectors(mn,Ei),s[0]=Ei.x,s[4]=Eo.x,s[8]=mn.x,s[1]=Ei.y,s[5]=Eo.y,s[9]=mn.y,s[2]=Ei.z,s[6]=Eo.z,s[10]=mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],p=n[9],f=n[13],g=n[2],x=n[6],m=n[10],d=n[14],y=n[3],_=n[7],v=n[11],M=n[15],S=s[0],T=s[4],C=s[8],b=s[12],w=s[1],P=s[5],A=s[9],L=s[13],O=s[2],D=s[6],N=s[10],X=s[14],U=s[3],K=s[7],at=s[11],it=s[15];return r[0]=o*S+a*w+l*O+c*U,r[4]=o*T+a*P+l*D+c*K,r[8]=o*C+a*A+l*N+c*at,r[12]=o*b+a*L+l*X+c*it,r[1]=h*S+u*w+p*O+f*U,r[5]=h*T+u*P+p*D+f*K,r[9]=h*C+u*A+p*N+f*at,r[13]=h*b+u*L+p*X+f*it,r[2]=g*S+x*w+m*O+d*U,r[6]=g*T+x*P+m*D+d*K,r[10]=g*C+x*A+m*N+d*at,r[14]=g*b+x*L+m*X+d*it,r[3]=y*S+_*w+v*O+M*U,r[7]=y*T+_*P+v*D+M*K,r[11]=y*C+_*A+v*N+M*at,r[15]=y*b+_*L+v*X+M*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],p=t[10],f=t[14],g=t[3],x=t[7],m=t[11],d=t[15];return g*(+r*l*u-s*c*u-r*a*p+n*c*p+s*a*f-n*l*f)+x*(+e*l*f-e*c*p+r*o*p-s*o*f+s*c*h-r*l*h)+m*(+e*c*u-e*a*f-r*o*u+n*o*f+r*a*h-n*c*h)+d*(-s*a*h-e*l*u+e*a*p+s*o*u-n*o*p+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],p=t[10],f=t[11],g=t[12],x=t[13],m=t[14],d=t[15],y=u*m*c-x*p*c+x*l*f-a*m*f-u*l*d+a*p*d,_=g*p*c-h*m*c-g*l*f+o*m*f+h*l*d-o*p*d,v=h*x*c-g*u*c+g*a*f-o*x*f-h*a*d+o*u*d,M=g*u*l-h*x*l-g*a*p+o*x*p+h*a*m-o*u*m,S=e*y+n*_+s*v+r*M;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/S;return t[0]=y*T,t[1]=(x*p*r-u*m*r-x*s*f+n*m*f+u*s*d-n*p*d)*T,t[2]=(a*m*r-x*l*r+x*s*c-n*m*c-a*s*d+n*l*d)*T,t[3]=(u*l*r-a*p*r-u*s*c+n*p*c+a*s*f-n*l*f)*T,t[4]=_*T,t[5]=(h*m*r-g*p*r+g*s*f-e*m*f-h*s*d+e*p*d)*T,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*d-e*l*d)*T,t[7]=(o*p*r-h*l*r+h*s*c-e*p*c-o*s*f+e*l*f)*T,t[8]=v*T,t[9]=(g*u*r-h*x*r-g*n*f+e*x*f+h*n*d-e*u*d)*T,t[10]=(o*x*r-g*a*r+g*n*c-e*x*c-o*n*d+e*a*d)*T,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*f-e*a*f)*T,t[12]=M*T,t[13]=(h*x*s-g*u*s+g*n*p-e*x*p-h*n*m+e*u*m)*T,t[14]=(g*a*s-o*x*s-g*n*l+e*x*l+o*n*m-e*a*m)*T,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*p+e*a*p)*T,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,p=r*c,f=r*h,g=r*u,x=o*h,m=o*u,d=a*u,y=l*c,_=l*h,v=l*u,M=n.x,S=n.y,T=n.z;return s[0]=(1-(x+d))*M,s[1]=(f+v)*M,s[2]=(g-_)*M,s[3]=0,s[4]=(f-v)*S,s[5]=(1-(p+d))*S,s[6]=(m+y)*S,s[7]=0,s[8]=(g+_)*T,s[9]=(m-y)*T,s[10]=(1-(p+x))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ms.set(s[0],s[1],s[2]).length(),o=Ms.set(s[4],s[5],s[6]).length(),a=Ms.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ln.copy(this);let c=1/r,h=1/o,u=1/a;return Ln.elements[0]*=c,Ln.elements[1]*=c,Ln.elements[2]*=c,Ln.elements[4]*=h,Ln.elements[5]*=h,Ln.elements[6]*=h,Ln.elements[8]*=u,Ln.elements[9]*=u,Ln.elements[10]*=u,e.setFromRotationMatrix(Ln),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Fn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),p=(e+t)/(e-t),f=(n+s)/(n-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===Fn)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Cr)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Fn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),p=-(e+t)/(e-t),f=-(n+s)/(n-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===Fn)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Cr)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ms=new z,Ln=new re,Mp=new z(0,0,0),bp=new z(1,1,1),Ei=new z,Eo=new z,mn=new z,Qh=new re,tu=new rn,Sn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],p=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(te(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-te(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Qh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Qh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return tu.setFromEuler(this),this.setFromQuaternion(tu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sn.DEFAULT_ORDER="XYZ";var Ir=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Sp=0,eu=new z,bs=new rn,ai=new re,Ao=new z,mr=new z,wp=new z,Tp=new rn,nu=new z(1,0,0),iu=new z(0,1,0),su=new z(0,0,1),ru={type:"added"},Ep={type:"removed"},Ss={type:"childadded",child:null},nl={type:"childremoved",child:null},Pe=class i extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new z,e=new Sn,n=new rn,s=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new Jt}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ir,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.multiply(bs),this}rotateOnWorldAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.premultiply(bs),this}rotateX(t){return this.rotateOnAxis(nu,t)}rotateY(t){return this.rotateOnAxis(iu,t)}rotateZ(t){return this.rotateOnAxis(su,t)}translateOnAxis(t,e){return eu.copy(t).applyQuaternion(this.quaternion),this.position.add(eu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(nu,t)}translateY(t){return this.translateOnAxis(iu,t)}translateZ(t){return this.translateOnAxis(su,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ao.copy(t):Ao.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(mr,Ao,this.up):ai.lookAt(Ao,mr,this.up),this.quaternion.setFromRotationMatrix(ai),s&&(ai.extractRotation(s.matrixWorld),bs.setFromRotationMatrix(ai),this.quaternion.premultiply(bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ru),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ep),nl.child=t,this.dispatchEvent(nl),nl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ai.multiply(t.parent.matrixWorld)),t.applyMatrix4(ai),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ru),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,t,wp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,Tp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),p=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Pe.DEFAULT_UP=new z(0,1,0);Pe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Un=new z,ci=new z,il=new z,li=new z,ws=new z,Ts=new z,ou=new z,sl=new z,rl=new z,ol=new z,al=new Se,cl=new Se,ll=new Se,hi=class i{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Un.subVectors(t,e),s.cross(Un);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Un.subVectors(s,e),ci.subVectors(n,e),il.subVectors(t,e);let o=Un.dot(Un),a=Un.dot(ci),l=Un.dot(il),c=ci.dot(ci),h=ci.dot(il),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let p=1/u,f=(c*l-a*h)*p,g=(o*h-a*l)*p;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,li.x),l.addScaledVector(o,li.y),l.addScaledVector(a,li.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return al.setScalar(0),cl.setScalar(0),ll.setScalar(0),al.fromBufferAttribute(t,e),cl.fromBufferAttribute(t,n),ll.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(al,r.x),o.addScaledVector(cl,r.y),o.addScaledVector(ll,r.z),o}static isFrontFacing(t,e,n,s){return Un.subVectors(n,e),ci.subVectors(t,e),Un.cross(ci).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Un.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),Un.cross(ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ws.subVectors(s,n),Ts.subVectors(r,n),sl.subVectors(t,n);let l=ws.dot(sl),c=Ts.dot(sl);if(l<=0&&c<=0)return e.copy(n);rl.subVectors(t,s);let h=ws.dot(rl),u=Ts.dot(rl);if(h>=0&&u<=h)return e.copy(s);let p=l*u-h*c;if(p<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(ws,o);ol.subVectors(t,r);let f=ws.dot(ol),g=Ts.dot(ol);if(g>=0&&f<=g)return e.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Ts,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return ou.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(ou,a);let d=1/(m+x+p);return o=x*d,a=p*d,e.copy(n).addScaledVector(ws,o).addScaledVector(Ts,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},lf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ai={h:0,s:0,l:0},Co={h:0,s:0,l:0};function hl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ft=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ie){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=oe.workingColorSpace){if(t=kl(t,1),e=te(e,0,1),n=te(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=hl(o,r,t+1/3),this.g=hl(o,r,t),this.b=hl(o,r,t-1/3)}return oe.colorSpaceToWorking(this,s),this}setStyle(t,e=Ie){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ie){let n=lf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fi(t.r),this.g=fi(t.g),this.b=fi(t.b),this}copyLinearToSRGB(t){return this.r=Ns(t.r),this.g=Ns(t.g),this.b=Ns(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ie){return oe.workingToColorSpace(je.copy(this),t),Math.round(te(je.r*255,0,255))*65536+Math.round(te(je.g*255,0,255))*256+Math.round(te(je.b*255,0,255))}getHexString(t=Ie){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(je.copy(this),e);let n=je.r,s=je.g,r=je.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(je.copy(this),e),t.r=je.r,t.g=je.g,t.b=je.b,t}getStyle(t=Ie){oe.workingToColorSpace(je.copy(this),t);let e=je.r,n=je.g,s=je.b;return t!==Ie?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ai),this.setHSL(Ai.h+t,Ai.s+e,Ai.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ai),t.getHSL(Co);let n=Sr(Ai.h,Co.h,e),s=Sr(Ai.s,Co.s,e),r=Sr(Ai.l,Co.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},je=new Ft;Ft.NAMES=lf;var Ap=0,Xn=class extends pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=ui(),this.name="",this.type="Material",this.blending=Zi,this.side=di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qo,this.blendDst=Yo,this.blendEquation=Ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=$i,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yi,this.stencilZFail=Yi,this.stencilZPass=Yi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Zi&&(n.blending=this.blending),this.side!==di&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==qo&&(n.blendSrc=this.blendSrc),this.blendDst!==Yo&&(n.blendDst=this.blendDst),this.blendEquation!==Ii&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==$i&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==bl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Yi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Yi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Yi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},le=class extends Xn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=Ra,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ue=new z,Ro=new Et,Cp=0,Xe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=$o,this.updateRanges=[],this.gpuType=zn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ro.fromBufferAttribute(this,e),Ro.applyMatrix3(t),this.setXY(e,Ro.x,Ro.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Nn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=fe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Nn(e,this.array)),e}setX(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Nn(e,this.array)),e}setY(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Nn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Nn(e,this.array)),e}setW(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),s=fe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),s=fe(s,this.array),r=fe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==$o&&(t.usage=this.usage),t}};var Pr=class extends Xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Dr=class extends Xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ne=class extends Xe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Rp=0,Mn=new re,ul=new Pe,Es=new z,gn=new Wn,gr=new Wn,Ve=new z,_e=class i extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Vl(t)?Dr:Pr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Mn.makeRotationFromQuaternion(t),this.applyMatrix4(Mn),this}rotateX(t){return Mn.makeRotationX(t),this.applyMatrix4(Mn),this}rotateY(t){return Mn.makeRotationY(t),this.applyMatrix4(Mn),this}rotateZ(t){return Mn.makeRotationZ(t),this.applyMatrix4(Mn),this}translate(t,e,n){return Mn.makeTranslation(t,e,n),this.applyMatrix4(Mn),this}scale(t,e,n){return Mn.makeScale(t,e,n),this.applyMatrix4(Mn),this}lookAt(t){return ul.lookAt(t),ul.updateMatrix(),this.applyMatrix4(ul.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Es).negate(),this.translate(Es.x,Es.y,Es.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ne(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];gn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ve.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint(Ve),Ve.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(Ve)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(gn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];gr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ve.addVectors(gn.min,gr.min),gn.expandByPoint(Ve),Ve.addVectors(gn.max,gr.max),gn.expandByPoint(Ve)):(gn.expandByPoint(gr.min),gn.expandByPoint(gr.max))}gn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ve.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ve));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ve.fromBufferAttribute(a,c),l&&(Es.fromBufferAttribute(t,c),Ve.add(Es)),s=Math.max(s,n.distanceToSquared(Ve))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xe(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<n.count;C++)a[C]=new z,l[C]=new z;let c=new z,h=new z,u=new z,p=new Et,f=new Et,g=new Et,x=new z,m=new z;function d(C,b,w){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,w),p.fromBufferAttribute(r,C),f.fromBufferAttribute(r,b),g.fromBufferAttribute(r,w),h.sub(c),u.sub(c),f.sub(p),g.sub(p);let P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(P),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(P),a[C].add(x),a[b].add(x),a[w].add(x),l[C].add(m),l[b].add(m),l[w].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let C=0,b=y.length;C<b;++C){let w=y[C],P=w.start,A=w.count;for(let L=P,O=P+A;L<O;L+=3)d(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let _=new z,v=new z,M=new z,S=new z;function T(C){M.fromBufferAttribute(s,C),S.copy(M);let b=a[C];_.copy(b),_.sub(M.multiplyScalar(M.dot(b))).normalize(),v.crossVectors(S,b);let P=v.dot(l[C])<0?-1:1;o.setXYZW(C,_.x,_.y,_.z,P)}for(let C=0,b=y.length;C<b;++C){let w=y[C],P=w.start,A=w.count;for(let L=P,O=P+A;L<O;L+=3)T(t.getX(L+0)),T(t.getX(L+1)),T(t.getX(L+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let s=new z,r=new z,o=new z,a=new z,l=new z,c=new z,h=new z,u=new z;if(t)for(let p=0,f=t.count;p<f;p+=3){let g=t.getX(p+0),x=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,f=e.count;p<f;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ve.fromBufferAttribute(t,e),Ve.normalize(),t.setXYZ(e,Ve.x,Ve.y,Ve.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,p=new c.constructor(l.length*h),f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let d=0;d<h;d++)p[g++]=c[f++]}return new Xe(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let p=c[h],f=t(p,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let p=0,f=u.length;p<f;p++)h.push(u[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},au=new re,Xi=new Qo,Io=new Di,cu=new z,Po=new z,Do=new z,Lo=new z,fl=new z,Uo=new z,lu=new z,No=new z,He=class extends Pe{constructor(t=new _e,e=new le){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Uo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(fl.fromBufferAttribute(u,t),o?Uo.addScaledVector(fl,h):Uo.addScaledVector(fl.sub(e),h))}e.add(Uo)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Io.copy(n.boundingSphere),Io.applyMatrix4(r),Xi.copy(t.ray).recast(t.near),!(Io.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(Io,cu)===null||Xi.origin.distanceToSquared(cu)>(t.far-t.near)**2))&&(au.copy(r).invert(),Xi.copy(t.ray).applyMatrix4(au),!(n.boundingBox!==null&&Xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Xi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=p.length;g<x;g++){let m=p[g],d=o[m.materialIndex],y=Math.max(m.start,f.start),_=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=y,M=_;v<M;v+=3){let S=a.getX(v),T=a.getX(v+1),C=a.getX(v+2);s=Fo(this,d,t,n,c,h,u,S,T,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,d=x;m<d;m+=3){let y=a.getX(m),_=a.getX(m+1),v=a.getX(m+2);s=Fo(this,o,t,n,c,h,u,y,_,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=p.length;g<x;g++){let m=p[g],d=o[m.materialIndex],y=Math.max(m.start,f.start),_=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=y,M=_;v<M;v+=3){let S=v,T=v+1,C=v+2;s=Fo(this,d,t,n,c,h,u,S,T,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,d=x;m<d;m+=3){let y=m,_=m+1,v=m+2;s=Fo(this,o,t,n,c,h,u,y,_,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Ip(i,t,e,n,s,r,o,a){let l;if(t.side===$e?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===di,a),l===null)return null;No.copy(a),No.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(No);return c<e.near||c>e.far?null:{distance:c,point:No.clone(),object:i}}function Fo(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Po),i.getVertexPosition(l,Do),i.getVertexPosition(c,Lo);let h=Ip(i,t,e,n,Po,Do,Lo,lu);if(h){let u=new z;hi.getBarycoord(lu,Po,Do,Lo,u),s&&(h.uv=hi.getInterpolatedAttribute(s,a,l,c,u,new Et)),r&&(h.uv1=hi.getInterpolatedAttribute(r,a,l,c,u,new Et)),o&&(h.normal=hi.getInterpolatedAttribute(o,a,l,c,u,new z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new z,materialIndex:0};hi.getNormal(Po,Do,Lo,p.normal),h.face=p,h.barycoord=u}return h}var wn=class i extends _e{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],p=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(u,2));function g(x,m,d,y,_,v,M,S,T,C,b){let w=v/T,P=M/C,A=v/2,L=M/2,O=S/2,D=T+1,N=C+1,X=0,U=0,K=new z;for(let at=0;at<N;at++){let it=at*P-L;for(let ct=0;ct<D;ct++){let Mt=ct*w-A;K[x]=Mt*y,K[m]=it*_,K[d]=O,c.push(K.x,K.y,K.z),K[x]=0,K[m]=0,K[d]=S>0?1:-1,h.push(K.x,K.y,K.z),u.push(ct/T),u.push(1-at/C),X+=1}}for(let at=0;at<C;at++)for(let it=0;it<T;it++){let ct=p+it+D*at,Mt=p+it+D*(at+1),Rt=p+(it+1)+D*(at+1),Yt=p+(it+1)+D*at;l.push(ct,Mt,Yt),l.push(Mt,Rt,Yt),U+=6}a.addGroup(f,U,b),f+=U,p+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function is(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function tn(i){let t={};for(let e=0;e<i.length;e++){let n=is(i[e]);for(let s in n)t[s]=n[s]}return t}function Pp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Gl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}var hf={clone:is,merge:tn},Dp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ye=class extends Xn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dp,this.fragmentShader=Lp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=is(t.uniforms),this.uniformsGroups=Pp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Lr=class extends Pe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=Fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ci=new z,hu=new Et,uu=new Et,Ge=class extends Lr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Os*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(br*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Os*2*Math.atan(Math.tan(br*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z)}getViewSize(t,e){return this.getViewBounds(t,hu,uu),e.subVectors(uu,hu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(br*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},As=-90,Cs=1,ta=class extends Pe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ge(As,Cs,t,e);s.layers=this.layers,this.add(s);let r=new Ge(As,Cs,t,e);r.layers=this.layers,this.add(r);let o=new Ge(As,Cs,t,e);o.layers=this.layers,this.add(o);let a=new Ge(As,Cs,t,e);a.layers=this.layers,this.add(a);let l=new Ge(As,Cs,t,e);l.layers=this.layers,this.add(l);let c=new Ge(As,Cs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Fn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Cr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,p,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ur=class extends qe{constructor(t=[],e=es,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ea=class extends bn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ur(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new wn(5,5,5),r=new Ye({name:"CubemapFromEquirect",uniforms:is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$e,blending:mi});r.uniforms.tEquirect.value=e;let o=new He(s,r),a=e.minFilter;return e.minFilter===Bi&&(e.minFilter=ln),new ta(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},de=class extends Pe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Up={type:"move"},Gs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new de,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new de,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new de,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),d=this._getHandJoint(c,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&p>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Up)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new de;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Nr=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ft(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ki=class extends Pe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Fr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=$o,this.updateRanges=[],this.version=0,this.uuid=ui()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ui()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ui()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},sn=new z,Hs=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix4(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyNormalMatrix(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.transformDirection(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Nn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=fe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Nn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Nn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Nn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Nn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),s=fe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),n=fe(n,this.array),s=fe(s,this.array),r=fe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Xe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ws=class extends Xn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Rs,xr=new z,Is=new z,Ps=new z,Ds=new Et,_r=new Et,uf=new re,Bo=new z,vr=new z,Oo=new z,fu=new Et,dl=new Et,du=new Et,Br=class extends Pe{constructor(t=new Ws){if(super(),this.isSprite=!0,this.type="Sprite",Rs===void 0){Rs=new _e;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Fr(e,5);Rs.setIndex([0,1,2,0,2,3]),Rs.setAttribute("position",new Hs(n,3,0,!1)),Rs.setAttribute("uv",new Hs(n,2,3,!1))}this.geometry=Rs,this.material=t,this.center=new Et(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Is.setFromMatrixScale(this.matrixWorld),uf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ps.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Is.multiplyScalar(-Ps.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;zo(Bo.set(-.5,-.5,0),Ps,o,Is,s,r),zo(vr.set(.5,-.5,0),Ps,o,Is,s,r),zo(Oo.set(.5,.5,0),Ps,o,Is,s,r),fu.set(0,0),dl.set(1,0),du.set(1,1);let a=t.ray.intersectTriangle(Bo,vr,Oo,!1,xr);if(a===null&&(zo(vr.set(-.5,.5,0),Ps,o,Is,s,r),dl.set(0,1),a=t.ray.intersectTriangle(Bo,Oo,vr,!1,xr),a===null))return;let l=t.ray.origin.distanceTo(xr);l<t.near||l>t.far||e.push({distance:l,point:xr.clone(),uv:hi.getInterpolation(xr,Bo,vr,Oo,fu,dl,du,new Et),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function zo(i,t,e,n,s,r){Ds.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(_r.x=r*Ds.x-s*Ds.y,_r.y=s*Ds.x+r*Ds.y):_r.copy(Ds),i.copy(t),i.x+=_r.x,i.y+=_r.y,i.applyMatrix4(uf)}var na=class extends qe{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Qe,h=Qe,u,p){super(null,o,a,l,c,h,s,r,u,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Li=class extends Xe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ls=new re,pu=new re,ko=[],mu=new Wn,Np=new re,yr=new He,Mr=new Di,xn=class extends He{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Li(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Np)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Wn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ls),mu.copy(t.boundingBox).applyMatrix4(Ls),this.boundingBox.union(mu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Di),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ls),Mr.copy(t.boundingSphere).applyMatrix4(Ls),this.boundingSphere.union(Mr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(yr.geometry=this.geometry,yr.material=this.material,yr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mr.copy(this.boundingSphere),Mr.applyMatrix4(n),t.ray.intersectsSphere(Mr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ls),pu.multiplyMatrices(n,Ls),yr.matrixWorld=pu,yr.raycast(t,ko);for(let o=0,a=ko.length;o<a;o++){let l=ko[o];l.instanceId=r,l.object=this,e.push(l)}ko.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Li(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new na(new Float32Array(s*this.count),s,this.count,Na,zn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},pl=new z,Fp=new z,Bp=new Jt,Hn=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=pl.subVectors(n,e).cross(Fp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(pl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Bp.getNormalMatrix(t),s=this.coplanarPoint(pl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},qi=new Di,Op=new Et(.5,.5),Vo=new z,Xs=class{constructor(t=new Hn,e=new Hn,n=new Hn,s=new Hn,r=new Hn,o=new Hn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Fn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],p=r[6],f=r[7],g=r[8],x=r[9],m=r[10],d=r[11],y=r[12],_=r[13],v=r[14],M=r[15];if(s[0].setComponents(c-o,f-h,d-g,M-y).normalize(),s[1].setComponents(c+o,f+h,d+g,M+y).normalize(),s[2].setComponents(c+a,f+u,d+x,M+_).normalize(),s[3].setComponents(c-a,f-u,d-x,M-_).normalize(),n)s[4].setComponents(l,p,m,v).normalize(),s[5].setComponents(c-l,f-p,d-m,M-v).normalize();else if(s[4].setComponents(c-l,f-p,d-m,M-v).normalize(),e===Fn)s[5].setComponents(c+l,f+p,d+m,M+v).normalize();else if(e===Cr)s[5].setComponents(l,p,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(t){qi.center.set(0,0,0);let e=Op.distanceTo(t.center);return qi.radius=.7071067811865476+e,qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Vo.x=s.normal.x>0?t.max.x:t.min.x,Vo.y=s.normal.y>0?t.max.y:t.min.y,Vo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Vo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Or=class extends qe{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=Qe,this.minFilter=Qe,this.generateMipmaps=!1,this.needsUpdate=!0}};var Ze=class extends qe{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},zr=class extends qe{constructor(t,e,n=Oi,s,r,o,a=Qe,l=Qe,c,h=Bs,u=1){if(h!==Bs&&h!==js)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:u};super(p,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Vs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},kr=class extends qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var qn=class i extends _e{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],p=[],f=[],g=0,x=[],m=n/2,d=0;y(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new ne(u,3)),this.setAttribute("normal",new ne(p,3)),this.setAttribute("uv",new ne(f,2));function y(){let v=new z,M=new z,S=0,T=(e-t)/n;for(let C=0;C<=r;C++){let b=[],w=C/r,P=w*(e-t)+t;for(let A=0;A<=s;A++){let L=A/s,O=L*l+a,D=Math.sin(O),N=Math.cos(O);M.x=P*D,M.y=-w*n+m,M.z=P*N,u.push(M.x,M.y,M.z),v.set(D,T,N).normalize(),p.push(v.x,v.y,v.z),f.push(L,1-w),b.push(g++)}x.push(b)}for(let C=0;C<s;C++)for(let b=0;b<r;b++){let w=x[b][C],P=x[b+1][C],A=x[b+1][C+1],L=x[b][C+1];(t>0||b!==0)&&(h.push(w,P,L),S+=3),(e>0||b!==r-1)&&(h.push(P,A,L),S+=3)}c.addGroup(d,S,0),d+=S}function _(v){let M=g,S=new Et,T=new z,C=0,b=v===!0?t:e,w=v===!0?1:-1;for(let A=1;A<=s;A++)u.push(0,m*w,0),p.push(0,w,0),f.push(.5,.5),g++;let P=g;for(let A=0;A<=s;A++){let O=A/s*l+a,D=Math.cos(O),N=Math.sin(O);T.x=b*N,T.y=m*w,T.z=b*D,u.push(T.x,T.y,T.z),p.push(0,w,0),S.x=D*.5+.5,S.y=N*.5*w+.5,f.push(S.x,S.y),g++}for(let A=0;A<s;A++){let L=M+A,O=P+A;v===!0?h.push(O,O+1,L):h.push(O+1,O,L),C+=3}c.addGroup(d,C,v===!0?1:2),d+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Vr=class i extends _e{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(r.slice(),3)),this.setAttribute("uv",new ne(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let _=new z,v=new z,M=new z;for(let S=0;S<e.length;S+=3)f(e[S+0],_),f(e[S+1],v),f(e[S+2],M),l(_,v,M,y)}function l(y,_,v,M){let S=M+1,T=[];for(let C=0;C<=S;C++){T[C]=[];let b=y.clone().lerp(v,C/S),w=_.clone().lerp(v,C/S),P=S-C;for(let A=0;A<=P;A++)A===0&&C===S?T[C][A]=b:T[C][A]=b.clone().lerp(w,A/P)}for(let C=0;C<S;C++)for(let b=0;b<2*(S-C)-1;b++){let w=Math.floor(b/2);b%2===0?(p(T[C][w+1]),p(T[C+1][w]),p(T[C][w])):(p(T[C][w+1]),p(T[C+1][w+1]),p(T[C+1][w]))}}function c(y){let _=new z;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(y),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function h(){let y=new z;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];let v=m(y)/2/Math.PI+.5,M=d(y)/Math.PI+.5;o.push(v,1-M)}g(),u()}function u(){for(let y=0;y<o.length;y+=6){let _=o[y+0],v=o[y+2],M=o[y+4],S=Math.max(_,v,M),T=Math.min(_,v,M);S>.9&&T<.1&&(_<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),M<.2&&(o[y+4]+=1))}}function p(y){r.push(y.x,y.y,y.z)}function f(y,_){let v=y*3;_.x=t[v+0],_.y=t[v+1],_.z=t[v+2]}function g(){let y=new z,_=new z,v=new z,M=new z,S=new Et,T=new Et,C=new Et;for(let b=0,w=0;b<r.length;b+=9,w+=6){y.set(r[b+0],r[b+1],r[b+2]),_.set(r[b+3],r[b+4],r[b+5]),v.set(r[b+6],r[b+7],r[b+8]),S.set(o[w+0],o[w+1]),T.set(o[w+2],o[w+3]),C.set(o[w+4],o[w+5]),M.copy(y).add(_).add(v).divideScalar(3);let P=m(M);x(S,w+0,y,P),x(T,w+2,_,P),x(C,w+4,v,P)}}function x(y,_,v,M){M<0&&y.x===1&&(o[_]=y.x-1),v.x===0&&v.z===0&&(o[_]=M/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function d(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},Gr=class i extends Vr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Tn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],p=n[s+1]-h,f=(o-h)/p;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Et:new z);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new z,s=[],r=[],o=[],a=new z,l=new re;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new z)}r[0]=new z,o[0]=new z;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),p<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(te(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(te(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Hr=class extends Tn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Et){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=l-this.aX,f=c-this.aY;l=p*h-f*u+this.aX,c=p*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ia=class extends Hr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Hl(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let p=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;p*=h,f*=h,s(o,a,p,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Go=new z,ml=new Hl,gl=new Hl,xl=new Hl,Ui=class extends Tn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new z){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Go.subVectors(s[0],s[1]).add(s[0]),c=Go);let u=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Go.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Go),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(p),f),m=Math.pow(p.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),ml.initNonuniformCatmullRom(c.x,u.x,p.x,h.x,g,x,m),gl.initNonuniformCatmullRom(c.y,u.y,p.y,h.y,g,x,m),xl.initNonuniformCatmullRom(c.z,u.z,p.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(ml.initCatmullRom(c.x,u.x,p.x,h.x,this.tension),gl.initCatmullRom(c.y,u.y,p.y,h.y,this.tension),xl.initCatmullRom(c.z,u.z,p.z,h.z,this.tension));return n.set(ml.calc(l),gl.calc(l),xl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function gu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function zp(i,t){let e=1-i;return e*e*t}function kp(i,t){return 2*(1-i)*i*t}function Vp(i,t){return i*i*t}function wr(i,t,e,n){return zp(i,t)+kp(i,e)+Vp(i,n)}function Gp(i,t){let e=1-i;return e*e*e*t}function Hp(i,t){let e=1-i;return 3*e*e*i*t}function Wp(i,t){return 3*(1-i)*i*i*t}function Xp(i,t){return i*i*i*t}function Tr(i,t,e,n,s){return Gp(i,t)+Hp(i,e)+Wp(i,n)+Xp(i,s)}var sa=class extends Tn{constructor(t=new Et,e=new Et,n=new Et,s=new Et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Et){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Tr(t,s.x,r.x,o.x,a.x),Tr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ra=class extends Tn{constructor(t=new z,e=new z,n=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new z){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Tr(t,s.x,r.x,o.x,a.x),Tr(t,s.y,r.y,o.y,a.y),Tr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},oa=class extends Tn{constructor(t=new Et,e=new Et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Et){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},aa=class extends Tn{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ca=class extends Tn{constructor(t=new Et,e=new Et,n=new Et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Et){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(wr(t,s.x,r.x,o.x),wr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wr=class extends Tn{constructor(t=new z,e=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new z){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(wr(t,s.x,r.x,o.x),wr(t,s.y,r.y,o.y),wr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},la=class extends Tn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Et){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(gu(a,l.x,c.x,h.x,u.x),gu(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Et().fromArray(s))}return this}},qp=Object.freeze({__proto__:null,ArcCurve:ia,CatmullRomCurve3:Ui,CubicBezierCurve:sa,CubicBezierCurve3:ra,EllipseCurve:Hr,LineCurve:oa,LineCurve3:aa,QuadraticBezierCurve:ca,QuadraticBezierCurve3:Wr,SplineCurve:la});var Xr=class i extends Vr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},qr=class i extends _e{constructor(t=[new Et(0,-.5),new Et(.5,0),new Et(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=te(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new z,p=new Et,f=new z,g=new z,x=new z,m=0,d=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,d=t[y+1].y-t[y].y,f.x=d*1,f.y=-m,f.z=d*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:m=t[y+1].x-t[y].x,d=t[y+1].y-t[y].y,f.x=d*1,f.y=-m,f.z=d*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let y=0;y<=e;y++){let _=n+y*h*s,v=Math.sin(_),M=Math.cos(_);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*v,u.y=t[S].y,u.z=t[S].x*M,o.push(u.x,u.y,u.z),p.x=y/e,p.y=S/(t.length-1),a.push(p.x,p.y);let T=l[3*S+0]*v,C=l[3*S+1],b=l[3*S+0]*M;c.push(T,C,b)}}for(let y=0;y<e;y++)for(let _=0;_<t.length-1;_++){let v=_+y*t.length,M=v,S=v+t.length,T=v+t.length+1,C=v+1;r.push(M,S,C),r.push(T,C,S)}this.setIndex(r),this.setAttribute("position",new ne(o,3)),this.setAttribute("uv",new ne(a,2)),this.setAttribute("normal",new ne(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var De=class i extends _e{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,p=e/l,f=[],g=[],x=[],m=[];for(let d=0;d<h;d++){let y=d*p-o;for(let _=0;_<c;_++){let v=_*u-r;g.push(v,-y,0),x.push(0,0,1),m.push(_/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let y=0;y<a;y++){let _=y+c*d,v=y+c*(d+1),M=y+1+c*(d+1),S=y+1+c*d;f.push(_,v,S),f.push(v,M,S)}this.setIndex(f),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Bn=class i extends _e{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new z,p=new z,f=[],g=[],x=[],m=[];for(let d=0;d<=n;d++){let y=[],_=d/n,v=0;d===0&&o===0?v=.5/e:d===n&&l===Math.PI&&(v=-.5/e);for(let M=0;M<=e;M++){let S=M/e;u.x=-t*Math.cos(s+S*r)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(s+S*r)*Math.sin(o+_*a),g.push(u.x,u.y,u.z),p.copy(u).normalize(),x.push(p.x,p.y,p.z),m.push(S+v,1-_),y.push(c++)}h.push(y)}for(let d=0;d<n;d++)for(let y=0;y<e;y++){let _=h[d][y+1],v=h[d][y],M=h[d+1][y],S=h[d+1][y+1];(d!==0||o>0)&&f.push(_,v,S),(d!==n-1||l<Math.PI)&&f.push(v,M,S)}this.setIndex(f),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var We=class i extends _e{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new z,u=new z,p=new z;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let x=g/s*r,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),p.subVectors(u,h).normalize(),l.push(p.x,p.y,p.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let x=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,d=(s+1)*(f-1)+g,y=(s+1)*f+g;o.push(x,m,y),o.push(m,d,y)}this.setIndex(o),this.setAttribute("position",new ne(a,3)),this.setAttribute("normal",new ne(l,3)),this.setAttribute("uv",new ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Yr=class i extends _e{constructor(t=new Wr(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new z,l=new z,c=new Et,h=new z,u=[],p=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new ne(u,3)),this.setAttribute("normal",new ne(p,3)),this.setAttribute("uv",new ne(f,2));function x(){for(let _=0;_<e;_++)m(_);m(r===!1?e:0),y(),d()}function m(_){h=t.getPointAt(_/e,h);let v=o.normals[_],M=o.binormals[_];for(let S=0;S<=s;S++){let T=S/s*Math.PI*2,C=Math.sin(T),b=-Math.cos(T);l.x=b*v.x+C*M.x,l.y=b*v.y+C*M.y,l.z=b*v.z+C*M.z,l.normalize(),p.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function d(){for(let _=1;_<=e;_++)for(let v=1;v<=s;v++){let M=(s+1)*(_-1)+(v-1),S=(s+1)*_+(v-1),T=(s+1)*_+v,C=(s+1)*(_-1)+v;g.push(M,S,C),g.push(S,T,C)}}function y(){for(let _=0;_<=e;_++)for(let v=0;v<=s;v++)c.x=_/e,c.y=v/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new qp[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var En=class extends Xn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dc,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Zr=class extends En{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Et(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return te(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ft(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ft(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ft(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var An=class extends Xn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dc,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=Ra,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ha=class extends Xn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ju,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ua=class extends Xn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ho(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Yp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ji=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},fa=class extends ji{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vl,endingEnd:vl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case yl:r=t,a=2*e-n;break;case Ml:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case yl:o=t,l=2*n-e;break;case Ml:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,d=-p*m+2*p*x-p*g,y=(1+p)*m+(-1.5-2*p)*x+(-.5+p)*g+1,_=(-1-f)*m+(1.5+f)*x+.5*g,v=f*m-f*x;for(let M=0;M!==a;++M)r[M]=d*o[h+M]+y*o[c+M]+_*o[l+M]+v*o[u+M];return r}},da=class extends ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let p=0;p!==a;++p)r[p]=o[c+p]*u+o[l+p]*h;return r}},pa=class extends ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},_n=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ho(e,this.TimeBufferType),this.values=Ho(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ho(t.times,Array),values:Ho(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new pa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new da(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new fa(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Er:e=this.InterpolantFactoryMethodDiscrete;break;case Zo:e=this.InterpolantFactoryMethodLinear;break;case Wo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Er;case this.InterpolantFactoryMethodLinear:return Zo;case this.InterpolantFactoryMethodSmooth:return Wo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Yp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Wo,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,p=u-n,f=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[p+g]||x!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,p=o*n;for(let f=0;f!==n;++f)e[p+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};_n.prototype.ValueTypeName="";_n.prototype.TimeBufferType=Float32Array;_n.prototype.ValueBufferType=Float32Array;_n.prototype.DefaultInterpolation=Zo;var Ni=class extends _n{constructor(t,e,n){super(t,e,n)}};Ni.prototype.ValueTypeName="bool";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=Er;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var ma=class extends _n{constructor(t,e,n,s){super(t,e,n,s)}};ma.prototype.ValueTypeName="color";var ga=class extends _n{constructor(t,e,n,s){super(t,e,n,s)}};ga.prototype.ValueTypeName="number";var xa=class extends ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)rn.slerpFlat(r,0,o,c-a,o,c,l);return r}},$r=class extends _n{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new xa(this.times,this.values,this.getValueSize(),t)}};$r.prototype.ValueTypeName="quaternion";$r.prototype.InterpolantFactoryMethodSmooth=void 0;var Fi=class extends _n{constructor(t,e,n){super(t,e,n)}};Fi.prototype.ValueTypeName="string";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=Er;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var _a=class extends _n{constructor(t,e,n,s){super(t,e,n,s)}};_a.prototype.ValueTypeName="vector";var Xo={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},va=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},ff=new va,qs=class{constructor(t){this.manager=t!==void 0?t:ff,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};qs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Us=new WeakMap,ya=class extends qs{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Xo.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=Us.get(o);u===void 0&&(u=[],Us.set(o,u)),u.push({onLoad:e,onError:s})}return o}let a=zs("img");function l(){h(),e&&e(this);let u=Us.get(this)||[];for(let p=0;p<u.length;p++){let f=u[p];f.onLoad&&f.onLoad(this)}Us.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),Xo.remove(`image:${t}`);let p=Us.get(this)||[];for(let f=0;f<p.length;f++){let g=p[f];g.onError&&g.onError(u)}Us.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Xo.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}};var Jr=class extends qs{constructor(t){super(t)}load(t,e,n,s){let r=new qe,o=new ya(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Kr=class extends Pe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},jr=class extends Kr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},_l=new re,xu=new z,_u=new z,Sl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.mapType=On,this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xs,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;xu.setFromMatrixPosition(t.matrixWorld),e.position.copy(xu),_u.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(_u),e.updateMatrixWorld(),_l.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_l,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(_l)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Qi=class extends Lr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},wl=class extends Sl{constructor(){super(new Qi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ys=class extends Kr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.target=new Pe,this.shadow=new wl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Qr=class extends _e{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ma=class extends Ge{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Wl="\\[\\]\\.:\\/",Zp=new RegExp("["+Wl+"]","g"),Xl="[^"+Wl+"]",$p="[^"+Wl.replace("\\.","")+"]",Jp=/((?:WC+[\/:])*)/.source.replace("WC",Xl),Kp=/(WCOD+)?/.source.replace("WCOD",$p),jp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xl),Qp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xl),t0=new RegExp("^"+Jp+Kp+jp+Qp+"$"),e0=["material","materials","bones","map"],Tl=class{constructor(t,e,n){let s=n||Te.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Te=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Zp,"")}static parseTrackName(t){let e=t0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);e0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Te.Composite=Tl;Te.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Te.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Te.prototype.GetterByBindingType=[Te.prototype._getValue_direct,Te.prototype._getValue_array,Te.prototype._getValue_arrayElement,Te.prototype._getValue_toArray];Te.prototype.SetterByBindingTypeAndVersioning=[[Te.prototype._setValue_direct,Te.prototype._setValue_direct_setNeedsUpdate,Te.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_array,Te.prototype._setValue_array_setNeedsUpdate,Te.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_arrayElement,Te.prototype._setValue_arrayElement_setNeedsUpdate,Te.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_fromArray,Te.prototype._setValue_fromArray_setNeedsUpdate,Te.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var f_=new Float32Array(1);function ql(i,t,e,n){let s=n0(n);switch(e){case Ul:return i*t;case Na:return i*t/s.components*s.byteLength;case Fa:return i*t/s.components*s.byteLength;case Fl:return i*t*2/s.components*s.byteLength;case Ba:return i*t*2/s.components*s.byteLength;case Nl:return i*t*3/s.components*s.byteLength;case Cn:return i*t*4/s.components*s.byteLength;case Oa:return i*t*4/s.components*s.byteLength;case io:case so:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ro:case oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ka:case Ga:return Math.max(i,16)*Math.max(t,8)/4;case za:case Va:return Math.max(i,8)*Math.max(t,8)/2;case Ha:case Wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ya:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Za:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case $a:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ja:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ka:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ja:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Qa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case tc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ec:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case nc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ic:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case sc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case rc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case oc:case ac:case cc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case lc:case hc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case uc:case fc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function n0(i){switch(i){case On:case Il:return{byteLength:1,components:1};case $s:case Pl:case Js:return{byteLength:2,components:1};case La:case Ua:return{byteLength:2,components:4};case Oi:case Da:case zn:return{byteLength:4,components:1};case Dl:case Ll:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Ff(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function a0(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let p=0;for(let f=1;f<u.length;f++){let g=u[p],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++p,u[p]=x)}u.length=p+1;for(let f=0,g=u.length;f<g;f++){let x=u[f];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var c0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,l0=`#ifdef USE_ALPHAHASH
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
#endif`,h0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,u0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,f0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,d0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,p0=`#ifdef USE_AOMAP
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
#endif`,m0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,g0=`#ifdef USE_BATCHING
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
#endif`,x0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,v0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,y0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,M0=`#ifdef USE_IRIDESCENCE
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
#endif`,b0=`#ifdef USE_BUMPMAP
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
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,A0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,C0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,R0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,I0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,P0=`#define PI 3.141592653589793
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
} // validated`,D0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,L0=`vec3 transformedNormal = objectNormal;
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
#endif`,U0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,N0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,F0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,B0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,O0="gl_FragColor = linearToOutputTexel( gl_FragColor );",z0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,k0=`#ifdef USE_ENVMAP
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
#endif`,V0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,G0=`#ifdef USE_ENVMAP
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
#endif`,H0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,W0=`#ifdef USE_ENVMAP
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
#endif`,X0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,q0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Y0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Z0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$0=`#ifdef USE_GRADIENTMAP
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
}`,J0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,K0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,j0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Q0=`uniform bool receiveShadow;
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
#endif`,tm=`#ifdef USE_ENVMAP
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
#endif`,em=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,im=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rm=`PhysicalMaterial material;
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
#endif`,om=`struct PhysicalMaterial {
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
}`,am=`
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
#endif`,cm=`#if defined( RE_IndirectDiffuse )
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
#endif`,lm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,um=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xm=`#if defined( USE_POINTS_UV )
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
#endif`,_m=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ym=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sm=`#ifdef USE_MORPHTARGETS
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
#endif`,wm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Em=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Am=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Im=`#ifdef USE_NORMALMAP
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
#endif`,Pm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Dm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Um=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Nm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Bm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Om=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,km=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qm=`float getShadowMask() {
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
}`,Ym=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zm=`#ifdef USE_SKINNING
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
#endif`,$m=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jm=`#ifdef USE_SKINNING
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
#endif`,Km=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,eg=`#ifdef USE_TRANSMISSION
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
#endif`,ng=`#ifdef USE_TRANSMISSION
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
#endif`,ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,og=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ag=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cg=`uniform sampler2D t2D;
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
}`,lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dg=`#include <common>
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
}`,pg=`#if DEPTH_PACKING == 3200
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
}`,mg=`#define DISTANCE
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
}`,gg=`#define DISTANCE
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
}`,xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_g=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vg=`uniform float scale;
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
}`,yg=`uniform vec3 diffuse;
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
}`,Mg=`#include <common>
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
}`,bg=`uniform vec3 diffuse;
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
}`,Sg=`#define LAMBERT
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
}`,wg=`#define LAMBERT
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
}`,Tg=`#define MATCAP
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
}`,Eg=`#define MATCAP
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
}`,Ag=`#define NORMAL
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
}`,Cg=`#define NORMAL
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
}`,Rg=`#define PHONG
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
}`,Ig=`#define PHONG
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
}`,Pg=`#define STANDARD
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
}`,Dg=`#define STANDARD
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
}`,Lg=`#define TOON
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
}`,Ug=`#define TOON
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
}`,Ng=`uniform float size;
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
}`,Fg=`uniform vec3 diffuse;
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
}`,Bg=`#include <common>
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
}`,Og=`uniform vec3 color;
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
}`,zg=`uniform float rotation;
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
}`,kg=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:c0,alphahash_pars_fragment:l0,alphamap_fragment:h0,alphamap_pars_fragment:u0,alphatest_fragment:f0,alphatest_pars_fragment:d0,aomap_fragment:p0,aomap_pars_fragment:m0,batching_pars_vertex:g0,batching_vertex:x0,begin_vertex:_0,beginnormal_vertex:v0,bsdfs:y0,iridescence_fragment:M0,bumpmap_pars_fragment:b0,clipping_planes_fragment:S0,clipping_planes_pars_fragment:w0,clipping_planes_pars_vertex:T0,clipping_planes_vertex:E0,color_fragment:A0,color_pars_fragment:C0,color_pars_vertex:R0,color_vertex:I0,common:P0,cube_uv_reflection_fragment:D0,defaultnormal_vertex:L0,displacementmap_pars_vertex:U0,displacementmap_vertex:N0,emissivemap_fragment:F0,emissivemap_pars_fragment:B0,colorspace_fragment:O0,colorspace_pars_fragment:z0,envmap_fragment:k0,envmap_common_pars_fragment:V0,envmap_pars_fragment:G0,envmap_pars_vertex:H0,envmap_physical_pars_fragment:tm,envmap_vertex:W0,fog_vertex:X0,fog_pars_vertex:q0,fog_fragment:Y0,fog_pars_fragment:Z0,gradientmap_pars_fragment:$0,lightmap_pars_fragment:J0,lights_lambert_fragment:K0,lights_lambert_pars_fragment:j0,lights_pars_begin:Q0,lights_toon_fragment:em,lights_toon_pars_fragment:nm,lights_phong_fragment:im,lights_phong_pars_fragment:sm,lights_physical_fragment:rm,lights_physical_pars_fragment:om,lights_fragment_begin:am,lights_fragment_maps:cm,lights_fragment_end:lm,logdepthbuf_fragment:hm,logdepthbuf_pars_fragment:um,logdepthbuf_pars_vertex:fm,logdepthbuf_vertex:dm,map_fragment:pm,map_pars_fragment:mm,map_particle_fragment:gm,map_particle_pars_fragment:xm,metalnessmap_fragment:_m,metalnessmap_pars_fragment:vm,morphinstance_vertex:ym,morphcolor_vertex:Mm,morphnormal_vertex:bm,morphtarget_pars_vertex:Sm,morphtarget_vertex:wm,normal_fragment_begin:Tm,normal_fragment_maps:Em,normal_pars_fragment:Am,normal_pars_vertex:Cm,normal_vertex:Rm,normalmap_pars_fragment:Im,clearcoat_normal_fragment_begin:Pm,clearcoat_normal_fragment_maps:Dm,clearcoat_pars_fragment:Lm,iridescence_pars_fragment:Um,opaque_fragment:Nm,packing:Fm,premultiplied_alpha_fragment:Bm,project_vertex:Om,dithering_fragment:zm,dithering_pars_fragment:km,roughnessmap_fragment:Vm,roughnessmap_pars_fragment:Gm,shadowmap_pars_fragment:Hm,shadowmap_pars_vertex:Wm,shadowmap_vertex:Xm,shadowmask_pars_fragment:qm,skinbase_vertex:Ym,skinning_pars_vertex:Zm,skinning_vertex:$m,skinnormal_vertex:Jm,specularmap_fragment:Km,specularmap_pars_fragment:jm,tonemapping_fragment:Qm,tonemapping_pars_fragment:tg,transmission_fragment:eg,transmission_pars_fragment:ng,uv_pars_fragment:ig,uv_pars_vertex:sg,uv_vertex:rg,worldpos_vertex:og,background_vert:ag,background_frag:cg,backgroundCube_vert:lg,backgroundCube_frag:hg,cube_vert:ug,cube_frag:fg,depth_vert:dg,depth_frag:pg,distanceRGBA_vert:mg,distanceRGBA_frag:gg,equirect_vert:xg,equirect_frag:_g,linedashed_vert:vg,linedashed_frag:yg,meshbasic_vert:Mg,meshbasic_frag:bg,meshlambert_vert:Sg,meshlambert_frag:wg,meshmatcap_vert:Tg,meshmatcap_frag:Eg,meshnormal_vert:Ag,meshnormal_frag:Cg,meshphong_vert:Rg,meshphong_frag:Ig,meshphysical_vert:Pg,meshphysical_frag:Dg,meshtoon_vert:Lg,meshtoon_frag:Ug,points_vert:Ng,points_frag:Fg,shadow_vert:Bg,shadow_frag:Og,sprite_vert:zg,sprite_frag:kg},yt={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},Zn={basic:{uniforms:tn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:tn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:tn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:tn([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:tn([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:tn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:tn([yt.points,yt.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:tn([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:tn([yt.common,yt.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:tn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:tn([yt.sprite,yt.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distanceRGBA:{uniforms:tn([yt.common,yt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distanceRGBA_vert,fragmentShader:ee.distanceRGBA_frag},shadow:{uniforms:tn([yt.lights,yt.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};Zn.physical={uniforms:tn([Zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var pc={r:0,b:0,g:0},ss=new Sn,Vg=new re;function Gg(i,t,e,n,s,r,o){let a=new Ft(0),l=r===!0?0:1,c,h,u=null,p=0,f=null;function g(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?e:t).get(v)),v}function x(_){let v=!1,M=g(_);M===null?d(a,l):M&&M.isColor&&(d(M,1),v=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,v){let M=g(v);M&&(M.isCubeTexture||M.mapping===eo)?(h===void 0&&(h=new He(new wn(1,1,1),new Ye({name:"BackgroundCubeMaterial",uniforms:is(Zn.backgroundCube.uniforms),vertexShader:Zn.backgroundCube.vertexShader,fragmentShader:Zn.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ss.copy(v.backgroundRotation),ss.x*=-1,ss.y*=-1,ss.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ss.y*=-1,ss.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Vg.makeRotationFromEuler(ss)),h.material.toneMapped=oe.getTransfer(M.colorSpace)!==pe,(u!==M||p!==M.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=M,p=M.version,f=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new He(new De(2,2),new Ye({name:"BackgroundMaterial",uniforms:is(Zn.background.uniforms),vertexShader:Zn.background.vertexShader,fragmentShader:Zn.background.fragmentShader,side:di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=oe.getTransfer(M.colorSpace)!==pe,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||p!==M.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=M,p=M.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function d(_,v){_.getRGB(pc,Gl(i)),n.buffers.color.setClear(pc.r,pc.g,pc.b,v,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),l=v,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,d(a,l)},render:x,addToRenderList:m,dispose:y}}function Hg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(w,P,A,L,O){let D=!1,N=u(L,A,P);r!==N&&(r=N,c(r.object)),D=f(w,L,A,O),D&&g(w,L,A,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,v(w,P,A,L),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return i.createVertexArray()}function c(w){return i.bindVertexArray(w)}function h(w){return i.deleteVertexArray(w)}function u(w,P,A){let L=A.wireframe===!0,O=n[w.id];O===void 0&&(O={},n[w.id]=O);let D=O[P.id];D===void 0&&(D={},O[P.id]=D);let N=D[L];return N===void 0&&(N=p(l()),D[L]=N),N}function p(w){let P=[],A=[],L=[];for(let O=0;O<e;O++)P[O]=0,A[O]=0,L[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:A,attributeDivisors:L,object:w,attributes:{},index:null}}function f(w,P,A,L){let O=r.attributes,D=P.attributes,N=0,X=A.getAttributes();for(let U in X)if(X[U].location>=0){let at=O[U],it=D[U];if(it===void 0&&(U==="instanceMatrix"&&w.instanceMatrix&&(it=w.instanceMatrix),U==="instanceColor"&&w.instanceColor&&(it=w.instanceColor)),at===void 0||at.attribute!==it||it&&at.data!==it.data)return!0;N++}return r.attributesNum!==N||r.index!==L}function g(w,P,A,L){let O={},D=P.attributes,N=0,X=A.getAttributes();for(let U in X)if(X[U].location>=0){let at=D[U];at===void 0&&(U==="instanceMatrix"&&w.instanceMatrix&&(at=w.instanceMatrix),U==="instanceColor"&&w.instanceColor&&(at=w.instanceColor));let it={};it.attribute=at,at&&at.data&&(it.data=at.data),O[U]=it,N++}r.attributes=O,r.attributesNum=N,r.index=L}function x(){let w=r.newAttributes;for(let P=0,A=w.length;P<A;P++)w[P]=0}function m(w){d(w,0)}function d(w,P){let A=r.newAttributes,L=r.enabledAttributes,O=r.attributeDivisors;A[w]=1,L[w]===0&&(i.enableVertexAttribArray(w),L[w]=1),O[w]!==P&&(i.vertexAttribDivisor(w,P),O[w]=P)}function y(){let w=r.newAttributes,P=r.enabledAttributes;for(let A=0,L=P.length;A<L;A++)P[A]!==w[A]&&(i.disableVertexAttribArray(A),P[A]=0)}function _(w,P,A,L,O,D,N){N===!0?i.vertexAttribIPointer(w,P,A,O,D):i.vertexAttribPointer(w,P,A,L,O,D)}function v(w,P,A,L){x();let O=L.attributes,D=A.getAttributes(),N=P.defaultAttributeValues;for(let X in D){let U=D[X];if(U.location>=0){let K=O[X];if(K===void 0&&(X==="instanceMatrix"&&w.instanceMatrix&&(K=w.instanceMatrix),X==="instanceColor"&&w.instanceColor&&(K=w.instanceColor)),K!==void 0){let at=K.normalized,it=K.itemSize,ct=t.get(K);if(ct===void 0)continue;let Mt=ct.buffer,Rt=ct.type,Yt=ct.bytesPerElement,H=Rt===i.INT||Rt===i.UNSIGNED_INT||K.gpuType===Da;if(K.isInterleavedBufferAttribute){let st=K.data,vt=st.stride,It=K.offset;if(st.isInstancedInterleavedBuffer){for(let bt=0;bt<U.locationSize;bt++)d(U.location+bt,st.meshPerAttribute);w.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let bt=0;bt<U.locationSize;bt++)m(U.location+bt);i.bindBuffer(i.ARRAY_BUFFER,Mt);for(let bt=0;bt<U.locationSize;bt++)_(U.location+bt,it/U.locationSize,Rt,at,vt*Yt,(It+it/U.locationSize*bt)*Yt,H)}else{if(K.isInstancedBufferAttribute){for(let st=0;st<U.locationSize;st++)d(U.location+st,K.meshPerAttribute);w.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let st=0;st<U.locationSize;st++)m(U.location+st);i.bindBuffer(i.ARRAY_BUFFER,Mt);for(let st=0;st<U.locationSize;st++)_(U.location+st,it/U.locationSize,Rt,at,it*Yt,it/U.locationSize*st*Yt,H)}}else if(N!==void 0){let at=N[X];if(at!==void 0)switch(at.length){case 2:i.vertexAttrib2fv(U.location,at);break;case 3:i.vertexAttrib3fv(U.location,at);break;case 4:i.vertexAttrib4fv(U.location,at);break;default:i.vertexAttrib1fv(U.location,at)}}}}y()}function M(){C();for(let w in n){let P=n[w];for(let A in P){let L=P[A];for(let O in L)h(L[O].object),delete L[O];delete P[A]}delete n[w]}}function S(w){if(n[w.id]===void 0)return;let P=n[w.id];for(let A in P){let L=P[A];for(let O in L)h(L[O].object),delete L[O];delete P[A]}delete n[w.id]}function T(w){for(let P in n){let A=n[P];if(A[w.id]===void 0)continue;let L=A[w.id];for(let O in L)h(L[O].object),delete L[O];delete A[w.id]}}function C(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:b,dispose:M,releaseStatesOfGeometry:S,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function Wg(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function l(c,h,u,p){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],p[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,p,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*p[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Xg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==Cn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let C=T===Js&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==On&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==zn&&!C)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=g>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:M,maxSamples:S}}function qg(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Hn,a=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let f=u.length!==0||p||n!==0||s;return s=p,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){e=h(u,p,0)},this.setState=function(u,p,f){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,d=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,_=y*4,v=d.clippingState||null;l.value=v,v=h(g,p,_,f);for(let M=0;M!==_;++M)v[M]=e[M];d.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,p,f,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let d=f+x*4,y=p.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<d)&&(m=new Float32Array(d));for(let _=0,v=f;_!==x;++_,v+=4)o.copy(u[_]).applyMatrix4(y,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Yg(i){let t=new WeakMap;function e(o,a){return a===Zs?o.mapping=es:a===Ia&&(o.mapping=ns),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Zs||a===Ia)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new ea(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var tr=4,df=[.125,.215,.35,.446,.526,.582],as=20,Yl=new Qi,pf=new Ft,Zl=null,$l=0,Jl=0,Kl=!1,os=(1+Math.sqrt(5))/2,Qs=1/os,mf=[new z(-os,Qs,0),new z(os,Qs,0),new z(-Qs,0,os),new z(Qs,0,os),new z(0,os,-Qs),new z(0,os,Qs),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)],Zg=new z,xc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Zg}=r;Zl=this._renderer.getRenderTarget(),$l=this._renderer.getActiveCubeFace(),Jl=this._renderer.getActiveMipmapLevel(),Kl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_f(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Zl,$l,Jl),this._renderer.xr.enabled=Kl,t.scissorTest=!1,mc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===es||t.mapping===ns?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Zl=this._renderer.getRenderTarget(),$l=this._renderer.getActiveCubeFace(),Jl=this._renderer.getActiveMipmapLevel(),Kl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ln,minFilter:ln,generateMipmaps:!1,type:Js,format:Cn,colorSpace:Ji,depthBuffer:!1},s=gf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=gf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=$g(r)),this._blurMaterial=Jg(r,t,e)}return s}_compileMaterial(t){let e=new He(this._lodPlanes[0],t);this._renderer.compile(e,Yl)}_sceneToCubeUV(t,e,n,s,r){let l=new Ge(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,p=u.autoClear,f=u.toneMapping;u.getClearColor(pf),u.toneMapping=gi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new le({name:"PMREM.Background",side:$e,depthWrite:!1,depthTest:!1}),m=new He(new wn,x),d=!1,y=t.background;y?y.isColor&&(x.color.copy(y),t.background=null,d=!0):(x.color.copy(pf),d=!0);for(let _=0;_<6;_++){let v=_%3;v===0?(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[_],r.y,r.z)):v===1?(l.up.set(0,0,c[_]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[_],r.z)):(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[_]));let M=this._cubeSize;mc(s,v*M,_>2?M:0,M,M),u.setRenderTarget(s),d&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=p,t.background=y}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===es||t.mapping===ns;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=_f()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new He(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;mc(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Yl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=mf[(s-r-1)%mf.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new He(this._lodPlanes[s],c),p=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*as-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):as;m>as&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${as}`);let d=[],y=0;for(let T=0;T<as;++T){let C=T/x,b=Math.exp(-C*C/2);d.push(b),T===0?y+=b:T<m&&(y+=2*b)}for(let T=0;T<d.length;T++)d[T]=d[T]/y;p.envMap.value=t.texture,p.samples.value=m,p.weights.value=d,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:_}=this;p.dTheta.value=g,p.mipInt.value=_-n;let v=this._sizeLods[s],M=3*v*(s>_-tr?s-_+tr:0),S=4*(this._cubeSize-v);mc(e,M,S,3*v,2*v),l.setRenderTarget(e),l.render(u,Yl)}};function $g(i){let t=[],e=[],n=[],s=i,r=i-tr+1+df.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-tr?l=df[o-i+tr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,p=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,d=1,y=new Float32Array(x*g*f),_=new Float32Array(m*g*f),v=new Float32Array(d*g*f);for(let S=0;S<f;S++){let T=S%3*2/3-1,C=S>2?0:-1,b=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];y.set(b,x*g*S),_.set(p,m*g*S);let w=[S,S,S,S,S,S];v.set(w,d*g*S)}let M=new _e;M.setAttribute("position",new Xe(y,x)),M.setAttribute("uv",new Xe(_,m)),M.setAttribute("faceIndex",new Xe(v,d)),t.push(M),s>tr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function gf(i,t,e){let n=new bn(i,t,e);return n.texture.mapping=eo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function mc(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Jg(i,t,e){let n=new Float32Array(as),s=new z(0,1,0);return new Ye({name:"SphericalGaussianBlur",defines:{n:as,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ah(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function xf(){return new Ye({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ah(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function _f(){return new Ye({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ah(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:mi,depthTest:!1,depthWrite:!1})}function ah(){return`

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
	`}function Kg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Zs||l===Ia,h=l===es||l===ns;if(c||h){let u=t.get(a),p=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new xc(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new xc(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function jg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ks("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Qg(i,t,e,n){let s={},r=new WeakMap;function o(u){let p=u.target;p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id];let f=r.get(p);f&&(t.remove(f),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(u,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,e.memory.geometries++),p}function l(u){let p=u.attributes;for(let f in p)t.update(p[f],i.ARRAY_BUFFER)}function c(u){let p=[],f=u.index,g=u.attributes.position,x=0;if(f!==null){let y=f.array;x=f.version;for(let _=0,v=y.length;_<v;_+=3){let M=y[_+0],S=y[_+1],T=y[_+2];p.push(M,S,S,T,T,M)}}else if(g!==void 0){let y=g.array;x=g.version;for(let _=0,v=y.length/3-1;_<v;_+=3){let M=_+0,S=_+1,T=_+2;p.push(M,S,S,T,T,M)}}else return;let m=new(Vl(p)?Dr:Pr)(p,1);m.version=x;let d=r.get(u);d&&t.remove(d),r.set(u,m)}function h(u){let p=r.get(u);if(p){let f=u.index;f!==null&&p.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function t1(i,t,e){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,f){i.drawElements(n,f,r,p*o),e.update(f,n,1)}function c(p,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,p*o,g),e.update(f,n,g))}function h(p,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,p,0,g);let m=0;for(let d=0;d<g;d++)m+=f[d];e.update(m,n,1)}function u(p,f,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<p.length;d++)c(p[d]/o,f[d],x[d]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,p,0,x,0,g);let d=0;for(let y=0;y<g;y++)d+=f[y]*x[y];e.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function e1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function n1(i,t,e){let n=new WeakMap,s=new Se;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,p=n.get(a);if(p===void 0||p.count!==u){let b=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",b)};p!==void 0&&p.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],_=0;f===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let v=a.attributes.position.count*_,M=1;v>t.maxTextureSize&&(M=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let S=new Float32Array(v*M*4*u),T=new Rr(S,v,M,u);T.type=zn,T.needsUpdate=!0;let C=_*4;for(let w=0;w<u;w++){let P=m[w],A=d[w],L=y[w],O=v*M*4*w;for(let D=0;D<P.count;D++){let N=D*C;f===!0&&(s.fromBufferAttribute(P,D),S[O+N+0]=s.x,S[O+N+1]=s.y,S[O+N+2]=s.z,S[O+N+3]=0),g===!0&&(s.fromBufferAttribute(A,D),S[O+N+4]=s.x,S[O+N+5]=s.y,S[O+N+6]=s.z,S[O+N+7]=0),x===!0&&(s.fromBufferAttribute(L,D),S[O+N+8]=s.x,S[O+N+9]=s.y,S[O+N+10]=s.z,S[O+N+11]=L.itemSize===4?s.w:1)}}p={count:u,texture:T,size:new Et(v,M)},n.set(a,p),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function i1(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Bf=new qe,vf=new zr(1,1),Of=new Rr,zf=new jo,kf=new Ur,yf=[],Mf=[],bf=new Float32Array(16),Sf=new Float32Array(9),wf=new Float32Array(4);function nr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=yf[s];if(r===void 0&&(r=new Float32Array(s),yf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Be(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Oe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function vc(i,t){let e=Mf[t];e===void 0&&(e=new Int32Array(t),Mf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function s1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function r1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2fv(this.addr,t),Oe(e,t)}}function o1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Be(e,t))return;i.uniform3fv(this.addr,t),Oe(e,t)}}function a1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4fv(this.addr,t),Oe(e,t)}}function c1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Oe(e,t)}else{if(Be(e,n))return;wf.set(n),i.uniformMatrix2fv(this.addr,!1,wf),Oe(e,n)}}function l1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Oe(e,t)}else{if(Be(e,n))return;Sf.set(n),i.uniformMatrix3fv(this.addr,!1,Sf),Oe(e,n)}}function h1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Be(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Oe(e,t)}else{if(Be(e,n))return;bf.set(n),i.uniformMatrix4fv(this.addr,!1,bf),Oe(e,n)}}function u1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function f1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2iv(this.addr,t),Oe(e,t)}}function d1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;i.uniform3iv(this.addr,t),Oe(e,t)}}function p1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4iv(this.addr,t),Oe(e,t)}}function m1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function g1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Be(e,t))return;i.uniform2uiv(this.addr,t),Oe(e,t)}}function x1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Be(e,t))return;i.uniform3uiv(this.addr,t),Oe(e,t)}}function _1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Be(e,t))return;i.uniform4uiv(this.addr,t),Oe(e,t)}}function v1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(vf.compareFunction=Bl,r=vf):r=Bf,e.setTexture2D(t||r,s)}function y1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||zf,s)}function M1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||kf,s)}function b1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Of,s)}function S1(i){switch(i){case 5126:return s1;case 35664:return r1;case 35665:return o1;case 35666:return a1;case 35674:return c1;case 35675:return l1;case 35676:return h1;case 5124:case 35670:return u1;case 35667:case 35671:return f1;case 35668:case 35672:return d1;case 35669:case 35673:return p1;case 5125:return m1;case 36294:return g1;case 36295:return x1;case 36296:return _1;case 35678:case 36198:case 36298:case 36306:case 35682:return v1;case 35679:case 36299:case 36307:return y1;case 35680:case 36300:case 36308:case 36293:return M1;case 36289:case 36303:case 36311:case 36292:return b1}}function w1(i,t){i.uniform1fv(this.addr,t)}function T1(i,t){let e=nr(t,this.size,2);i.uniform2fv(this.addr,e)}function E1(i,t){let e=nr(t,this.size,3);i.uniform3fv(this.addr,e)}function A1(i,t){let e=nr(t,this.size,4);i.uniform4fv(this.addr,e)}function C1(i,t){let e=nr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function R1(i,t){let e=nr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function I1(i,t){let e=nr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function P1(i,t){i.uniform1iv(this.addr,t)}function D1(i,t){i.uniform2iv(this.addr,t)}function L1(i,t){i.uniform3iv(this.addr,t)}function U1(i,t){i.uniform4iv(this.addr,t)}function N1(i,t){i.uniform1uiv(this.addr,t)}function F1(i,t){i.uniform2uiv(this.addr,t)}function B1(i,t){i.uniform3uiv(this.addr,t)}function O1(i,t){i.uniform4uiv(this.addr,t)}function z1(i,t,e){let n=this.cache,s=t.length,r=vc(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Bf,r[o])}function k1(i,t,e){let n=this.cache,s=t.length,r=vc(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||zf,r[o])}function V1(i,t,e){let n=this.cache,s=t.length,r=vc(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||kf,r[o])}function G1(i,t,e){let n=this.cache,s=t.length,r=vc(e,s);Be(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Of,r[o])}function H1(i){switch(i){case 5126:return w1;case 35664:return T1;case 35665:return E1;case 35666:return A1;case 35674:return C1;case 35675:return R1;case 35676:return I1;case 5124:case 35670:return P1;case 35667:case 35671:return D1;case 35668:case 35672:return L1;case 35669:case 35673:return U1;case 5125:return N1;case 36294:return F1;case 36295:return B1;case 36296:return O1;case 35678:case 36198:case 36298:case 36306:case 35682:return z1;case 35679:case 36299:case 36307:return k1;case 35680:case 36300:case 36308:case 36293:return V1;case 36289:case 36303:case 36311:case 36292:return G1}}var Ql=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=S1(e.type)}},th=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=H1(e.type)}},eh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},jl=/(\w+)(\])?(\[|\.)?/g;function Tf(i,t){i.seq.push(t),i.map[t.id]=t}function W1(i,t,e){let n=i.name,s=n.length;for(jl.lastIndex=0;;){let r=jl.exec(n),o=jl.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Tf(e,c===void 0?new Ql(a,i,t):new th(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new eh(a),Tf(e,u)),e=u}}}var er=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);W1(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Ef(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var X1=37297,q1=0;function Y1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Af=new Jt;function Z1(i){oe._getMatrix(Af,oe.workingColorSpace,i);let t=`mat3( ${Af.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(i)){case Ar:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Cf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Y1(i.getShaderSource(t),a)}else return r}function $1(i,t){let e=Z1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function J1(i,t){let e;switch(t){case Gu:e="Linear";break;case Hu:e="Reinhard";break;case Wu:e="Cineon";break;case Xu:e="ACESFilmic";break;case Yu:e="AgX";break;case Zu:e="Neutral";break;case qu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var gc=new z;function K1(){oe.getLuminanceCoefficients(gc);let i=gc.x.toFixed(4),t=gc.y.toFixed(4),e=gc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function j1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(co).join(`
`)}function Q1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function tx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function co(i){return i!==""}function Rf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function If(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ex=/^[ \t]*#include +<([\w\d./]+)>/gm;function nh(i){return i.replace(ex,ix)}var nx=new Map;function ix(i,t){let e=ee[t];if(e===void 0){let n=nx.get(t);if(n!==void 0)e=ee[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return nh(e)}var sx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pf(i){return i.replace(sx,rx)}function rx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Df(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function ox(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===to?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Mu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Yn&&(t="SHADOWMAP_TYPE_VSM"),t}function ax(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case es:case ns:t="ENVMAP_TYPE_CUBE";break;case eo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function cx(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ns&&(t="ENVMAP_MODE_REFRACTION"),t}function lx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ra:t="ENVMAP_BLENDING_MULTIPLY";break;case ku:t="ENVMAP_BLENDING_MIX";break;case Vu:t="ENVMAP_BLENDING_ADD";break}return t}function hx(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function ux(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=ox(e),c=ax(e),h=cx(e),u=lx(e),p=hx(e),f=j1(e),g=Q1(r),x=s.createProgram(),m,d,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(co).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(co).join(`
`),d.length>0&&(d+=`
`)):(m=[Df(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(co).join(`
`),d=[Df(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==gi?"#define TONE_MAPPING":"",e.toneMapping!==gi?ee.tonemapping_pars_fragment:"",e.toneMapping!==gi?J1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,$1("linearToOutputTexel",e.outputColorSpace),K1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(co).join(`
`)),o=nh(o),o=Rf(o,e),o=If(o,e),a=nh(a),a=Rf(a,e),a=If(a,e),o=Pf(o),a=Pf(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===zl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===zl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let _=y+m+o,v=y+d+a,M=Ef(s,s.VERTEX_SHADER,_),S=Ef(s,s.FRAGMENT_SHADER,v);s.attachShader(x,M),s.attachShader(x,S),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(P){if(i.debug.checkShaderErrors){let A=s.getProgramInfoLog(x)||"",L=s.getShaderInfoLog(M)||"",O=s.getShaderInfoLog(S)||"",D=A.trim(),N=L.trim(),X=O.trim(),U=!0,K=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,M,S);else{let at=Cf(s,M,"vertex"),it=Cf(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+D+`
`+at+`
`+it)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(N===""||X==="")&&(K=!1);K&&(P.diagnostics={runnable:U,programLog:D,vertexShader:{log:N,prefix:m},fragmentShader:{log:X,prefix:d}})}s.deleteShader(M),s.deleteShader(S),C=new er(s,x),b=tx(s,x)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(x,X1)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=q1++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=S,this}var fx=0,ih=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new sh(t),e.set(t,n)),n}},sh=class{constructor(t){this.id=fx++,this.code=t,this.usedTimes=0}};function dx(i,t,e,n,s,r,o){let a=new Ir,l=new ih,c=new Set,h=[],u=s.logarithmicDepthBuffer,p=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,w,P,A,L){let O=A.fog,D=L.geometry,N=b.isMeshStandardMaterial?A.environment:null,X=(b.isMeshStandardMaterial?e:t).get(b.envMap||N),U=X&&X.mapping===eo?X.image.height:null,K=g[b.type];b.precision!==null&&(f=s.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let at=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,it=at!==void 0?at.length:0,ct=0;D.morphAttributes.position!==void 0&&(ct=1),D.morphAttributes.normal!==void 0&&(ct=2),D.morphAttributes.color!==void 0&&(ct=3);let Mt,Rt,Yt,H;if(K){let ce=Zn[K];Mt=ce.vertexShader,Rt=ce.fragmentShader}else Mt=b.vertexShader,Rt=b.fragmentShader,l.update(b),Yt=l.getVertexShaderID(b),H=l.getFragmentShaderID(b);let st=i.getRenderTarget(),vt=i.state.buffers.depth.getReversed(),It=L.isInstancedMesh===!0,bt=L.isBatchedMesh===!0,Qt=!!b.map,qt=!!b.matcap,F=!!X,B=!!b.aoMap,j=!!b.lightMap,et=!!b.bumpMap,J=!!b.normalMap,pt=!!b.displacementMap,q=!!b.emissiveMap,nt=!!b.metalnessMap,lt=!!b.roughnessMap,mt=b.anisotropy>0,R=b.clearcoat>0,E=b.dispersion>0,V=b.iridescence>0,Z=b.sheen>0,rt=b.transmission>0,Q=mt&&!!b.anisotropyMap,Nt=R&&!!b.clearcoatMap,gt=R&&!!b.clearcoatNormalMap,Dt=R&&!!b.clearcoatRoughnessMap,Bt=V&&!!b.iridescenceMap,ft=V&&!!b.iridescenceThicknessMap,Tt=Z&&!!b.sheenColorMap,Ht=Z&&!!b.sheenRoughnessMap,Ot=!!b.specularMap,St=!!b.specularColorMap,Kt=!!b.specularIntensityMap,k=rt&&!!b.transmissionMap,dt=rt&&!!b.thicknessMap,_t=!!b.gradientMap,Pt=!!b.alphaMap,ht=b.alphaTest>0,ot=!!b.alphaHash,Ut=!!b.extensions,$t=gi;b.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&($t=i.toneMapping);let be={shaderID:K,shaderType:b.type,shaderName:b.name,vertexShader:Mt,fragmentShader:Rt,defines:b.defines,customVertexShaderID:Yt,customFragmentShaderID:H,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:bt,batchingColor:bt&&L._colorsTexture!==null,instancing:It,instancingColor:It&&L.instanceColor!==null,instancingMorph:It&&L.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:st===null?i.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:Ji,alphaToCoverage:!!b.alphaToCoverage,map:Qt,matcap:qt,envMap:F,envMapMode:F&&X.mapping,envMapCubeUVHeight:U,aoMap:B,lightMap:j,bumpMap:et,normalMap:J,displacementMap:p&&pt,emissiveMap:q,normalMapObjectSpace:J&&b.normalMapType===ju,normalMapTangentSpace:J&&b.normalMapType===dc,metalnessMap:nt,roughnessMap:lt,anisotropy:mt,anisotropyMap:Q,clearcoat:R,clearcoatMap:Nt,clearcoatNormalMap:gt,clearcoatRoughnessMap:Dt,dispersion:E,iridescence:V,iridescenceMap:Bt,iridescenceThicknessMap:ft,sheen:Z,sheenColorMap:Tt,sheenRoughnessMap:Ht,specularMap:Ot,specularColorMap:St,specularIntensityMap:Kt,transmission:rt,transmissionMap:k,thicknessMap:dt,gradientMap:_t,opaque:b.transparent===!1&&b.blending===Zi&&b.alphaToCoverage===!1,alphaMap:Pt,alphaTest:ht,alphaHash:ot,combine:b.combine,mapUv:Qt&&x(b.map.channel),aoMapUv:B&&x(b.aoMap.channel),lightMapUv:j&&x(b.lightMap.channel),bumpMapUv:et&&x(b.bumpMap.channel),normalMapUv:J&&x(b.normalMap.channel),displacementMapUv:pt&&x(b.displacementMap.channel),emissiveMapUv:q&&x(b.emissiveMap.channel),metalnessMapUv:nt&&x(b.metalnessMap.channel),roughnessMapUv:lt&&x(b.roughnessMap.channel),anisotropyMapUv:Q&&x(b.anisotropyMap.channel),clearcoatMapUv:Nt&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:gt&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Dt&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Bt&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Ht&&x(b.sheenRoughnessMap.channel),specularMapUv:Ot&&x(b.specularMap.channel),specularColorMapUv:St&&x(b.specularColorMap.channel),specularIntensityMapUv:Kt&&x(b.specularIntensityMap.channel),transmissionMapUv:k&&x(b.transmissionMap.channel),thicknessMapUv:dt&&x(b.thicknessMap.channel),alphaMapUv:Pt&&x(b.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(J||mt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!D.attributes.uv&&(Qt||Pt),fog:!!O,useFog:b.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:vt,skinning:L.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:ct,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:$t,decodeVideoTexture:Qt&&b.map.isVideoTexture===!0&&oe.getTransfer(b.map.colorSpace)===pe,decodeVideoTextureEmissive:q&&b.emissiveMap.isVideoTexture===!0&&oe.getTransfer(b.emissiveMap.colorSpace)===pe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===he,flipSided:b.side===$e,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ut&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&b.extensions.multiDraw===!0||bt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return be.vertexUv1s=c.has(1),be.vertexUv2s=c.has(2),be.vertexUv3s=c.has(3),c.clear(),be}function d(b){let w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(let P in b.defines)w.push(P),w.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(y(w,b),_(w,b),w.push(i.outputColorSpace)),w.push(b.customProgramCacheKey),w.join()}function y(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapCubeUVHeight),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.morphAttributeCount),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbes),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function _(b,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){let w=g[b.type],P;if(w){let A=Zn[w];P=hf.clone(A.uniforms)}else P=b.uniforms;return P}function M(b,w){let P;for(let A=0,L=h.length;A<L;A++){let O=h[A];if(O.cacheKey===w){P=O,++P.usedTimes;break}}return P===void 0&&(P=new ux(i,w,b,r),h.push(P)),P}function S(b){if(--b.usedTimes===0){let w=h.indexOf(b);h[w]=h[h.length-1],h.pop(),b.destroy()}}function T(b){l.remove(b)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:v,acquireProgram:M,releaseProgram:S,releaseShaderCache:T,programs:h,dispose:C}}function px(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function mx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Lf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Uf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,p,f,g,x,m){let d=i[t];return d===void 0?(d={id:u.id,object:u,geometry:p,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[t]=d):(d.id=u.id,d.object=u,d.geometry=p,d.material=f,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=x,d.group=m),t++,d}function a(u,p,f,g,x,m){let d=o(u,p,f,g,x,m);f.transmission>0?n.push(d):f.transparent===!0?s.push(d):e.push(d)}function l(u,p,f,g,x,m){let d=o(u,p,f,g,x,m);f.transmission>0?n.unshift(d):f.transparent===!0?s.unshift(d):e.unshift(d)}function c(u,p){e.length>1&&e.sort(u||mx),n.length>1&&n.sort(p||Lf),s.length>1&&s.sort(p||Lf)}function h(){for(let u=t,p=i.length;u<p;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function gx(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Uf,i.set(n,[o])):s>=r.length?(o=new Uf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function xx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new Ft};break;case"SpotLight":e={position:new z,direction:new z,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new z,halfWidth:new z,halfHeight:new z};break}return i[t.id]=e,e}}}function _x(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var vx=0;function yx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Mx(i){let t=new xx,e=_x(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new z);let s=new z,r=new re,o=new re;function a(c){let h=0,u=0,p=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,g=0,x=0,m=0,d=0,y=0,_=0,v=0,M=0,S=0,T=0;c.sort(yx);for(let b=0,w=c.length;b<w;b++){let P=c[b],A=P.color,L=P.intensity,O=P.distance,D=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=A.r*L,u+=A.g*L,p+=A.b*L;else if(P.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(P.sh.coefficients[N],L);T++}else if(P.isDirectionalLight){let N=t.get(P);if(N.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let X=P.shadow,U=e.get(P);U.shadowIntensity=X.intensity,U.shadowBias=X.bias,U.shadowNormalBias=X.normalBias,U.shadowRadius=X.radius,U.shadowMapSize=X.mapSize,n.directionalShadow[f]=U,n.directionalShadowMap[f]=D,n.directionalShadowMatrix[f]=P.shadow.matrix,y++}n.directional[f]=N,f++}else if(P.isSpotLight){let N=t.get(P);N.position.setFromMatrixPosition(P.matrixWorld),N.color.copy(A).multiplyScalar(L),N.distance=O,N.coneCos=Math.cos(P.angle),N.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),N.decay=P.decay,n.spot[x]=N;let X=P.shadow;if(P.map&&(n.spotLightMap[M]=P.map,M++,X.updateMatrices(P),P.castShadow&&S++),n.spotLightMatrix[x]=X.matrix,P.castShadow){let U=e.get(P);U.shadowIntensity=X.intensity,U.shadowBias=X.bias,U.shadowNormalBias=X.normalBias,U.shadowRadius=X.radius,U.shadowMapSize=X.mapSize,n.spotShadow[x]=U,n.spotShadowMap[x]=D,v++}x++}else if(P.isRectAreaLight){let N=t.get(P);N.color.copy(A).multiplyScalar(L),N.halfWidth.set(P.width*.5,0,0),N.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=N,m++}else if(P.isPointLight){let N=t.get(P);if(N.color.copy(P.color).multiplyScalar(P.intensity),N.distance=P.distance,N.decay=P.decay,P.castShadow){let X=P.shadow,U=e.get(P);U.shadowIntensity=X.intensity,U.shadowBias=X.bias,U.shadowNormalBias=X.normalBias,U.shadowRadius=X.radius,U.shadowMapSize=X.mapSize,U.shadowCameraNear=X.camera.near,U.shadowCameraFar=X.camera.far,n.pointShadow[g]=U,n.pointShadowMap[g]=D,n.pointShadowMatrix[g]=P.shadow.matrix,_++}n.point[g]=N,g++}else if(P.isHemisphereLight){let N=t.get(P);N.skyColor.copy(P.color).multiplyScalar(L),N.groundColor.copy(P.groundColor).multiplyScalar(L),n.hemi[d]=N,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=yt.LTC_FLOAT_1,n.rectAreaLTC2=yt.LTC_FLOAT_2):(n.rectAreaLTC1=yt.LTC_HALF_1,n.rectAreaLTC2=yt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=p;let C=n.hash;(C.directionalLength!==f||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==m||C.hemiLength!==d||C.numDirectionalShadows!==y||C.numPointShadows!==_||C.numSpotShadows!==v||C.numSpotMaps!==M||C.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+M-S,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=T,C.directionalLength=f,C.pointLength=g,C.spotLength=x,C.rectAreaLength=m,C.hemiLength=d,C.numDirectionalShadows=y,C.numPointShadows=_,C.numSpotShadows=v,C.numSpotMaps=M,C.numLightProbes=T,n.version=vx++)}function l(c,h){let u=0,p=0,f=0,g=0,x=0,m=h.matrixWorldInverse;for(let d=0,y=c.length;d<y;d++){let _=c[d];if(_.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(_.isSpotLight){let v=n.spot[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(_.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let v=n.point[p];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),p++}else if(_.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function Nf(i){let t=new Mx(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function bx(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Nf(i),t.set(s,[a])):r>=o.length?(a=new Nf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Sx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wx=`uniform sampler2D shadow_pass;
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
}`;function Tx(i,t,e){let n=new Xs,s=new Et,r=new Et,o=new Se,a=new ha({depthPacking:Ku}),l=new ua,c={},h=e.maxTextureSize,u={[di]:$e,[$e]:di,[he]:he},p=new Ye({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:Sx,fragmentShader:wx}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let g=new _e;g.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new He(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=to;let d=this.type;this.render=function(S,T,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let b=i.getRenderTarget(),w=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),A=i.state;A.setBlending(mi),A.buffers.depth.getReversed()===!0?A.buffers.color.setClear(0,0,0,0):A.buffers.color.setClear(1,1,1,1),A.buffers.depth.setTest(!0),A.setScissorTest(!1);let L=d!==Yn&&this.type===Yn,O=d===Yn&&this.type!==Yn;for(let D=0,N=S.length;D<N;D++){let X=S[D],U=X.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let K=U.getFrameExtents();if(s.multiply(K),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,U.mapSize.y=r.y)),U.map===null||L===!0||O===!0){let it=this.type!==Yn?{minFilter:Qe,magFilter:Qe}:{};U.map!==null&&U.map.dispose(),U.map=new bn(s.x,s.y,it),U.map.texture.name=X.name+".shadowMap",U.camera.updateProjectionMatrix()}i.setRenderTarget(U.map),i.clear();let at=U.getViewportCount();for(let it=0;it<at;it++){let ct=U.getViewport(it);o.set(r.x*ct.x,r.y*ct.y,r.x*ct.z,r.y*ct.w),A.viewport(o),U.updateMatrices(X,it),n=U.getFrustum(),v(T,C,U.camera,X,this.type)}U.isPointLightShadow!==!0&&this.type===Yn&&y(U,C),U.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(b,w,P)};function y(S,T){let C=t.update(x);p.defines.VSM_SAMPLES!==S.blurSamples&&(p.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new bn(s.x,s.y)),p.uniforms.shadow_pass.value=S.map.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(T,null,C,p,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(T,null,C,f,x,null)}function _(S,T,C,b){let w=null,P=C.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)w=P;else if(w=C.isPointLight===!0?l:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let A=w.uuid,L=T.uuid,O=c[A];O===void 0&&(O={},c[A]=O);let D=O[L];D===void 0&&(D=w.clone(),O[L]=D,T.addEventListener("dispose",M)),w=D}if(w.visible=T.visible,w.wireframe=T.wireframe,b===Yn?w.side=T.shadowSide!==null?T.shadowSide:T.side:w.side=T.shadowSide!==null?T.shadowSide:u[T.side],w.alphaMap=T.alphaMap,w.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,w.map=T.map,w.clipShadows=T.clipShadows,w.clippingPlanes=T.clippingPlanes,w.clipIntersection=T.clipIntersection,w.displacementMap=T.displacementMap,w.displacementScale=T.displacementScale,w.displacementBias=T.displacementBias,w.wireframeLinewidth=T.wireframeLinewidth,w.linewidth=T.linewidth,C.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let A=i.properties.get(w);A.light=C}return w}function v(S,T,C,b,w){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&w===Yn)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,S.matrixWorld);let L=t.update(S),O=S.material;if(Array.isArray(O)){let D=L.groups;for(let N=0,X=D.length;N<X;N++){let U=D[N],K=O[U.materialIndex];if(K&&K.visible){let at=_(S,K,b,w);S.onBeforeShadow(i,S,T,C,L,at,U),i.renderBufferDirect(C,null,L,at,S,U),S.onAfterShadow(i,S,T,C,L,at,U)}}}else if(O.visible){let D=_(S,O,b,w);S.onBeforeShadow(i,S,T,C,L,D,null),i.renderBufferDirect(C,null,L,D,S,null),S.onAfterShadow(i,S,T,C,L,D,null)}}let A=S.children;for(let L=0,O=A.length;L<O;L++)v(A[L],T,C,b,w)}function M(S){S.target.removeEventListener("dispose",M);for(let C in c){let b=c[C],w=S.target.uuid;w in b&&(b[w].dispose(),delete b[w])}}}var Ex={[ba]:Sa,[wa]:Aa,[Ta]:Ca,[$i]:Ea,[Sa]:ba,[Aa]:wa,[Ca]:Ta,[Ea]:$i};function Ax(i,t){function e(){let k=!1,dt=new Se,_t=null,Pt=new Se(0,0,0,0);return{setMask:function(ht){_t!==ht&&!k&&(i.colorMask(ht,ht,ht,ht),_t=ht)},setLocked:function(ht){k=ht},setClear:function(ht,ot,Ut,$t,be){be===!0&&(ht*=$t,ot*=$t,Ut*=$t),dt.set(ht,ot,Ut,$t),Pt.equals(dt)===!1&&(i.clearColor(ht,ot,Ut,$t),Pt.copy(dt))},reset:function(){k=!1,_t=null,Pt.set(-1,0,0,0)}}}function n(){let k=!1,dt=!1,_t=null,Pt=null,ht=null;return{setReversed:function(ot){if(dt!==ot){let Ut=t.get("EXT_clip_control");ot?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),dt=ot;let $t=ht;ht=null,this.setClear($t)}},getReversed:function(){return dt},setTest:function(ot){ot?st(i.DEPTH_TEST):vt(i.DEPTH_TEST)},setMask:function(ot){_t!==ot&&!k&&(i.depthMask(ot),_t=ot)},setFunc:function(ot){if(dt&&(ot=Ex[ot]),Pt!==ot){switch(ot){case ba:i.depthFunc(i.NEVER);break;case Sa:i.depthFunc(i.ALWAYS);break;case wa:i.depthFunc(i.LESS);break;case $i:i.depthFunc(i.LEQUAL);break;case Ta:i.depthFunc(i.EQUAL);break;case Ea:i.depthFunc(i.GEQUAL);break;case Aa:i.depthFunc(i.GREATER);break;case Ca:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Pt=ot}},setLocked:function(ot){k=ot},setClear:function(ot){ht!==ot&&(dt&&(ot=1-ot),i.clearDepth(ot),ht=ot)},reset:function(){k=!1,_t=null,Pt=null,ht=null,dt=!1}}}function s(){let k=!1,dt=null,_t=null,Pt=null,ht=null,ot=null,Ut=null,$t=null,be=null;return{setTest:function(ce){k||(ce?st(i.STENCIL_TEST):vt(i.STENCIL_TEST))},setMask:function(ce){dt!==ce&&!k&&(i.stencilMask(ce),dt=ce)},setFunc:function(ce,ii,Vn){(_t!==ce||Pt!==ii||ht!==Vn)&&(i.stencilFunc(ce,ii,Vn),_t=ce,Pt=ii,ht=Vn)},setOp:function(ce,ii,Vn){(ot!==ce||Ut!==ii||$t!==Vn)&&(i.stencilOp(ce,ii,Vn),ot=ce,Ut=ii,$t=Vn)},setLocked:function(ce){k=ce},setClear:function(ce){be!==ce&&(i.clearStencil(ce),be=ce)},reset:function(){k=!1,dt=null,_t=null,Pt=null,ht=null,ot=null,Ut=null,$t=null,be=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},p=new WeakMap,f=[],g=null,x=!1,m=null,d=null,y=null,_=null,v=null,M=null,S=null,T=new Ft(0,0,0),C=0,b=!1,w=null,P=null,A=null,L=null,O=null,D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,X=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(U)[1]),N=X>=1):U.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),N=X>=2);let K=null,at={},it=i.getParameter(i.SCISSOR_BOX),ct=i.getParameter(i.VIEWPORT),Mt=new Se().fromArray(it),Rt=new Se().fromArray(ct);function Yt(k,dt,_t,Pt){let ht=new Uint8Array(4),ot=i.createTexture();i.bindTexture(k,ot),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ut=0;Ut<_t;Ut++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(dt,0,i.RGBA,1,1,Pt,0,i.RGBA,i.UNSIGNED_BYTE,ht):i.texImage2D(dt+Ut,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ht);return ot}let H={};H[i.TEXTURE_2D]=Yt(i.TEXTURE_2D,i.TEXTURE_2D,1),H[i.TEXTURE_CUBE_MAP]=Yt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[i.TEXTURE_2D_ARRAY]=Yt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),H[i.TEXTURE_3D]=Yt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),st(i.DEPTH_TEST),o.setFunc($i),et(!1),J(El),st(i.CULL_FACE),B(mi);function st(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function vt(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function It(k,dt){return u[k]!==dt?(i.bindFramebuffer(k,dt),u[k]=dt,k===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=dt),k===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=dt),!0):!1}function bt(k,dt){let _t=f,Pt=!1;if(k){_t=p.get(dt),_t===void 0&&(_t=[],p.set(dt,_t));let ht=k.textures;if(_t.length!==ht.length||_t[0]!==i.COLOR_ATTACHMENT0){for(let ot=0,Ut=ht.length;ot<Ut;ot++)_t[ot]=i.COLOR_ATTACHMENT0+ot;_t.length=ht.length,Pt=!0}}else _t[0]!==i.BACK&&(_t[0]=i.BACK,Pt=!0);Pt&&i.drawBuffers(_t)}function Qt(k){return g!==k?(i.useProgram(k),g=k,!0):!1}let qt={[Ii]:i.FUNC_ADD,[Su]:i.FUNC_SUBTRACT,[wu]:i.FUNC_REVERSE_SUBTRACT};qt[Tu]=i.MIN,qt[Eu]=i.MAX;let F={[Au]:i.ZERO,[Cu]:i.ONE,[Ru]:i.SRC_COLOR,[qo]:i.SRC_ALPHA,[Nu]:i.SRC_ALPHA_SATURATE,[Lu]:i.DST_COLOR,[Pu]:i.DST_ALPHA,[Iu]:i.ONE_MINUS_SRC_COLOR,[Yo]:i.ONE_MINUS_SRC_ALPHA,[Uu]:i.ONE_MINUS_DST_COLOR,[Du]:i.ONE_MINUS_DST_ALPHA,[Fu]:i.CONSTANT_COLOR,[Bu]:i.ONE_MINUS_CONSTANT_COLOR,[Ou]:i.CONSTANT_ALPHA,[zu]:i.ONE_MINUS_CONSTANT_ALPHA};function B(k,dt,_t,Pt,ht,ot,Ut,$t,be,ce){if(k===mi){x===!0&&(vt(i.BLEND),x=!1);return}if(x===!1&&(st(i.BLEND),x=!0),k!==bu){if(k!==m||ce!==b){if((d!==Ii||v!==Ii)&&(i.blendEquation(i.FUNC_ADD),d=Ii,v=Ii),ce)switch(k){case Zi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ts:i.blendFunc(i.ONE,i.ONE);break;case Al:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Cl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Zi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ts:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Al:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Cl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}y=null,_=null,M=null,S=null,T.set(0,0,0),C=0,m=k,b=ce}return}ht=ht||dt,ot=ot||_t,Ut=Ut||Pt,(dt!==d||ht!==v)&&(i.blendEquationSeparate(qt[dt],qt[ht]),d=dt,v=ht),(_t!==y||Pt!==_||ot!==M||Ut!==S)&&(i.blendFuncSeparate(F[_t],F[Pt],F[ot],F[Ut]),y=_t,_=Pt,M=ot,S=Ut),($t.equals(T)===!1||be!==C)&&(i.blendColor($t.r,$t.g,$t.b,be),T.copy($t),C=be),m=k,b=!1}function j(k,dt){k.side===he?vt(i.CULL_FACE):st(i.CULL_FACE);let _t=k.side===$e;dt&&(_t=!_t),et(_t),k.blending===Zi&&k.transparent===!1?B(mi):B(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let Pt=k.stencilWrite;a.setTest(Pt),Pt&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),q(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?st(i.SAMPLE_ALPHA_TO_COVERAGE):vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function et(k){w!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),w=k)}function J(k){k!==vu?(st(i.CULL_FACE),k!==P&&(k===El?i.cullFace(i.BACK):k===yu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):vt(i.CULL_FACE),P=k}function pt(k){k!==A&&(N&&i.lineWidth(k),A=k)}function q(k,dt,_t){k?(st(i.POLYGON_OFFSET_FILL),(L!==dt||O!==_t)&&(i.polygonOffset(dt,_t),L=dt,O=_t)):vt(i.POLYGON_OFFSET_FILL)}function nt(k){k?st(i.SCISSOR_TEST):vt(i.SCISSOR_TEST)}function lt(k){k===void 0&&(k=i.TEXTURE0+D-1),K!==k&&(i.activeTexture(k),K=k)}function mt(k,dt,_t){_t===void 0&&(K===null?_t=i.TEXTURE0+D-1:_t=K);let Pt=at[_t];Pt===void 0&&(Pt={type:void 0,texture:void 0},at[_t]=Pt),(Pt.type!==k||Pt.texture!==dt)&&(K!==_t&&(i.activeTexture(_t),K=_t),i.bindTexture(k,dt||H[k]),Pt.type=k,Pt.texture=dt)}function R(){let k=at[K];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function E(){try{i.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function V(){try{i.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Z(){try{i.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function rt(){try{i.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Q(){try{i.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Nt(){try{i.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function gt(){try{i.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Dt(){try{i.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Bt(){try{i.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ft(){try{i.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Tt(k){Mt.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),Mt.copy(k))}function Ht(k){Rt.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),Rt.copy(k))}function Ot(k,dt){let _t=c.get(dt);_t===void 0&&(_t=new WeakMap,c.set(dt,_t));let Pt=_t.get(k);Pt===void 0&&(Pt=i.getUniformBlockIndex(dt,k.name),_t.set(k,Pt))}function St(k,dt){let Pt=c.get(dt).get(k);l.get(dt)!==Pt&&(i.uniformBlockBinding(dt,Pt,k.__bindingPointIndex),l.set(dt,Pt))}function Kt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},K=null,at={},u={},p=new WeakMap,f=[],g=null,x=!1,m=null,d=null,y=null,_=null,v=null,M=null,S=null,T=new Ft(0,0,0),C=0,b=!1,w=null,P=null,A=null,L=null,O=null,Mt.set(0,0,i.canvas.width,i.canvas.height),Rt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:st,disable:vt,bindFramebuffer:It,drawBuffers:bt,useProgram:Qt,setBlending:B,setMaterial:j,setFlipSided:et,setCullFace:J,setLineWidth:pt,setPolygonOffset:q,setScissorTest:nt,activeTexture:lt,bindTexture:mt,unbindTexture:R,compressedTexImage2D:E,compressedTexImage3D:V,texImage2D:Bt,texImage3D:ft,updateUBOMapping:Ot,uniformBlockBinding:St,texStorage2D:gt,texStorage3D:Dt,texSubImage2D:Z,texSubImage3D:rt,compressedTexSubImage2D:Q,compressedTexSubImage3D:Nt,scissor:Tt,viewport:Ht,reset:Kt}}function Cx(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Et,h=new WeakMap,u,p=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,E){return f?new OffscreenCanvas(R,E):zs("canvas")}function x(R,E,V){let Z=1,rt=mt(R);if((rt.width>V||rt.height>V)&&(Z=V/Math.max(rt.width,rt.height)),Z<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Q=Math.floor(Z*rt.width),Nt=Math.floor(Z*rt.height);u===void 0&&(u=g(Q,Nt));let gt=E?g(Q,Nt):u;return gt.width=Q,gt.height=Nt,gt.getContext("2d").drawImage(R,0,0,Q,Nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+Q+"x"+Nt+")."),gt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),R;return R}function m(R){return R.generateMipmaps}function d(R){i.generateMipmap(R)}function y(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(R,E,V,Z,rt=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Q=E;if(E===i.RED&&(V===i.FLOAT&&(Q=i.R32F),V===i.HALF_FLOAT&&(Q=i.R16F),V===i.UNSIGNED_BYTE&&(Q=i.R8)),E===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.R8UI),V===i.UNSIGNED_SHORT&&(Q=i.R16UI),V===i.UNSIGNED_INT&&(Q=i.R32UI),V===i.BYTE&&(Q=i.R8I),V===i.SHORT&&(Q=i.R16I),V===i.INT&&(Q=i.R32I)),E===i.RG&&(V===i.FLOAT&&(Q=i.RG32F),V===i.HALF_FLOAT&&(Q=i.RG16F),V===i.UNSIGNED_BYTE&&(Q=i.RG8)),E===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RG8UI),V===i.UNSIGNED_SHORT&&(Q=i.RG16UI),V===i.UNSIGNED_INT&&(Q=i.RG32UI),V===i.BYTE&&(Q=i.RG8I),V===i.SHORT&&(Q=i.RG16I),V===i.INT&&(Q=i.RG32I)),E===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),V===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),V===i.UNSIGNED_INT&&(Q=i.RGB32UI),V===i.BYTE&&(Q=i.RGB8I),V===i.SHORT&&(Q=i.RGB16I),V===i.INT&&(Q=i.RGB32I)),E===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),V===i.UNSIGNED_INT&&(Q=i.RGBA32UI),V===i.BYTE&&(Q=i.RGBA8I),V===i.SHORT&&(Q=i.RGBA16I),V===i.INT&&(Q=i.RGBA32I)),E===i.RGB&&(V===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),E===i.RGBA){let Nt=rt?Ar:oe.getTransfer(Z);V===i.FLOAT&&(Q=i.RGBA32F),V===i.HALF_FLOAT&&(Q=i.RGBA16F),V===i.UNSIGNED_BYTE&&(Q=Nt===pe?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function v(R,E){let V;return R?E===null||E===Oi||E===Ks?V=i.DEPTH24_STENCIL8:E===zn?V=i.DEPTH32F_STENCIL8:E===$s&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Oi||E===Ks?V=i.DEPTH_COMPONENT24:E===zn?V=i.DEPTH_COMPONENT32F:E===$s&&(V=i.DEPTH_COMPONENT16),V}function M(R,E){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==Qe&&R.minFilter!==ln?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.length:1}function S(R){let E=R.target;E.removeEventListener("dispose",S),C(E),E.isVideoTexture&&h.delete(E)}function T(R){let E=R.target;E.removeEventListener("dispose",T),w(E)}function C(R){let E=n.get(R);if(E.__webglInit===void 0)return;let V=R.source,Z=p.get(V);if(Z){let rt=Z[E.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&b(R),Object.keys(Z).length===0&&p.delete(V)}n.remove(R)}function b(R){let E=n.get(R);i.deleteTexture(E.__webglTexture);let V=R.source,Z=p.get(V);delete Z[E.__cacheKey],o.memory.textures--}function w(R){let E=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(E.__webglFramebuffer[Z]))for(let rt=0;rt<E.__webglFramebuffer[Z].length;rt++)i.deleteFramebuffer(E.__webglFramebuffer[Z][rt]);else i.deleteFramebuffer(E.__webglFramebuffer[Z]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[Z])}else{if(Array.isArray(E.__webglFramebuffer))for(let Z=0;Z<E.__webglFramebuffer.length;Z++)i.deleteFramebuffer(E.__webglFramebuffer[Z]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Z=0;Z<E.__webglColorRenderbuffer.length;Z++)E.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[Z]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let V=R.textures;for(let Z=0,rt=V.length;Z<rt;Z++){let Q=n.get(V[Z]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),o.memory.textures--),n.remove(V[Z])}n.remove(R)}let P=0;function A(){P=0}function L(){let R=P;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),P+=1,R}function O(R){let E=[];return E.push(R.wrapS),E.push(R.wrapT),E.push(R.wrapR||0),E.push(R.magFilter),E.push(R.minFilter),E.push(R.anisotropy),E.push(R.internalFormat),E.push(R.format),E.push(R.type),E.push(R.generateMipmaps),E.push(R.premultiplyAlpha),E.push(R.flipY),E.push(R.unpackAlignment),E.push(R.colorSpace),E.join()}function D(R,E){let V=n.get(R);if(R.isVideoTexture&&nt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&V.__version!==R.version){let Z=R.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H(V,R,E);return}}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+E)}function N(R,E){let V=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){H(V,R,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+E)}function X(R,E){let V=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){H(V,R,E);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+E)}function U(R,E){let V=n.get(R);if(R.version>0&&V.__version!==R.version){st(V,R,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+E)}let K={[Pi]:i.REPEAT,[Ri]:i.CLAMP_TO_EDGE,[Fs]:i.MIRRORED_REPEAT},at={[Qe]:i.NEAREST,[$u]:i.NEAREST_MIPMAP_NEAREST,[no]:i.NEAREST_MIPMAP_LINEAR,[ln]:i.LINEAR,[Pa]:i.LINEAR_MIPMAP_NEAREST,[Bi]:i.LINEAR_MIPMAP_LINEAR},it={[Qu]:i.NEVER,[of]:i.ALWAYS,[tf]:i.LESS,[Bl]:i.LEQUAL,[ef]:i.EQUAL,[rf]:i.GEQUAL,[nf]:i.GREATER,[sf]:i.NOTEQUAL};function ct(R,E){if(E.type===zn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===ln||E.magFilter===Pa||E.magFilter===no||E.magFilter===Bi||E.minFilter===ln||E.minFilter===Pa||E.minFilter===no||E.minFilter===Bi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,K[E.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,K[E.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,K[E.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,at[E.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,at[E.minFilter]),E.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,it[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Qe||E.minFilter!==no&&E.minFilter!==Bi||E.type===zn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Mt(R,E){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,E.addEventListener("dispose",S));let Z=E.source,rt=p.get(Z);rt===void 0&&(rt={},p.set(Z,rt));let Q=O(E);if(Q!==R.__cacheKey){rt[Q]===void 0&&(rt[Q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),rt[Q].usedTimes++;let Nt=rt[R.__cacheKey];Nt!==void 0&&(rt[R.__cacheKey].usedTimes--,Nt.usedTimes===0&&b(E)),R.__cacheKey=Q,R.__webglTexture=rt[Q].texture}return V}function Rt(R,E,V){return Math.floor(Math.floor(R/V)/E)}function Yt(R,E,V,Z){let Q=R.updateRanges;if(Q.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,V,Z,E.data);else{Q.sort((ft,Tt)=>ft.start-Tt.start);let Nt=0;for(let ft=1;ft<Q.length;ft++){let Tt=Q[Nt],Ht=Q[ft],Ot=Tt.start+Tt.count,St=Rt(Ht.start,E.width,4),Kt=Rt(Tt.start,E.width,4);Ht.start<=Ot+1&&St===Kt&&Rt(Ht.start+Ht.count-1,E.width,4)===St?Tt.count=Math.max(Tt.count,Ht.start+Ht.count-Tt.start):(++Nt,Q[Nt]=Ht)}Q.length=Nt+1;let gt=i.getParameter(i.UNPACK_ROW_LENGTH),Dt=i.getParameter(i.UNPACK_SKIP_PIXELS),Bt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let ft=0,Tt=Q.length;ft<Tt;ft++){let Ht=Q[ft],Ot=Math.floor(Ht.start/4),St=Math.ceil(Ht.count/4),Kt=Ot%E.width,k=Math.floor(Ot/E.width),dt=St,_t=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Kt),i.pixelStorei(i.UNPACK_SKIP_ROWS,k),e.texSubImage2D(i.TEXTURE_2D,0,Kt,k,dt,_t,V,Z,E.data)}R.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,gt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Dt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Bt)}}function H(R,E,V){let Z=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(Z=i.TEXTURE_3D);let rt=Mt(R,E),Q=E.source;e.bindTexture(Z,R.__webglTexture,i.TEXTURE0+V);let Nt=n.get(Q);if(Q.version!==Nt.__version||rt===!0){e.activeTexture(i.TEXTURE0+V);let gt=oe.getPrimaries(oe.workingColorSpace),Dt=E.colorSpace===xi?null:oe.getPrimaries(E.colorSpace),Bt=E.colorSpace===xi||gt===Dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt);let ft=x(E.image,!1,s.maxTextureSize);ft=lt(E,ft);let Tt=r.convert(E.format,E.colorSpace),Ht=r.convert(E.type),Ot=_(E.internalFormat,Tt,Ht,E.colorSpace,E.isVideoTexture);ct(Z,E);let St,Kt=E.mipmaps,k=E.isVideoTexture!==!0,dt=Nt.__version===void 0||rt===!0,_t=Q.dataReady,Pt=M(E,ft);if(E.isDepthTexture)Ot=v(E.format===js,E.type),dt&&(k?e.texStorage2D(i.TEXTURE_2D,1,Ot,ft.width,ft.height):e.texImage2D(i.TEXTURE_2D,0,Ot,ft.width,ft.height,0,Tt,Ht,null));else if(E.isDataTexture)if(Kt.length>0){k&&dt&&e.texStorage2D(i.TEXTURE_2D,Pt,Ot,Kt[0].width,Kt[0].height);for(let ht=0,ot=Kt.length;ht<ot;ht++)St=Kt[ht],k?_t&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,St.width,St.height,Tt,Ht,St.data):e.texImage2D(i.TEXTURE_2D,ht,Ot,St.width,St.height,0,Tt,Ht,St.data);E.generateMipmaps=!1}else k?(dt&&e.texStorage2D(i.TEXTURE_2D,Pt,Ot,ft.width,ft.height),_t&&Yt(E,ft,Tt,Ht)):e.texImage2D(i.TEXTURE_2D,0,Ot,ft.width,ft.height,0,Tt,Ht,ft.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){k&&dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Pt,Ot,Kt[0].width,Kt[0].height,ft.depth);for(let ht=0,ot=Kt.length;ht<ot;ht++)if(St=Kt[ht],E.format!==Cn)if(Tt!==null)if(k){if(_t)if(E.layerUpdates.size>0){let Ut=ql(St.width,St.height,E.format,E.type);for(let $t of E.layerUpdates){let be=St.data.subarray($t*Ut/St.data.BYTES_PER_ELEMENT,($t+1)*Ut/St.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,$t,St.width,St.height,1,Tt,be)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,St.width,St.height,ft.depth,Tt,St.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ht,Ot,St.width,St.height,ft.depth,0,St.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?_t&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ht,0,0,0,St.width,St.height,ft.depth,Tt,Ht,St.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ht,Ot,St.width,St.height,ft.depth,0,Tt,Ht,St.data)}else{k&&dt&&e.texStorage2D(i.TEXTURE_2D,Pt,Ot,Kt[0].width,Kt[0].height);for(let ht=0,ot=Kt.length;ht<ot;ht++)St=Kt[ht],E.format!==Cn?Tt!==null?k?_t&&e.compressedTexSubImage2D(i.TEXTURE_2D,ht,0,0,St.width,St.height,Tt,St.data):e.compressedTexImage2D(i.TEXTURE_2D,ht,Ot,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?_t&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,St.width,St.height,Tt,Ht,St.data):e.texImage2D(i.TEXTURE_2D,ht,Ot,St.width,St.height,0,Tt,Ht,St.data)}else if(E.isDataArrayTexture)if(k){if(dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Pt,Ot,ft.width,ft.height,ft.depth),_t)if(E.layerUpdates.size>0){let ht=ql(ft.width,ft.height,E.format,E.type);for(let ot of E.layerUpdates){let Ut=ft.data.subarray(ot*ht/ft.data.BYTES_PER_ELEMENT,(ot+1)*ht/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ot,ft.width,ft.height,1,Tt,Ht,Ut)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,Tt,Ht,ft.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ot,ft.width,ft.height,ft.depth,0,Tt,Ht,ft.data);else if(E.isData3DTexture)k?(dt&&e.texStorage3D(i.TEXTURE_3D,Pt,Ot,ft.width,ft.height,ft.depth),_t&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,Tt,Ht,ft.data)):e.texImage3D(i.TEXTURE_3D,0,Ot,ft.width,ft.height,ft.depth,0,Tt,Ht,ft.data);else if(E.isFramebufferTexture){if(dt)if(k)e.texStorage2D(i.TEXTURE_2D,Pt,Ot,ft.width,ft.height);else{let ht=ft.width,ot=ft.height;for(let Ut=0;Ut<Pt;Ut++)e.texImage2D(i.TEXTURE_2D,Ut,Ot,ht,ot,0,Tt,Ht,null),ht>>=1,ot>>=1}}else if(Kt.length>0){if(k&&dt){let ht=mt(Kt[0]);e.texStorage2D(i.TEXTURE_2D,Pt,Ot,ht.width,ht.height)}for(let ht=0,ot=Kt.length;ht<ot;ht++)St=Kt[ht],k?_t&&e.texSubImage2D(i.TEXTURE_2D,ht,0,0,Tt,Ht,St):e.texImage2D(i.TEXTURE_2D,ht,Ot,Tt,Ht,St);E.generateMipmaps=!1}else if(k){if(dt){let ht=mt(ft);e.texStorage2D(i.TEXTURE_2D,Pt,Ot,ht.width,ht.height)}_t&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,Ht,ft)}else e.texImage2D(i.TEXTURE_2D,0,Ot,Tt,Ht,ft);m(E)&&d(Z),Nt.__version=Q.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function st(R,E,V){if(E.image.length!==6)return;let Z=Mt(R,E),rt=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+V);let Q=n.get(rt);if(rt.version!==Q.__version||Z===!0){e.activeTexture(i.TEXTURE0+V);let Nt=oe.getPrimaries(oe.workingColorSpace),gt=E.colorSpace===xi?null:oe.getPrimaries(E.colorSpace),Dt=E.colorSpace===xi||Nt===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);let Bt=E.isCompressedTexture||E.image[0].isCompressedTexture,ft=E.image[0]&&E.image[0].isDataTexture,Tt=[];for(let ot=0;ot<6;ot++)!Bt&&!ft?Tt[ot]=x(E.image[ot],!0,s.maxCubemapSize):Tt[ot]=ft?E.image[ot].image:E.image[ot],Tt[ot]=lt(E,Tt[ot]);let Ht=Tt[0],Ot=r.convert(E.format,E.colorSpace),St=r.convert(E.type),Kt=_(E.internalFormat,Ot,St,E.colorSpace),k=E.isVideoTexture!==!0,dt=Q.__version===void 0||Z===!0,_t=rt.dataReady,Pt=M(E,Ht);ct(i.TEXTURE_CUBE_MAP,E);let ht;if(Bt){k&&dt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,Kt,Ht.width,Ht.height);for(let ot=0;ot<6;ot++){ht=Tt[ot].mipmaps;for(let Ut=0;Ut<ht.length;Ut++){let $t=ht[Ut];E.format!==Cn?Ot!==null?k?_t&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ut,0,0,$t.width,$t.height,Ot,$t.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ut,Kt,$t.width,$t.height,0,$t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ut,0,0,$t.width,$t.height,Ot,St,$t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ut,Kt,$t.width,$t.height,0,Ot,St,$t.data)}}}else{if(ht=E.mipmaps,k&&dt){ht.length>0&&Pt++;let ot=mt(Tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,Kt,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(ft){k?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Tt[ot].width,Tt[ot].height,Ot,St,Tt[ot].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Kt,Tt[ot].width,Tt[ot].height,0,Ot,St,Tt[ot].data);for(let Ut=0;Ut<ht.length;Ut++){let be=ht[Ut].image[ot].image;k?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ut+1,0,0,be.width,be.height,Ot,St,be.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ut+1,Kt,be.width,be.height,0,Ot,St,be.data)}}else{k?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Ot,St,Tt[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Kt,Ot,St,Tt[ot]);for(let Ut=0;Ut<ht.length;Ut++){let $t=ht[Ut];k?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ut+1,0,0,Ot,St,$t.image[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ut+1,Kt,Ot,St,$t.image[ot])}}}m(E)&&d(i.TEXTURE_CUBE_MAP),Q.__version=rt.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function vt(R,E,V,Z,rt,Q){let Nt=r.convert(V.format,V.colorSpace),gt=r.convert(V.type),Dt=_(V.internalFormat,Nt,gt,V.colorSpace),Bt=n.get(E),ft=n.get(V);if(ft.__renderTarget=E,!Bt.__hasExternalTextures){let Tt=Math.max(1,E.width>>Q),Ht=Math.max(1,E.height>>Q);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,Q,Dt,Tt,Ht,E.depth,0,Nt,gt,null):e.texImage2D(rt,Q,Dt,Tt,Ht,0,Nt,gt,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),q(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,rt,ft.__webglTexture,0,pt(E)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,rt,ft.__webglTexture,Q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function It(R,E,V){if(i.bindRenderbuffer(i.RENDERBUFFER,R),E.depthBuffer){let Z=E.depthTexture,rt=Z&&Z.isDepthTexture?Z.type:null,Q=v(E.stencilBuffer,rt),Nt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=pt(E);q(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt,Q,E.width,E.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt,Q,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Q,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Nt,i.RENDERBUFFER,R)}else{let Z=E.textures;for(let rt=0;rt<Z.length;rt++){let Q=Z[rt],Nt=r.convert(Q.format,Q.colorSpace),gt=r.convert(Q.type),Dt=_(Q.internalFormat,Nt,gt,Q.colorSpace),Bt=pt(E);V&&q(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt,Dt,E.width,E.height):q(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Bt,Dt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Dt,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function bt(R,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=n.get(E.depthTexture);Z.__renderTarget=E,(!Z.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),D(E.depthTexture,0);let rt=Z.__webglTexture,Q=pt(E);if(E.depthTexture.format===Bs)q(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0);else if(E.depthTexture.format===js)q(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function Qt(R){let E=n.get(R),V=R.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==R.depthTexture){let Z=R.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),Z){let rt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,Z.removeEventListener("dispose",rt)};Z.addEventListener("dispose",rt),E.__depthDisposeCallback=rt}E.__boundDepthTexture=Z}if(R.depthTexture&&!E.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let Z=R.texture.mipmaps;Z&&Z.length>0?bt(E.__webglFramebuffer[0],R):bt(E.__webglFramebuffer,R)}else if(V){E.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[Z]),E.__webglDepthbuffer[Z]===void 0)E.__webglDepthbuffer[Z]=i.createRenderbuffer(),It(E.__webglDepthbuffer[Z],R,!1);else{let rt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=E.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,Q)}}else{let Z=R.texture.mipmaps;if(Z&&Z.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),It(E.__webglDepthbuffer,R,!1);else{let rt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,Q)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function qt(R,E,V){let Z=n.get(R);E!==void 0&&vt(Z.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Qt(R)}function F(R){let E=R.texture,V=n.get(R),Z=n.get(E);R.addEventListener("dispose",T);let rt=R.textures,Q=R.isWebGLCubeRenderTarget===!0,Nt=rt.length>1;if(Nt||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=E.version,o.memory.textures++),Q){V.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer[gt]=[];for(let Dt=0;Dt<E.mipmaps.length;Dt++)V.__webglFramebuffer[gt][Dt]=i.createFramebuffer()}else V.__webglFramebuffer[gt]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer=[];for(let gt=0;gt<E.mipmaps.length;gt++)V.__webglFramebuffer[gt]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Nt)for(let gt=0,Dt=rt.length;gt<Dt;gt++){let Bt=n.get(rt[gt]);Bt.__webglTexture===void 0&&(Bt.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&q(R)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let gt=0;gt<rt.length;gt++){let Dt=rt[gt];V.__webglColorRenderbuffer[gt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[gt]);let Bt=r.convert(Dt.format,Dt.colorSpace),ft=r.convert(Dt.type),Tt=_(Dt.internalFormat,Bt,ft,Dt.colorSpace,R.isXRRenderTarget===!0),Ht=pt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ht,Tt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,V.__webglColorRenderbuffer[gt])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),It(V.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),ct(i.TEXTURE_CUBE_MAP,E);for(let gt=0;gt<6;gt++)if(E.mipmaps&&E.mipmaps.length>0)for(let Dt=0;Dt<E.mipmaps.length;Dt++)vt(V.__webglFramebuffer[gt][Dt],R,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Dt);else vt(V.__webglFramebuffer[gt],R,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);m(E)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Nt){for(let gt=0,Dt=rt.length;gt<Dt;gt++){let Bt=rt[gt],ft=n.get(Bt),Tt=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Tt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Tt,ft.__webglTexture),ct(Tt,Bt),vt(V.__webglFramebuffer,R,Bt,i.COLOR_ATTACHMENT0+gt,Tt,0),m(Bt)&&d(Tt)}e.unbindTexture()}else{let gt=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(gt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(gt,Z.__webglTexture),ct(gt,E),E.mipmaps&&E.mipmaps.length>0)for(let Dt=0;Dt<E.mipmaps.length;Dt++)vt(V.__webglFramebuffer[Dt],R,E,i.COLOR_ATTACHMENT0,gt,Dt);else vt(V.__webglFramebuffer,R,E,i.COLOR_ATTACHMENT0,gt,0);m(E)&&d(gt),e.unbindTexture()}R.depthBuffer&&Qt(R)}function B(R){let E=R.textures;for(let V=0,Z=E.length;V<Z;V++){let rt=E[V];if(m(rt)){let Q=y(R),Nt=n.get(rt).__webglTexture;e.bindTexture(Q,Nt),d(Q),e.unbindTexture()}}}let j=[],et=[];function J(R){if(R.samples>0){if(q(R)===!1){let E=R.textures,V=R.width,Z=R.height,rt=i.COLOR_BUFFER_BIT,Q=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=n.get(R),gt=E.length>1;if(gt)for(let Bt=0;Bt<E.length;Bt++)e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer);let Dt=R.texture.mipmaps;Dt&&Dt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Bt=0;Bt<E.length;Bt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),gt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[Bt]);let ft=n.get(E[Bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ft,0)}i.blitFramebuffer(0,0,V,Z,0,0,V,Z,rt,i.NEAREST),l===!0&&(j.length=0,et.length=0,j.push(i.COLOR_ATTACHMENT0+Bt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(j.push(Q),et.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,et)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,j))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),gt)for(let Bt=0;Bt<E.length;Bt++){e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[Bt]);let ft=n.get(E[Bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Bt,i.TEXTURE_2D,ft,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let E=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function pt(R){return Math.min(s.maxSamples,R.samples)}function q(R){let E=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function nt(R){let E=o.render.frame;h.get(R)!==E&&(h.set(R,E),R.update())}function lt(R,E){let V=R.colorSpace,Z=R.format,rt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||V!==Ji&&V!==xi&&(oe.getTransfer(V)===pe?(Z!==Cn||rt!==On)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),E}function mt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=A,this.setTexture2D=D,this.setTexture2DArray=N,this.setTexture3D=X,this.setTextureCube=U,this.rebindTextures=qt,this.setupRenderTarget=F,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=J,this.setupDepthRenderbuffer=Qt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=q}function Rx(i,t){function e(n,s=xi){let r,o=oe.getTransfer(s);if(n===On)return i.UNSIGNED_BYTE;if(n===La)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ua)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Dl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ll)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Il)return i.BYTE;if(n===Pl)return i.SHORT;if(n===$s)return i.UNSIGNED_SHORT;if(n===Da)return i.INT;if(n===Oi)return i.UNSIGNED_INT;if(n===zn)return i.FLOAT;if(n===Js)return i.HALF_FLOAT;if(n===Ul)return i.ALPHA;if(n===Nl)return i.RGB;if(n===Cn)return i.RGBA;if(n===Bs)return i.DEPTH_COMPONENT;if(n===js)return i.DEPTH_STENCIL;if(n===Na)return i.RED;if(n===Fa)return i.RED_INTEGER;if(n===Fl)return i.RG;if(n===Ba)return i.RG_INTEGER;if(n===Oa)return i.RGBA_INTEGER;if(n===io||n===so||n===ro||n===oo)if(o===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===io)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===io)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ro)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===oo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===za||n===ka||n===Va||n===Ga)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===za)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ka)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Va)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ga)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ha||n===Wa||n===Xa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ha||n===Wa)return o===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Xa)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===qa||n===Ya||n===Za||n===$a||n===Ja||n===Ka||n===ja||n===Qa||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===qa)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ya)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Za)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$a)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ja)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ka)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ja)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Qa)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===tc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ec)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ic)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rc)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===oc||n===ac||n===cc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===oc)return o===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ac)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===lc||n===hc||n===uc||n===fc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===lc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===hc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===uc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ks?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Ix=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Px=`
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

}`,rh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new kr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ye({vertexShader:Ix,fragmentShader:Px,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new He(new De(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},oh=class extends pi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,p=null,f=null,g=null,x=typeof XRWebGLBinding<"u",m=new rh,d={},y=e.getContextAttributes(),_=null,v=null,M=[],S=[],T=new Et,C=null,b=new Ge;b.viewport=new Se;let w=new Ge;w.viewport=new Se;let P=[b,w],A=new Ma,L=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let st=M[H];return st===void 0&&(st=new Gs,M[H]=st),st.getTargetRaySpace()},this.getControllerGrip=function(H){let st=M[H];return st===void 0&&(st=new Gs,M[H]=st),st.getGripSpace()},this.getHand=function(H){let st=M[H];return st===void 0&&(st=new Gs,M[H]=st),st.getHandSpace()};function D(H){let st=S.indexOf(H.inputSource);if(st===-1)return;let vt=M[st];vt!==void 0&&(vt.update(H.inputSource,H.frame,c||o),vt.dispatchEvent({type:H.type,data:H.inputSource}))}function N(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",X);for(let H=0;H<M.length;H++){let st=S[H];st!==null&&(S[H]=null,M[H].disconnect(st))}L=null,O=null,m.reset();for(let H in d)delete d[H];t.setRenderTarget(_),f=null,p=null,u=null,s=null,v=null,Yt.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",N),s.addEventListener("inputsourceschange",X),y.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(T),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,It=null,bt=null;y.depth&&(bt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=y.stencil?js:Bs,It=y.stencil?Ks:Oi);let Qt={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:r};u=this.getBinding(),p=u.createProjectionLayer(Qt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),v=new bn(p.textureWidth,p.textureHeight,{format:Cn,type:On,depthTexture:new zr(p.textureWidth,p.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let vt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,vt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new bn(f.framebufferWidth,f.framebufferHeight,{format:Cn,type:On,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Yt.setContext(s),Yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function X(H){for(let st=0;st<H.removed.length;st++){let vt=H.removed[st],It=S.indexOf(vt);It>=0&&(S[It]=null,M[It].disconnect(vt))}for(let st=0;st<H.added.length;st++){let vt=H.added[st],It=S.indexOf(vt);if(It===-1){for(let Qt=0;Qt<M.length;Qt++)if(Qt>=S.length){S.push(vt),It=Qt;break}else if(S[Qt]===null){S[Qt]=vt,It=Qt;break}if(It===-1)break}let bt=M[It];bt&&bt.connect(vt)}}let U=new z,K=new z;function at(H,st,vt){U.setFromMatrixPosition(st.matrixWorld),K.setFromMatrixPosition(vt.matrixWorld);let It=U.distanceTo(K),bt=st.projectionMatrix.elements,Qt=vt.projectionMatrix.elements,qt=bt[14]/(bt[10]-1),F=bt[14]/(bt[10]+1),B=(bt[9]+1)/bt[5],j=(bt[9]-1)/bt[5],et=(bt[8]-1)/bt[0],J=(Qt[8]+1)/Qt[0],pt=qt*et,q=qt*J,nt=It/(-et+J),lt=nt*-et;if(st.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(lt),H.translateZ(nt),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),bt[10]===-1)H.projectionMatrix.copy(st.projectionMatrix),H.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{let mt=qt+nt,R=F+nt,E=pt-lt,V=q+(It-lt),Z=B*F/R*mt,rt=j*F/R*mt;H.projectionMatrix.makePerspective(E,V,Z,rt,mt,R),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function it(H,st){st===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(st.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let st=H.near,vt=H.far;m.texture!==null&&(m.depthNear>0&&(st=m.depthNear),m.depthFar>0&&(vt=m.depthFar)),A.near=w.near=b.near=st,A.far=w.far=b.far=vt,(L!==A.near||O!==A.far)&&(s.updateRenderState({depthNear:A.near,depthFar:A.far}),L=A.near,O=A.far),A.layers.mask=H.layers.mask|6,b.layers.mask=A.layers.mask&3,w.layers.mask=A.layers.mask&5;let It=H.parent,bt=A.cameras;it(A,It);for(let Qt=0;Qt<bt.length;Qt++)it(bt[Qt],It);bt.length===2?at(A,b,w):A.projectionMatrix.copy(b.projectionMatrix),ct(H,A,It)};function ct(H,st,vt){vt===null?H.matrix.copy(st.matrixWorld):(H.matrix.copy(vt.matrixWorld),H.matrix.invert(),H.matrix.multiply(st.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(st.projectionMatrix),H.projectionMatrixInverse.copy(st.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Os*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(p===null&&f===null))return l},this.setFoveation=function(H){l=H,p!==null&&(p.fixedFoveation=H),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=H)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(A)},this.getCameraTexture=function(H){return d[H]};let Mt=null;function Rt(H,st){if(h=st.getViewerPose(c||o),g=st,h!==null){let vt=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let It=!1;vt.length!==A.cameras.length&&(A.cameras.length=0,It=!0);for(let F=0;F<vt.length;F++){let B=vt[F],j=null;if(f!==null)j=f.getViewport(B);else{let J=u.getViewSubImage(p,B);j=J.viewport,F===0&&(t.setRenderTargetTextures(v,J.colorTexture,J.depthStencilTexture),t.setRenderTarget(v))}let et=P[F];et===void 0&&(et=new Ge,et.layers.enable(F),et.viewport=new Se,P[F]=et),et.matrix.fromArray(B.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(B.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(j.x,j.y,j.width,j.height),F===0&&(A.matrix.copy(et.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),It===!0&&A.cameras.push(et)}let bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let F=u.getDepthInformation(vt[0]);F&&F.isValid&&F.texture&&m.init(F,s.renderState)}if(bt&&bt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let F=0;F<vt.length;F++){let B=vt[F].camera;if(B){let j=d[B];j||(j=new kr,d[B]=j);let et=u.getCameraImage(B);j.sourceTexture=et}}}}for(let vt=0;vt<M.length;vt++){let It=S[vt],bt=M[vt];It!==null&&bt!==void 0&&bt.update(It,st,c||o)}Mt&&Mt(H,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),g=null}let Yt=new Ff;Yt.setAnimationLoop(Rt),this.setAnimationLoop=function(H){Mt=H},this.dispose=function(){}}},rs=new Sn,Dx=new re;function Lx(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Gl(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,y,_,v){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),p(m,d),d.isMeshPhysicalMaterial&&f(m,d,v)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),x(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,y,_):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===$e&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===$e&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let y=t.get(d),_=y.envMap,v=y.envMapRotation;_&&(m.envMap.value=_,rs.copy(v),rs.x*=-1,rs.y*=-1,rs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(rs.y*=-1,rs.z*=-1),m.envMapRotation.value.setFromMatrix4(Dx.makeRotationFromEuler(rs)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,y,_){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*y,m.scale.value=_*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function p(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function f(m,d,y){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===$e&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){let y=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ux(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,_){let v=_.program;n.uniformBlockBinding(y,v)}function c(y,_){let v=s[y.id];v===void 0&&(g(y),v=h(y),s[y.id]=v,y.addEventListener("dispose",m));let M=_.program;n.updateUBOMapping(y,M);let S=t.render.frame;r[y.id]!==S&&(p(y),r[y.id]=S)}function h(y){let _=u();y.__bindingPointIndex=_;let v=i.createBuffer(),M=y.__size,S=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,M,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,v),v}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(y){let _=s[y.id],v=y.uniforms,M=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let S=0,T=v.length;S<T;S++){let C=Array.isArray(v[S])?v[S]:[v[S]];for(let b=0,w=C.length;b<w;b++){let P=C[b];if(f(P,S,b,M)===!0){let A=P.__offset,L=Array.isArray(P.value)?P.value:[P.value],O=0;for(let D=0;D<L.length;D++){let N=L[D],X=x(N);typeof N=="number"||typeof N=="boolean"?(P.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,A+O,P.__data)):N.isMatrix3?(P.__data[0]=N.elements[0],P.__data[1]=N.elements[1],P.__data[2]=N.elements[2],P.__data[3]=0,P.__data[4]=N.elements[3],P.__data[5]=N.elements[4],P.__data[6]=N.elements[5],P.__data[7]=0,P.__data[8]=N.elements[6],P.__data[9]=N.elements[7],P.__data[10]=N.elements[8],P.__data[11]=0):(N.toArray(P.__data,O),O+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,A,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,_,v,M){let S=y.value,T=_+"_"+v;if(M[T]===void 0)return typeof S=="number"||typeof S=="boolean"?M[T]=S:M[T]=S.clone(),!0;{let C=M[T];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return M[T]=S,!0}else if(C.equals(S)===!1)return C.copy(S),!0}return!1}function g(y){let _=y.uniforms,v=0,M=16;for(let T=0,C=_.length;T<C;T++){let b=Array.isArray(_[T])?_[T]:[_[T]];for(let w=0,P=b.length;w<P;w++){let A=b[w],L=Array.isArray(A.value)?A.value:[A.value];for(let O=0,D=L.length;O<D;O++){let N=L[O],X=x(N),U=v%M,K=U%X.boundary,at=U+K;v+=K,at!==0&&M-at<X.storage&&(v+=M-at),A.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),A.__offset=v,v+=X.storage}}}let S=v%M;return S>0&&(v+=M-S),y.__size=v,y.__cache={},this}function x(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function m(y){let _=y.target;_.removeEventListener("dispose",m);let v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function d(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:d}}var _c=class{constructor(t={}){let{canvas:e=af(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,d=null,y=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,M=!1;this._outputColorSpace=Ie;let S=0,T=0,C=null,b=-1,w=null,P=new Se,A=new Se,L=null,O=new Ft(0),D=0,N=e.width,X=e.height,U=1,K=null,at=null,it=new Se(0,0,N,X),ct=new Se(0,0,N,X),Mt=!1,Rt=new Xs,Yt=!1,H=!1,st=new re,vt=new z,It=new Se,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Qt=!1;function qt(){return C===null?U:1}let F=n;function B(I,G){return e.getContext(I,G)}try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",_t,!1),e.addEventListener("webglcontextrestored",Pt,!1),e.addEventListener("webglcontextcreationerror",ht,!1),F===null){let G="webgl2";if(F=B(G,I),F===null)throw B(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let j,et,J,pt,q,nt,lt,mt,R,E,V,Z,rt,Q,Nt,gt,Dt,Bt,ft,Tt,Ht,Ot,St,Kt;function k(){j=new jg(F),j.init(),Ot=new Rx(F,j),et=new Xg(F,j,t,Ot),J=new Ax(F,j),et.reversedDepthBuffer&&p&&J.buffers.depth.setReversed(!0),pt=new e1(F),q=new px,nt=new Cx(F,j,J,q,et,Ot,pt),lt=new Yg(v),mt=new Kg(v),R=new a0(F),St=new Hg(F,R),E=new Qg(F,R,pt,St),V=new i1(F,E,R,pt),ft=new n1(F,et,nt),gt=new qg(q),Z=new dx(v,lt,mt,j,et,St,gt),rt=new Lx(v,q),Q=new gx,Nt=new bx(j),Bt=new Gg(v,lt,mt,J,V,f,l),Dt=new Tx(v,V,et),Kt=new Ux(F,pt,et,J),Tt=new Wg(F,j,pt),Ht=new t1(F,j,pt),pt.programs=Z.programs,v.capabilities=et,v.extensions=j,v.properties=q,v.renderLists=Q,v.shadowMap=Dt,v.state=J,v.info=pt}k();let dt=new oh(v,F);this.xr=dt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let I=j.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=j.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(I){I!==void 0&&(U=I,this.setSize(N,X,!1))},this.getSize=function(I){return I.set(N,X)},this.setSize=function(I,G,Y=!0){if(dt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=I,X=G,e.width=Math.floor(I*U),e.height=Math.floor(G*U),Y===!0&&(e.style.width=I+"px",e.style.height=G+"px"),this.setViewport(0,0,I,G)},this.getDrawingBufferSize=function(I){return I.set(N*U,X*U).floor()},this.setDrawingBufferSize=function(I,G,Y){N=I,X=G,U=Y,e.width=Math.floor(I*Y),e.height=Math.floor(G*Y),this.setViewport(0,0,I,G)},this.getCurrentViewport=function(I){return I.copy(P)},this.getViewport=function(I){return I.copy(it)},this.setViewport=function(I,G,Y,$){I.isVector4?it.set(I.x,I.y,I.z,I.w):it.set(I,G,Y,$),J.viewport(P.copy(it).multiplyScalar(U).round())},this.getScissor=function(I){return I.copy(ct)},this.setScissor=function(I,G,Y,$){I.isVector4?ct.set(I.x,I.y,I.z,I.w):ct.set(I,G,Y,$),J.scissor(A.copy(ct).multiplyScalar(U).round())},this.getScissorTest=function(){return Mt},this.setScissorTest=function(I){J.setScissorTest(Mt=I)},this.setOpaqueSort=function(I){K=I},this.setTransparentSort=function(I){at=I},this.getClearColor=function(I){return I.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor(...arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha(...arguments)},this.clear=function(I=!0,G=!0,Y=!0){let $=0;if(I){let W=!1;if(C!==null){let ut=C.texture.format;W=ut===Oa||ut===Ba||ut===Fa}if(W){let ut=C.texture.type,wt=ut===On||ut===Oi||ut===$s||ut===Ks||ut===La||ut===Ua,Lt=Bt.getClearColor(),At=Bt.getClearAlpha(),Gt=Lt.r,Wt=Lt.g,kt=Lt.b;wt?(g[0]=Gt,g[1]=Wt,g[2]=kt,g[3]=At,F.clearBufferuiv(F.COLOR,0,g)):(x[0]=Gt,x[1]=Wt,x[2]=kt,x[3]=At,F.clearBufferiv(F.COLOR,0,x))}else $|=F.COLOR_BUFFER_BIT}G&&($|=F.DEPTH_BUFFER_BIT),Y&&($|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",_t,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),Bt.dispose(),Q.dispose(),Nt.dispose(),q.dispose(),lt.dispose(),mt.dispose(),V.dispose(),St.dispose(),Kt.dispose(),Z.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",Vn),dt.removeEventListener("sessionend",Ch),Vi.stop()};function _t(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Pt(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let I=pt.autoReset,G=Dt.enabled,Y=Dt.autoUpdate,$=Dt.needsUpdate,W=Dt.type;k(),pt.autoReset=I,Dt.enabled=G,Dt.autoUpdate=Y,Dt.needsUpdate=$,Dt.type=W}function ht(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function ot(I){let G=I.target;G.removeEventListener("dispose",ot),Ut(G)}function Ut(I){$t(I),q.remove(I)}function $t(I){let G=q.get(I).programs;G!==void 0&&(G.forEach(function(Y){Z.releaseProgram(Y)}),I.isShaderMaterial&&Z.releaseShaderCache(I))}this.renderBufferDirect=function(I,G,Y,$,W,ut){G===null&&(G=bt);let wt=W.isMesh&&W.matrixWorld.determinant()<0,Lt=Wd(I,G,Y,$,W);J.setMaterial($,wt);let At=Y.index,Gt=1;if($.wireframe===!0){if(At=E.getWireframeAttribute(Y),At===void 0)return;Gt=2}let Wt=Y.drawRange,kt=Y.attributes.position,ie=Wt.start*Gt,ge=(Wt.start+Wt.count)*Gt;ut!==null&&(ie=Math.max(ie,ut.start*Gt),ge=Math.min(ge,(ut.start+ut.count)*Gt)),At!==null?(ie=Math.max(ie,0),ge=Math.min(ge,At.count)):kt!=null&&(ie=Math.max(ie,0),ge=Math.min(ge,kt.count));let Le=ge-ie;if(Le<0||Le===1/0)return;St.setup(W,$,Lt,Y,At);let we,xe=Tt;if(At!==null&&(we=R.get(At),xe=Ht,xe.setIndex(we)),W.isMesh)$.wireframe===!0?(J.setLineWidth($.wireframeLinewidth*qt()),xe.setMode(F.LINES)):xe.setMode(F.TRIANGLES);else if(W.isLine){let Vt=$.linewidth;Vt===void 0&&(Vt=1),J.setLineWidth(Vt*qt()),W.isLineSegments?xe.setMode(F.LINES):W.isLineLoop?xe.setMode(F.LINE_LOOP):xe.setMode(F.LINE_STRIP)}else W.isPoints?xe.setMode(F.POINTS):W.isSprite&&xe.setMode(F.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)ks("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xe.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(j.get("WEBGL_multi_draw"))xe.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Vt=W._multiDrawStarts,Ce=W._multiDrawCounts,ae=W._multiDrawCount,fn=At?R.get(At).bytesPerElement:1,ms=q.get($).currentProgram.getUniforms();for(let dn=0;dn<ae;dn++)ms.setValue(F,"_gl_DrawID",dn),xe.render(Vt[dn]/fn,Ce[dn])}else if(W.isInstancedMesh)xe.renderInstances(ie,Le,W.count);else if(Y.isInstancedBufferGeometry){let Vt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ce=Math.min(Y.instanceCount,Vt);xe.renderInstances(ie,Le,Ce)}else xe.render(ie,Le)};function be(I,G,Y){I.transparent===!0&&I.side===he&&I.forceSinglePass===!1?(I.side=$e,I.needsUpdate=!0,_o(I,G,Y),I.side=di,I.needsUpdate=!0,_o(I,G,Y),I.side=he):_o(I,G,Y)}this.compile=function(I,G,Y=null){Y===null&&(Y=I),d=Nt.get(Y),d.init(G),_.push(d),Y.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(d.pushLight(W),W.castShadow&&d.pushShadow(W))}),I!==Y&&I.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(d.pushLight(W),W.castShadow&&d.pushShadow(W))}),d.setupLights();let $=new Set;return I.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ut=W.material;if(ut)if(Array.isArray(ut))for(let wt=0;wt<ut.length;wt++){let Lt=ut[wt];be(Lt,Y,W),$.add(Lt)}else be(ut,Y,W),$.add(ut)}),d=_.pop(),$},this.compileAsync=function(I,G,Y=null){let $=this.compile(I,G,Y);return new Promise(W=>{function ut(){if($.forEach(function(wt){q.get(wt).currentProgram.isReady()&&$.delete(wt)}),$.size===0){W(I);return}setTimeout(ut,10)}j.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let ce=null;function ii(I){ce&&ce(I)}function Vn(){Vi.stop()}function Ch(){Vi.start()}let Vi=new Ff;Vi.setAnimationLoop(ii),typeof self<"u"&&Vi.setContext(self),this.setAnimationLoop=function(I){ce=I,dt.setAnimationLoop(I),I===null?Vi.stop():Vi.start()},dt.addEventListener("sessionstart",Vn),dt.addEventListener("sessionend",Ch),this.render=function(I,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(G),G=dt.getCamera()),I.isScene===!0&&I.onBeforeRender(v,I,G,C),d=Nt.get(I,_.length),d.init(G),_.push(d),st.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),Rt.setFromProjectionMatrix(st,Fn,G.reversedDepth),H=this.localClippingEnabled,Yt=gt.init(this.clippingPlanes,H),m=Q.get(I,y.length),m.init(),y.push(m),dt.enabled===!0&&dt.isPresenting===!0){let ut=v.xr.getDepthSensingMesh();ut!==null&&Bc(ut,G,-1/0,v.sortObjects)}Bc(I,G,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(K,at),Qt=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,Qt&&Bt.addToRenderList(m,I),this.info.render.frame++,Yt===!0&&gt.beginShadows();let Y=d.state.shadowsArray;Dt.render(Y,I,G),Yt===!0&&gt.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=m.opaque,W=m.transmissive;if(d.setupLights(),G.isArrayCamera){let ut=G.cameras;if(W.length>0)for(let wt=0,Lt=ut.length;wt<Lt;wt++){let At=ut[wt];Ih($,W,I,At)}Qt&&Bt.render(I);for(let wt=0,Lt=ut.length;wt<Lt;wt++){let At=ut[wt];Rh(m,I,At,At.viewport)}}else W.length>0&&Ih($,W,I,G),Qt&&Bt.render(I),Rh(m,I,G);C!==null&&T===0&&(nt.updateMultisampleRenderTarget(C),nt.updateRenderTargetMipmap(C)),I.isScene===!0&&I.onAfterRender(v,I,G),St.resetDefaultState(),b=-1,w=null,_.pop(),_.length>0?(d=_[_.length-1],Yt===!0&&gt.setGlobalState(v.clippingPlanes,d.state.camera)):d=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Bc(I,G,Y,$){if(I.visible===!1)return;if(I.layers.test(G.layers)){if(I.isGroup)Y=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(G);else if(I.isLight)d.pushLight(I),I.castShadow&&d.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||Rt.intersectsSprite(I)){$&&It.setFromMatrixPosition(I.matrixWorld).applyMatrix4(st);let wt=V.update(I),Lt=I.material;Lt.visible&&m.push(I,wt,Lt,Y,It.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||Rt.intersectsObject(I))){let wt=V.update(I),Lt=I.material;if($&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),It.copy(I.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),It.copy(wt.boundingSphere.center)),It.applyMatrix4(I.matrixWorld).applyMatrix4(st)),Array.isArray(Lt)){let At=wt.groups;for(let Gt=0,Wt=At.length;Gt<Wt;Gt++){let kt=At[Gt],ie=Lt[kt.materialIndex];ie&&ie.visible&&m.push(I,wt,ie,Y,It.z,kt)}}else Lt.visible&&m.push(I,wt,Lt,Y,It.z,null)}}let ut=I.children;for(let wt=0,Lt=ut.length;wt<Lt;wt++)Bc(ut[wt],G,Y,$)}function Rh(I,G,Y,$){let W=I.opaque,ut=I.transmissive,wt=I.transparent;d.setupLightsView(Y),Yt===!0&&gt.setGlobalState(v.clippingPlanes,Y),$&&J.viewport(P.copy($)),W.length>0&&xo(W,G,Y),ut.length>0&&xo(ut,G,Y),wt.length>0&&xo(wt,G,Y),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function Ih(I,G,Y,$){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[$.id]===void 0&&(d.state.transmissionRenderTarget[$.id]=new bn(1,1,{generateMipmaps:!0,type:j.has("EXT_color_buffer_half_float")||j.has("EXT_color_buffer_float")?Js:On,minFilter:Bi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oe.workingColorSpace}));let ut=d.state.transmissionRenderTarget[$.id],wt=$.viewport||P;ut.setSize(wt.z*v.transmissionResolutionScale,wt.w*v.transmissionResolutionScale);let Lt=v.getRenderTarget(),At=v.getActiveCubeFace(),Gt=v.getActiveMipmapLevel();v.setRenderTarget(ut),v.getClearColor(O),D=v.getClearAlpha(),D<1&&v.setClearColor(16777215,.5),v.clear(),Qt&&Bt.render(Y);let Wt=v.toneMapping;v.toneMapping=gi;let kt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),d.setupLightsView($),Yt===!0&&gt.setGlobalState(v.clippingPlanes,$),xo(I,Y,$),nt.updateMultisampleRenderTarget(ut),nt.updateRenderTargetMipmap(ut),j.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let ge=0,Le=G.length;ge<Le;ge++){let we=G[ge],xe=we.object,Vt=we.geometry,Ce=we.material,ae=we.group;if(Ce.side===he&&xe.layers.test($.layers)){let fn=Ce.side;Ce.side=$e,Ce.needsUpdate=!0,Ph(xe,Y,$,Vt,Ce,ae),Ce.side=fn,Ce.needsUpdate=!0,ie=!0}}ie===!0&&(nt.updateMultisampleRenderTarget(ut),nt.updateRenderTargetMipmap(ut))}v.setRenderTarget(Lt,At,Gt),v.setClearColor(O,D),kt!==void 0&&($.viewport=kt),v.toneMapping=Wt}function xo(I,G,Y){let $=G.isScene===!0?G.overrideMaterial:null;for(let W=0,ut=I.length;W<ut;W++){let wt=I[W],Lt=wt.object,At=wt.geometry,Gt=wt.group,Wt=wt.material;Wt.allowOverride===!0&&$!==null&&(Wt=$),Lt.layers.test(Y.layers)&&Ph(Lt,G,Y,At,Wt,Gt)}}function Ph(I,G,Y,$,W,ut){I.onBeforeRender(v,G,Y,$,W,ut),I.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),W.onBeforeRender(v,G,Y,$,I,ut),W.transparent===!0&&W.side===he&&W.forceSinglePass===!1?(W.side=$e,W.needsUpdate=!0,v.renderBufferDirect(Y,G,$,W,I,ut),W.side=di,W.needsUpdate=!0,v.renderBufferDirect(Y,G,$,W,I,ut),W.side=he):v.renderBufferDirect(Y,G,$,W,I,ut),I.onAfterRender(v,G,Y,$,W,ut)}function _o(I,G,Y){G.isScene!==!0&&(G=bt);let $=q.get(I),W=d.state.lights,ut=d.state.shadowsArray,wt=W.state.version,Lt=Z.getParameters(I,W.state,ut,G,Y),At=Z.getProgramCacheKey(Lt),Gt=$.programs;$.environment=I.isMeshStandardMaterial?G.environment:null,$.fog=G.fog,$.envMap=(I.isMeshStandardMaterial?mt:lt).get(I.envMap||$.environment),$.envMapRotation=$.environment!==null&&I.envMap===null?G.environmentRotation:I.envMapRotation,Gt===void 0&&(I.addEventListener("dispose",ot),Gt=new Map,$.programs=Gt);let Wt=Gt.get(At);if(Wt!==void 0){if($.currentProgram===Wt&&$.lightsStateVersion===wt)return Lh(I,Lt),Wt}else Lt.uniforms=Z.getUniforms(I),I.onBeforeCompile(Lt,v),Wt=Z.acquireProgram(Lt,At),Gt.set(At,Wt),$.uniforms=Lt.uniforms;let kt=$.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(kt.clippingPlanes=gt.uniform),Lh(I,Lt),$.needsLights=qd(I),$.lightsStateVersion=wt,$.needsLights&&(kt.ambientLightColor.value=W.state.ambient,kt.lightProbe.value=W.state.probe,kt.directionalLights.value=W.state.directional,kt.directionalLightShadows.value=W.state.directionalShadow,kt.spotLights.value=W.state.spot,kt.spotLightShadows.value=W.state.spotShadow,kt.rectAreaLights.value=W.state.rectArea,kt.ltc_1.value=W.state.rectAreaLTC1,kt.ltc_2.value=W.state.rectAreaLTC2,kt.pointLights.value=W.state.point,kt.pointLightShadows.value=W.state.pointShadow,kt.hemisphereLights.value=W.state.hemi,kt.directionalShadowMap.value=W.state.directionalShadowMap,kt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,kt.spotShadowMap.value=W.state.spotShadowMap,kt.spotLightMatrix.value=W.state.spotLightMatrix,kt.spotLightMap.value=W.state.spotLightMap,kt.pointShadowMap.value=W.state.pointShadowMap,kt.pointShadowMatrix.value=W.state.pointShadowMatrix),$.currentProgram=Wt,$.uniformsList=null,Wt}function Dh(I){if(I.uniformsList===null){let G=I.currentProgram.getUniforms();I.uniformsList=er.seqWithValue(G.seq,I.uniforms)}return I.uniformsList}function Lh(I,G){let Y=q.get(I);Y.outputColorSpace=G.outputColorSpace,Y.batching=G.batching,Y.batchingColor=G.batchingColor,Y.instancing=G.instancing,Y.instancingColor=G.instancingColor,Y.instancingMorph=G.instancingMorph,Y.skinning=G.skinning,Y.morphTargets=G.morphTargets,Y.morphNormals=G.morphNormals,Y.morphColors=G.morphColors,Y.morphTargetsCount=G.morphTargetsCount,Y.numClippingPlanes=G.numClippingPlanes,Y.numIntersection=G.numClipIntersection,Y.vertexAlphas=G.vertexAlphas,Y.vertexTangents=G.vertexTangents,Y.toneMapping=G.toneMapping}function Wd(I,G,Y,$,W){G.isScene!==!0&&(G=bt),nt.resetTextureUnits();let ut=G.fog,wt=$.isMeshStandardMaterial?G.environment:null,Lt=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Ji,At=($.isMeshStandardMaterial?mt:lt).get($.envMap||wt),Gt=$.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Wt=!!Y.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),kt=!!Y.morphAttributes.position,ie=!!Y.morphAttributes.normal,ge=!!Y.morphAttributes.color,Le=gi;$.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Le=v.toneMapping);let we=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,xe=we!==void 0?we.length:0,Vt=q.get($),Ce=d.state.lights;if(Yt===!0&&(H===!0||I!==w)){let nn=I===w&&$.id===b;gt.setState($,I,nn)}let ae=!1;$.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==Ce.state.version||Vt.outputColorSpace!==Lt||W.isBatchedMesh&&Vt.batching===!1||!W.isBatchedMesh&&Vt.batching===!0||W.isBatchedMesh&&Vt.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Vt.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Vt.instancing===!1||!W.isInstancedMesh&&Vt.instancing===!0||W.isSkinnedMesh&&Vt.skinning===!1||!W.isSkinnedMesh&&Vt.skinning===!0||W.isInstancedMesh&&Vt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Vt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Vt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Vt.instancingMorph===!1&&W.morphTexture!==null||Vt.envMap!==At||$.fog===!0&&Vt.fog!==ut||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==gt.numPlanes||Vt.numIntersection!==gt.numIntersection)||Vt.vertexAlphas!==Gt||Vt.vertexTangents!==Wt||Vt.morphTargets!==kt||Vt.morphNormals!==ie||Vt.morphColors!==ge||Vt.toneMapping!==Le||Vt.morphTargetsCount!==xe)&&(ae=!0):(ae=!0,Vt.__version=$.version);let fn=Vt.currentProgram;ae===!0&&(fn=_o($,G,W));let ms=!1,dn=!1,ar=!1,Re=fn.getUniforms(),vn=Vt.uniforms;if(J.useProgram(fn.program)&&(ms=!0,dn=!0,ar=!0),$.id!==b&&(b=$.id,dn=!0),ms||w!==I){J.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Re.setValue(F,"projectionMatrix",I.projectionMatrix),Re.setValue(F,"viewMatrix",I.matrixWorldInverse);let an=Re.map.cameraPosition;an!==void 0&&an.setValue(F,vt.setFromMatrixPosition(I.matrixWorld)),et.logarithmicDepthBuffer&&Re.setValue(F,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Re.setValue(F,"isOrthographic",I.isOrthographicCamera===!0),w!==I&&(w=I,dn=!0,ar=!0)}if(W.isSkinnedMesh){Re.setOptional(F,W,"bindMatrix"),Re.setOptional(F,W,"bindMatrixInverse");let nn=W.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),Re.setValue(F,"boneTexture",nn.boneTexture,nt))}W.isBatchedMesh&&(Re.setOptional(F,W,"batchingTexture"),Re.setValue(F,"batchingTexture",W._matricesTexture,nt),Re.setOptional(F,W,"batchingIdTexture"),Re.setValue(F,"batchingIdTexture",W._indirectTexture,nt),Re.setOptional(F,W,"batchingColorTexture"),W._colorsTexture!==null&&Re.setValue(F,"batchingColorTexture",W._colorsTexture,nt));let yn=Y.morphAttributes;if((yn.position!==void 0||yn.normal!==void 0||yn.color!==void 0)&&ft.update(W,Y,fn),(dn||Vt.receiveShadow!==W.receiveShadow)&&(Vt.receiveShadow=W.receiveShadow,Re.setValue(F,"receiveShadow",W.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(vn.envMap.value=At,vn.flipEnvMap.value=At.isCubeTexture&&At.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&G.environment!==null&&(vn.envMapIntensity.value=G.environmentIntensity),dn&&(Re.setValue(F,"toneMappingExposure",v.toneMappingExposure),Vt.needsLights&&Xd(vn,ar),ut&&$.fog===!0&&rt.refreshFogUniforms(vn,ut),rt.refreshMaterialUniforms(vn,$,U,X,d.state.transmissionRenderTarget[I.id]),er.upload(F,Dh(Vt),vn,nt)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(er.upload(F,Dh(Vt),vn,nt),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Re.setValue(F,"center",W.center),Re.setValue(F,"modelViewMatrix",W.modelViewMatrix),Re.setValue(F,"normalMatrix",W.normalMatrix),Re.setValue(F,"modelMatrix",W.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let nn=$.uniformsGroups;for(let an=0,Oc=nn.length;an<Oc;an++){let Gi=nn[an];Kt.update(Gi,fn),Kt.bind(Gi,fn)}}return fn}function Xd(I,G){I.ambientLightColor.needsUpdate=G,I.lightProbe.needsUpdate=G,I.directionalLights.needsUpdate=G,I.directionalLightShadows.needsUpdate=G,I.pointLights.needsUpdate=G,I.pointLightShadows.needsUpdate=G,I.spotLights.needsUpdate=G,I.spotLightShadows.needsUpdate=G,I.rectAreaLights.needsUpdate=G,I.hemisphereLights.needsUpdate=G}function qd(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(I,G,Y){let $=q.get(I);$.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),q.get(I.texture).__webglTexture=G,q.get(I.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:Y,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,G){let Y=q.get(I);Y.__webglFramebuffer=G,Y.__useDefaultFramebuffer=G===void 0};let Yd=F.createFramebuffer();this.setRenderTarget=function(I,G=0,Y=0){C=I,S=G,T=Y;let $=!0,W=null,ut=!1,wt=!1;if(I){let At=q.get(I);if(At.__useDefaultFramebuffer!==void 0)J.bindFramebuffer(F.FRAMEBUFFER,null),$=!1;else if(At.__webglFramebuffer===void 0)nt.setupRenderTarget(I);else if(At.__hasExternalTextures)nt.rebindTextures(I,q.get(I.texture).__webglTexture,q.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let kt=I.depthTexture;if(At.__boundDepthTexture!==kt){if(kt!==null&&q.has(kt)&&(I.width!==kt.image.width||I.height!==kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");nt.setupDepthRenderbuffer(I)}}let Gt=I.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(wt=!0);let Wt=q.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Wt[G])?W=Wt[G][Y]:W=Wt[G],ut=!0):I.samples>0&&nt.useMultisampledRTT(I)===!1?W=q.get(I).__webglMultisampledFramebuffer:Array.isArray(Wt)?W=Wt[Y]:W=Wt,P.copy(I.viewport),A.copy(I.scissor),L=I.scissorTest}else P.copy(it).multiplyScalar(U).floor(),A.copy(ct).multiplyScalar(U).floor(),L=Mt;if(Y!==0&&(W=Yd),J.bindFramebuffer(F.FRAMEBUFFER,W)&&$&&J.drawBuffers(I,W),J.viewport(P),J.scissor(A),J.setScissorTest(L),ut){let At=q.get(I.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+G,At.__webglTexture,Y)}else if(wt){let At=G;for(let Gt=0;Gt<I.textures.length;Gt++){let Wt=q.get(I.textures[Gt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Gt,Wt.__webglTexture,Y,At)}}else if(I!==null&&Y!==0){let At=q.get(I.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,At.__webglTexture,Y)}b=-1},this.readRenderTargetPixels=function(I,G,Y,$,W,ut,wt,Lt=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=q.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&wt!==void 0&&(At=At[wt]),At){J.bindFramebuffer(F.FRAMEBUFFER,At);try{let Gt=I.textures[Lt],Wt=Gt.format,kt=Gt.type;if(!et.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!et.textureTypeReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=I.width-$&&Y>=0&&Y<=I.height-W&&(I.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Lt),F.readPixels(G,Y,$,W,Ot.convert(Wt),Ot.convert(kt),ut))}finally{let Gt=C!==null?q.get(C).__webglFramebuffer:null;J.bindFramebuffer(F.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(I,G,Y,$,W,ut,wt,Lt=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=q.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&wt!==void 0&&(At=At[wt]),At)if(G>=0&&G<=I.width-$&&Y>=0&&Y<=I.height-W){J.bindFramebuffer(F.FRAMEBUFFER,At);let Gt=I.textures[Lt],Wt=Gt.format,kt=Gt.type;if(!et.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!et.textureTypeReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ie=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ie),F.bufferData(F.PIXEL_PACK_BUFFER,ut.byteLength,F.STREAM_READ),I.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Lt),F.readPixels(G,Y,$,W,Ot.convert(Wt),Ot.convert(kt),0);let ge=C!==null?q.get(C).__webglFramebuffer:null;J.bindFramebuffer(F.FRAMEBUFFER,ge);let Le=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await cf(F,Le,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ie),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ut),F.deleteBuffer(ie),F.deleteSync(Le),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,G=null,Y=0){let $=Math.pow(2,-Y),W=Math.floor(I.image.width*$),ut=Math.floor(I.image.height*$),wt=G!==null?G.x:0,Lt=G!==null?G.y:0;nt.setTexture2D(I,0),F.copyTexSubImage2D(F.TEXTURE_2D,Y,0,0,wt,Lt,W,ut),J.unbindTexture()};let Zd=F.createFramebuffer(),$d=F.createFramebuffer();this.copyTextureToTexture=function(I,G,Y=null,$=null,W=0,ut=null){ut===null&&(W!==0?(ks("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ut=W,W=0):ut=0);let wt,Lt,At,Gt,Wt,kt,ie,ge,Le,we=I.isCompressedTexture?I.mipmaps[ut]:I.image;if(Y!==null)wt=Y.max.x-Y.min.x,Lt=Y.max.y-Y.min.y,At=Y.isBox3?Y.max.z-Y.min.z:1,Gt=Y.min.x,Wt=Y.min.y,kt=Y.isBox3?Y.min.z:0;else{let yn=Math.pow(2,-W);wt=Math.floor(we.width*yn),Lt=Math.floor(we.height*yn),I.isDataArrayTexture?At=we.depth:I.isData3DTexture?At=Math.floor(we.depth*yn):At=1,Gt=0,Wt=0,kt=0}$!==null?(ie=$.x,ge=$.y,Le=$.z):(ie=0,ge=0,Le=0);let xe=Ot.convert(G.format),Vt=Ot.convert(G.type),Ce;G.isData3DTexture?(nt.setTexture3D(G,0),Ce=F.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(nt.setTexture2DArray(G,0),Ce=F.TEXTURE_2D_ARRAY):(nt.setTexture2D(G,0),Ce=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,G.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,G.unpackAlignment);let ae=F.getParameter(F.UNPACK_ROW_LENGTH),fn=F.getParameter(F.UNPACK_IMAGE_HEIGHT),ms=F.getParameter(F.UNPACK_SKIP_PIXELS),dn=F.getParameter(F.UNPACK_SKIP_ROWS),ar=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,we.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,we.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Gt),F.pixelStorei(F.UNPACK_SKIP_ROWS,Wt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,kt);let Re=I.isDataArrayTexture||I.isData3DTexture,vn=G.isDataArrayTexture||G.isData3DTexture;if(I.isDepthTexture){let yn=q.get(I),nn=q.get(G),an=q.get(yn.__renderTarget),Oc=q.get(nn.__renderTarget);J.bindFramebuffer(F.READ_FRAMEBUFFER,an.__webglFramebuffer),J.bindFramebuffer(F.DRAW_FRAMEBUFFER,Oc.__webglFramebuffer);for(let Gi=0;Gi<At;Gi++)Re&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,q.get(I).__webglTexture,W,kt+Gi),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,q.get(G).__webglTexture,ut,Le+Gi)),F.blitFramebuffer(Gt,Wt,wt,Lt,ie,ge,wt,Lt,F.DEPTH_BUFFER_BIT,F.NEAREST);J.bindFramebuffer(F.READ_FRAMEBUFFER,null),J.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(W!==0||I.isRenderTargetTexture||q.has(I)){let yn=q.get(I),nn=q.get(G);J.bindFramebuffer(F.READ_FRAMEBUFFER,Zd),J.bindFramebuffer(F.DRAW_FRAMEBUFFER,$d);for(let an=0;an<At;an++)Re?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,yn.__webglTexture,W,kt+an):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,yn.__webglTexture,W),vn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,nn.__webglTexture,ut,Le+an):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,nn.__webglTexture,ut),W!==0?F.blitFramebuffer(Gt,Wt,wt,Lt,ie,ge,wt,Lt,F.COLOR_BUFFER_BIT,F.NEAREST):vn?F.copyTexSubImage3D(Ce,ut,ie,ge,Le+an,Gt,Wt,wt,Lt):F.copyTexSubImage2D(Ce,ut,ie,ge,Gt,Wt,wt,Lt);J.bindFramebuffer(F.READ_FRAMEBUFFER,null),J.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else vn?I.isDataTexture||I.isData3DTexture?F.texSubImage3D(Ce,ut,ie,ge,Le,wt,Lt,At,xe,Vt,we.data):G.isCompressedArrayTexture?F.compressedTexSubImage3D(Ce,ut,ie,ge,Le,wt,Lt,At,xe,we.data):F.texSubImage3D(Ce,ut,ie,ge,Le,wt,Lt,At,xe,Vt,we):I.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ut,ie,ge,wt,Lt,xe,Vt,we.data):I.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ut,ie,ge,we.width,we.height,xe,we.data):F.texSubImage2D(F.TEXTURE_2D,ut,ie,ge,wt,Lt,xe,Vt,we);F.pixelStorei(F.UNPACK_ROW_LENGTH,ae),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,fn),F.pixelStorei(F.UNPACK_SKIP_PIXELS,ms),F.pixelStorei(F.UNPACK_SKIP_ROWS,dn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,ar),ut===0&&G.generateMipmaps&&F.generateMipmap(Ce),J.unbindTexture()},this.initRenderTarget=function(I){q.get(I).__webglFramebuffer===void 0&&nt.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?nt.setTextureCube(I,0):I.isData3DTexture?nt.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?nt.setTexture2DArray(I,0):nt.setTexture2D(I,0),J.unbindTexture()},this.resetState=function(){S=0,T=0,C=null,J.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}};var lo=new z;function Rn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;lo.copy(t),lo[n]=0,lo.normalize();let c=.5*o/(o+a),h=1-lo.angleTo(i)/l;return Math.sign(lo[e])===1?h*c:a/(o+a)+c+c*(1-h)}var yc=class i extends wn{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new z,c=new z,h=new z(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,p=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,x=new z,m=.5/o;for(let d=0,y=0;d<u.length;d+=3,y+=2)switch(l.fromArray(u,d),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[d+0]=h.x*Math.sign(l.x)+c.x*r,u[d+1]=h.y*Math.sign(l.y)+c.y*r,u[d+2]=h.z*Math.sign(l.z)+c.z*r,p[d+0]=c.x,p[d+1]=c.y,p[d+2]=c.z,Math.floor(d/g)){case 0:x.set(1,0,0),f[y+0]=Rn(x,c,"z","y",r,n),f[y+1]=1-Rn(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),f[y+0]=1-Rn(x,c,"z","y",r,n),f[y+1]=1-Rn(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),f[y+0]=1-Rn(x,c,"x","z",r,t),f[y+1]=Rn(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),f[y+0]=1-Rn(x,c,"x","z",r,t),f[y+1]=1-Rn(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),f[y+0]=1-Rn(x,c,"x","y",r,t),f[y+1]=1-Rn(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),f[y+0]=Rn(x,c,"x","y",r,t),f[y+1]=1-Rn(x,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function Mc(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new _e,c=0;for(let h=0;h<i.length;++h){let u=i[h],p=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,u=[];for(let p=0;p<i.length;++p){let f=i[p].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[p].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Vf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<u;++p){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][p]);let g=Vf(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Vf(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Xe(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let p=0,f=h.count;p<f;p++)for(let g=0;g<e;g++){let x=h.getComponent(p,g);a.setComponent(p+u,g,x)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var Ct=(...i)=>new z(...i);function Zt(i,t,e,n=0,s=0,r=0){let o=new He(t,e);return o.position.set(n,s,r),i.add(o),o}function xt(i,t,e,n,s,r,o,a,l=0){return Zt(i,l?new yc(r,o,a,2,l):new wn(r,o,a),t,e,n,s)}function In(i){let t=new Map;for(let e of[...i.children]){if(!e.isMesh||e.isInstancedMesh)continue;e.updateMatrix();let n=e.geometry.index?e.geometry.toNonIndexed():e.geometry;n.deleteAttribute("uv"),n.applyMatrix4(e.matrix),t.has(e.material)||t.set(e.material,[]),t.get(e.material).push(n),i.remove(e)}for(let[e,n]of t)Zt(i,Mc(n),e)}function se(i,t,e,n,s,r=8,o=s){let a=e.clone().lerp(n,.5),l=Zt(i,new qn(o,s,e.distanceTo(n),r),t,...a.toArray());return l.quaternion.setFromUnitVectors(Ct(0,1,0),n.clone().sub(e).normalize()),l}function zt(i,t,e,n=!1){let s=new _e,r=e[0].length,o=[];for(let a=1;a<e.length;a++)for(let l=1;l<r;l++){let c=a*r+l;o.push(c-r-1,c-r,c,c-r-1,c,c-1)}if(n)for(let a of[0,(e.length-1)*r])for(let l=1;l<r-1;l++)o.push(a,a+l,a+l+1);return s.setAttribute("position",new ne(e.flat(2),3)),s.setIndex(o),s.computeVertexNormals(),Zt(i,s,t)}function Ee(i,t=4){let e=[];for(let n=0;n<i.length-1;n++)for(let s=0;s<t;s++){let r=s/t;e.push(i[n].map((o,a)=>{let l=i[Math.max(n-1,0)][a],c=i[n+1][a],h=i[Math.min(n+2,i.length-1)][a];return o+.5*r*(c-l+r*(2*l-5*o+4*c-h+r*(3*(o-c)+h-l)))}))}return[...e,i.at(-1)]}function Gf(i,t,e,n,s=12){let r=new Ui(e.map(o=>Ct(...o)));Zt(i,new Yr(r,s,n,6,!1),t)}function _i(i){return[...i.slice(1).reverse().map(([t,e,n])=>[-t,e,n]),...i]}function Hf(i,t,e,n,s,r,o,a,l,c){let h=o(1779249),u=o(15785919),p=o(7684395),f=s*.5,g=(x,m,d,y,_,v,M)=>xt(i,M,x,m,f+d,y,_,v);for(let x of[-1,1]){let m=x*(e/2-.16);g(m,n*.49,.17,.12,n,.17,h);for(let d of[r*.44,r+.48,n-.63])g(m,d,.16,.24,.07,.26,u);g(x*e*.47,r*.45,.55,.34,.64,.49,t<2?u:h),g(x*e*.47,r*.45,.813,.25,.49,.066,a)}if(t<2){let x=t?p:o(c?.scene==="span"?2066585:4157796);for(let m of[-1,0,1]){let d=m*e*.311,y=r+.5*(n*.86-r),_=n*.86-r;g(d,y,.067,e*.157,_,.11,o(t?3490384:3495271));for(let v of[-1,0,1])g(d+v*e*.079,y,.14,.086,_,.12,u);g(d,y+.24,.14,e*.158,.084,.12,u);for(let v of[-1,1])g(d+v*e*.108,y,.14,e*.046,_*.94,.14,x);g(d,r+.78,1.36,e*.136,.26,.36,o(10765874)),g(d,r+.97,1.36,e*.139,.19,.38,o(4481581));for(let v of[-1,0,1])g(d+v*e*.039,r+1.061,1.46,.34,.17,.22,o(t?16763735:14889826))}for(let m of[-1,1]){let d=n+(t?.246:.111)*e;xt(i,h,0,d,m*s*.24,.31,.23,s*.6+.99)}}else{xt(i,o(6648186),-.18*e,n+.78,-.4,e*.37,1.39,s*.51);for(let x=0;x<4;x++)xt(i,h,-e*.18,n+.39+x*.237,s*.255-.35,e*.32,.12,.16);for(let x of[-1,1]){let m=e*.274*x;g(m,r+.78,.05,e*.362,1.39,.18,h);for(let d=-2;d<=2;d++)g(m+d*e*.069,r+.78,.184,e*.058,1.08,.1,t===3&&d!==x?a:o(5398121))}if(t===3){let x=c?.scene==="prism"?l:a;for(let m of[-1,1])g(m*e*.491,n*.67,.234,.13,n*.61,.14,x);g(0,n-.46,.22,e,.09,.16,x)}else for(let x=-2;x<=2;x++)g(x*e*.185,r-.43,.74,e*.165,.51,1.43,o(x%2?12074265:15583867))}}function Wf(i,t,e,n,s,r){let o=[];for(let h=0;h<e;h+=4){let u=Math.abs(s(h));u>.013&&u>=Math.abs(s(h-4))&&u>Math.abs(s(h+4))&&o.push(h)}let a=[];for(let h of o.sort((u,p)=>Math.abs(s(p))-Math.abs(s(u))))a.every(u=>Math.min(Math.abs(h-u),e-Math.abs(h-u))>172)&&a.push(h);let l=r(1778480),c=r(7831431);for(let h of[50,100]){if(!a.length)continue;let u=document.createElement("canvas");u.width=256,u.height=144;let p=u.getContext("2d");p.fillStyle="#f5f3ec",p.fillRect(0,0,256,144),p.fillStyle=h===50?"#ef5125":"#207bd0",p.fillRect(0,0,256,17),p.fillStyle="#11203b",p.textAlign="center",p.font="900 119px Arial",p.fillText(String(h),128,123);let f=new Ze(u);f.colorSpace=Ie,f.anisotropy=4;let g=new xn(new De(1.74,.98),new le({map:f}),a.length),x=new Pe;for(let[m,d]of a.entries()){let y=d-h,_=-Math.sign(s(d)),v=n(y,_*8.38,2.57),M=n(y-9).sub(n(y)).normalize();x.position.copy(v),x.rotation.y=Math.atan2(M.x,M.z)-_*.19,x.updateMatrix(),g.setMatrixAt(m,x.matrix);let S=xt(i,l,...v.toArray(),1.86,1.11,.12);S.quaternion.copy(x.quaternion),S.translateZ(-.084),se(i,c,n(y,_*8.38,-.12),v,.069)}t.add(g)}}function Xf(i,t,e,n){let s=new Ge,r=new bn(1,1);s.layers.set(2);let o=new re,a=new z,l=new z,c=e.userData.mirror={mirrorProjection:{value:o},mirrorFrame:{value:r.texture},mirrorGain:{value:0}},h=new Ft,u=0;return{dispose(){r.dispose()},render(p,f,g,x,m,d,y){let _=g.weather==="Rain";if(!((_||d)&&!m&&g.quality!=="Economy"&&y>.81)){c.mirrorGain.value=0;return}if(!x&&g.quality!=="High"&&c.mirrorGain.value>0&&++u%2)return;let M=g.quality==="High"?512:320;r.setSize(M,Math.min(592,Math.round(M/p.aspect)));let S=n(f.d),T=n(f.d+1).sub(S);a.crossVectors(n(f.d,1).sub(S),T).normalize(),p.updateMatrixWorld(),s.position.copy(p.position).sub(S).reflect(a).add(S),p.getWorldDirection(l).reflect(a),s.up.set(0,1,0).applyQuaternion(p.quaternion).reflect(a),s.lookAt(l.add(s.position)),s.projectionMatrix.copy(p.projectionMatrix),s.projectionMatrixInverse.copy(p.projectionMatrixInverse),s.updateMatrixWorld(),o.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse);let C=i.getRenderTarget(),b=i.getClearAlpha();i.getClearColor(h),i.setRenderTarget(r),i.setClearColor(0,0),i.render(t,s),i.setRenderTarget(C),i.setClearColor(h,b),c.mirrorGain.value=_?.61:.27}}}function qf(i,t){Object.assign(i.uniforms,t.userData.mirror),i.vertexShader=`uniform mat4 mirrorProjection;varying vec4 mirrorCoord;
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
    #include <opaque_fragment>`)}function ir(i,t){Object.assign(i.uniforms,t.userData.atmosphere),i.fragmentShader=`
 uniform vec3 skyTint, haze;
 uniform float wet, veil, amber, daylight;
 vec3 skyGrade(vec3 c){
   float l=dot(c,vec3(.22,.7,.08));
   c=mix(c,vec3(l),wet*.73)*skyTint;
   c+=vec3(.85,.21,.025)*amber*sqrt(l);
   c+=daylight*vec3(.15,.33,.51)*smoothstep(.012,.37,l+.05);
   return mix(c,haze,veil);
 }
 `+i.fragmentShader}function Zf(i,t,e,n,s){let r=e.material.map,o=i.children.find(h=>h.isHemisphereLight),a={color:t.color.clone(),fog:i.fog.color.clone(),density:i.fog.density},l=r.userData.atmosphere={skyTint:{value:new Ft},haze:{value:new Ft},wet:{value:0},veil:{value:0},amber:{value:0},daylight:{value:0}};e.material.onBeforeCompile=h=>{ir(h,r),h.fragmentShader=h.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=skyGrade(outgoingLight);
#include <opaque_fragment>`)};let c;return function({time:u,weather:p}){let f=n===3,g=u==="Night"||u==="Circuit"&&f,x=p==="Rain",m=p==="Dust",d=p==="Mist",y=u==="Sunset",_=g?1:x?.68:y||d?.39:0,v=u+p;if(v===c)return _;c=v,l.wet.value=+x,l.amber.value=y?f?.94:.54:0,l.daylight.value=f&&!g?1:0,l.veil.value=d?.91:m?.48:x?.39:0;let M=l.skyTint.value;M.set(g?f?16777215:4347788:y?16159352:16777215),x&&M.multiplyScalar(.64),f&&!g&&M.multiplyScalar(2.15),t.color.copy(a.color),u!=="Circuit"&&t.color.set(g?10337535:y?16755561:16774367),(x||d)&&t.color.lerp(new Ft(13822463),.72),t.intensity=(g?1.22:y?3.09:3.44)*(x?.49:d?.61:1),o.color.set(g?9018108:y?16762010:15070463),o.groundColor.set(g?5584995:13350560),o.intensity=g?f?1.22:.82:x?1.84:1.22,i.environmentIntensity=g?f?1.04:.51:x?1.05:1.59;let S=i.fog;return S.color.copy(a.fog),u!=="Circuit"&&S.color.set(g?1648975:y?16358518:12048098),(m||d||x)&&S.color.set(m?13998436:d?14016491:8821933).multiplyScalar(g?.115:1),l.haze.value.copy(S.color),S.density=d?.019:m?.0105:x?.008:a.density,s.roughness=x?.22:f?.27:.83,_}}function Yf(i,t){let e=new Qr,n=new De(1,1);e.index=n.index,e.setAttribute("position",n.attributes.position);let s=new Float32Array(i*4);for(let a=0;a<s.length;a++)s[a]=Math.random();e.setAttribute("seed",new Li(s,4));let r=new Ye({transparent:!0,depthWrite:!1,side:he,forceSinglePass:!0,uniforms:{seconds:{value:0},speed:{value:0},tint:{value:new Ft},opacity:{value:0}},vertexShader:`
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
     float t=fract(seed.x+seconds*1.55);
     vec3 local=vec3((seed.y<.5?-1.:1.)*(.9+t*(seed.z-.18)*1.4),.13+t*(.18+seed.w*.89),1.53+t*(2.+speed*5.));
     vec4 v=modelViewMatrix*vec4(local,1.);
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
    }`}),o=new He(e,r);return o.frustumCulled=!1,o.renderOrder=t?80:60,o}function $f(i,t){let e=Yf(4100,!0),n=Array.from({length:4},()=>Yf(108,!1));return i.add(e,...n),(s,r,o,a,l,c,h)=>{let u=o.weather==="Rain",p=o.weather==="Dust",f={Economy:.32,Balanced:.68,High:1,Auto:.78}[o.quality],g=(x,m,d,y,_)=>{x.geometry.instanceCount=Math.round(m*f);let v=x.material.uniforms;v.seconds.value=l,v.speed.value=d,v.tint.value.set(y),v.opacity.value=_};e.visible=u,u&&g(e,4100,h.v/65,14808319,c?.49:.68),n.forEach((x,m)=>{let d=s[m];x.visible=!!d&&!a&&r[m].root.visible&&d.v>4&&(u||p||Math.abs(d.x)>5.21||t===2&&d.brake),x.visible&&(x.position.copy(r[m].root.position),x.quaternion.copy(r[m].root.quaternion),g(x,108,d.v/65,u?14478079:t===2||p?14129504:13218188,Math.min(.27,d.v*.005)*(c?.69:1)))})}}function Jf(i){let t=new de,e=new de,n=new de;i.add(t),t.add(e,n);let s=_=>new le({color:_,fog:!1}),r=s(1120033),o=s(3423824),a=s(7569556),l=s(16767298),c=s(263954),h=s(16777215),u=[-1,1].map(_=>{let v=new de;return t.add(v),xt(v,r,0,0,0,.133,2.6,.12,.035),xt(v,o,-_*.069,0,0,.012,2.6,.04),v.rotation.z=_*.25,v}),p=xt(t,r,0,.97,-1,8,.16,.08,.035);xt(n,r,0,-.88,-1.03,9,.56,.26,.097),xt(n,o,0,-.647,-.924,9,.029,.03),xt(n,h,0,-.712,-.9,9,.018,.04),xt(n,c,0,-.614,-.992,.93,.32,.19,.09),xt(n,o,0,-.609,-.924,.806,.266,.097,.044);for(let _ of[-1,1]){xt(n,c,.83*_,-.74,-.898,.49,.135,.06,.029);for(let v=0;v<4;v++)xt(n,o,.83*_,-.697-.026*v,-.864,.446,.012,.011);xt(n,a,.856*_,-.735,-.858,.046,.055,.012)}In(n);let f=(_,v,M,S)=>Zt(e,new We(v,M,12,72),_,0,0,S);f(c,.344,.051,0),f(o,.343,.041,.012),f(r,.342,.039,.018),f(a,.307,.004,.026),xt(e,l,0,.341,.017,.026,.088,.092,.009);for(let _ of[-1,1]){xt(e,o,_*.18,.019,0,.306,.109,.044,.018).rotation.z=_*.11,xt(e,a,_*.186,.057,.024,.29,.013,.01).rotation.z=_*.11;for(let v=0;v<3;v++)xt(e,v?c:h,_*(.151+v*.044),.011,.028,.031,.034,.012,.005)}xt(e,c,0,0,.029,.27,.19,.053,.042),xt(e,r,0,0,.063,.237,.155,.032,.036);for(let _ of[-1,1])xt(e,l,_*.023,0,.081,.022,.078,.007).rotation.z=-.38;In(e);let g=document.createElement("canvas");g.width=640,g.height=164;let x=g.getContext("2d"),m=new Ze(g);m.colorSpace=Ie,m.generateMipmaps=!1,m.minFilter=ln;let d=s(16777215);d.map=m,Zt(t,new De(.621,.16),d,0,-.525,-.868);let y;return(_,v)=>{if(t.visible=v,!v)return;let M=Math.tan(i.fov*Math.PI/360),S=i.aspect;t.scale.set(M,M,1);let T=Math.min(1,S*1.67);e.scale.setScalar(T),e.position.set(0,-.576-.414*T,-.784),e.rotation.z=-_.turn*.86,h.color.set(si[_.color]),p.visible=_.car!==3,u.forEach((L,O)=>{L.visible=S>1&&_.car!==3,L.position.set((O?1:-1)*(S-.019),0,-1)});let{rpm:C,gear:b,rev:w}=qc(_),P=Math.round(_.v*3.6),A=[P,C,b,_.car,_.brake].join("/");if(y!==A){y=A,m.needsUpdate=!0,x.fillStyle="#050b16",x.fillRect(0,0,640,164),x.textAlign="center";for(let L=0;L<24;L++)x.fillStyle=L>w*24?"#1c2b3c":L>19?"#ff5750":L>15?"#fbc532":"#3deaca",x.fillRect(10+L*26,10,22,16);x.font="bold 88px Arial",x.fillStyle="white",x.fillText(P,315,113),x.font="bold 56px Arial",x.fillStyle="#7cefee",x.fillText(C,110,100),x.fillStyle=_.brake?"#ff553c":"#ffd435",x.fillText(b,533,100),x.font="bold 30px Arial",x.fillStyle="#bdcce2",x.fillText("RPM",110,147),x.fillText("KM/H",315,147),x.fillText(_.brake?"BRAKE":"GEAR",533,147)}}}function Kf(i,t,e,n,s,r,o){let a=i.aspect,l=t.car===4,c=e.camera==="Cinematic",h=t.v/65;if(["Bonnet","Cockpit"].includes(e.camera)){let x=e.camera==="Cockpit",m=[1.15,1.34,1.06,1.12,1.69,1.03,1.18,1.43,1.04][t.car],d=t.x-(x?.27:0);i.fov=ke(64/a,62,83)+h*4,i.position.copy(n(t.d+(x?.22:t.car===1?.91:1.11),d,m+(x?.04:.08))),i.lookAt(n(t.d+10,d*.89+t.dx*.065,m-.93)),r.valid=!1;return}let u=ke((1.2-a)*2.6,0,2.2)+(l?.65:0);if(i.fov=ke(Math.max(c?41:45,63/a)+h*(c?9:6.5),41,84),!c){i.position.copy(n(t.d-7.15-u,t.x*.94,2.38+u*.38)),i.lookAt(n(t.d+8,t.x*.8,.34)),r.valid=!1;return}let p=r.valid?1-Math.exp(-o*6.5):1,f=e.motion?Math.sin(t.d*.009+.54):.66,g=ke(t.x*.85+f*Math.min(2.48,a*1.64)-t.dx*.084,-5.45,5.45);r.x+=(g-r.x)*p,r.roll+=((e.motion?ke(s(t.d+3)*h*2.3-t.turn*.029,-.072,.072):0)-r.roll)*p,r.valid=!0,i.position.copy(n(t.d-6.68-u,r.x,(l?2.08:1.49)+u*.49+Math.abs(f)*.52)),i.lookAt(n(t.d+1.7,t.x+(t.x-r.x)*.27,.77+(l?.28:0))),i.rotateZ(r.roll)}function jf(i){let t=new Ki,e=new Qi(-1,1,1,-1,0,1),n={frame:{value:null},force:{value:0}},s=Zt(t,new De(2,2),new Ye({depthTest:!1,depthWrite:!1,uniforms:n,vertexShader:"varying vec2 p;void main(){p=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
    varying vec2 p;uniform sampler2D frame;uniform float force;
    void main(){
     vec2 v=p-vec2(.5,.53);
     vec2 stepUV=v*force*smoothstep(.27,.63,length(v));
     vec3 c=texture2D(frame,p).rgb*2.;
     for(int i=1;i<=4;i++) c+=texture2D(frame,p-stepUV*float(i)).rgb;
     gl_FragColor=vec4(c/6.,1.);
    }`})),r=new Et;return{draw(o,a,l,c,h,u){if(!u.motion||u.quality==="Economy"||h.v<=31)return;let p=i.getPixelRatio(),f=Math.floor(l*p),g=Math.floor(c*p),x=n.frame.value;(!x||x.image.width!==f||x.image.height!==g)&&(x?.dispose(),x=n.frame.value=new Or(f,g),x.minFilter=x.magFilter=ln),n.force.value=(h.v-31)*52e-5,i.copyFramebufferToTexture(x,r.set(Math.floor(o*p),Math.floor(a*p))),i.render(t,e)},dispose(){n.frame.value?.dispose(),s.geometry.dispose(),s.material.dispose()}}}function Qf(i,t,e,n){let s=document.createElement("canvas");s.width=256,s.height=4096;let r=s.getContext("2d");r.fillStyle="white",r.fillRect(0,0,s.width,s.height);let o=2301+i,a=()=>(o=Math.imul(1664525,o)+1013904223>>>0)/4294967296;r.fillStyle="#161616";for(let[c,h,u,p]of t){let f=e(c),g=e(c,1).sub(f),x=e(c+1).sub(f).normalize(),m=n.clone().multiplyScalar(-u/n.y),d=h+m.dot(g),y=c+m.dot(x);if(!(Math.abs(d)>7+p))for(let _=0;_<32;_++){let v=a()*6.283,M=p*Math.sqrt(a()),S=d+Math.cos(v)*M,T=y+Math.sin(v)*M;if(!(Math.abs(S)>8))for(let C=0;C<65;C++){let b=S+(a()+a()-1)*1.65,P=1-(T+(a()+a()-1)*1.75+Xt)%Xt/Xt;r.globalAlpha=.18+a()*.42,r.beginPath(),r.ellipse((b/14+.5)*s.width,P*s.height,1+a()*3,.18+a()*.5,0,0,2*Math.PI),r.fill()}}}let l=new Ze(s);return l.wrapT=Pi,l}function td(i,t,e,n,s,r){e.forEach((o,a)=>{let l=i[a];if(!l||!t[a].root.visible||r){o.set(100,0,0,0);return}let c=s(l.d),h=s(l.d,1).sub(c),u=s(l.d+1).sub(c).normalize(),p=[1.14,1.28,1.01,1.05,1.56,.94,1.17,1.42,.98][l.car]+(l.suspension?.heave??0);o.set(l.x,l.d,-n.dot(h)*p/n.y,-n.dot(u)*p/n.y)})}function ed(i,t,e){i.uniforms.footprints={value:t.userData.shadows},i.uniforms.canopy={value:t.userData.canopy},i.uniforms.breeze=t.userData.clock,i.fragmentShader=`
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
        vec2 p=vec2(x-car.x,mod(d-car.y+12.,${Xt.toFixed(1)})-12.);
        float base=softBody(p-car.zw*.31,vec2(1.02,2.23),.13);
        float cabin=softBody(p-car.zw*.84,vec2(.91,1.36),.24);
        float contact=softBody(p,vec2(1.09,2.28),.25);
        float contactPatch=softBody(abs(p)-vec2(.95,1.38),vec2(.23,.39),.14);
        float soft=softBody(p-car.zw*.65,vec2(1.04,1.97),.64);
        shade=min(shade,1.-max(max(.8*contact,.92*contactPatch),wash*max(.36*soft,${e===3?".34":".70"}*max(base,cabin))));
      }
      float leaf=texture2D(canopy,vec2((x+.056*sin(breeze*1.2+d))/14.+.5,(d+.09*cos(breeze+x)) / ${Xt.toFixed(1)})).r;
      vec3 foliage=mix(vec3(.27,.33,.42),vec3(1.),leaf);
      outgoingLight*=mix(vec3(1.),foliage,wash*${e===3?".23":".92"})*shade;
      #include <opaque_fragment>`)}function bc(i,t,e=!1){let n=new En({color:i,side:he,metalness:e?.73:.04,roughness:e?.33:.69});return n.onBeforeCompile=s=>{s.uniforms.grit={value:t},s.vertexShader=`varying vec3 worldPos;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
worldPos=(modelMatrix*vec4(position,1.)).xyz;`),s.fragmentShader=`uniform sampler2D grit;varying vec3 worldPos;
`+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 p=worldPos.xz+worldPos.y*vec2(.68,1.);
      float dust=texture2D(grit,p*.38).g;
      float wear=texture2D(grit,p*.089).g;
      diffuseColor.rgb*=clamp(.52+2.9*dust+1.6*wear,.55,1.19);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.096,.085,.068),smoothstep(.13,.26,dust)*.67);
    `)},n}function Sc(i,t,e,n,s){var l;In(e);let r=e.children.map(({geometry:c,material:h})=>{let u=new xn(c,h,n);return u.name=t,u.instanceMatrix.setUsage(Ol),u.frustumCulled=!1,i.add(u),u}),o=new Pe,a=c=>{for(let h=0;h<n;h++){s(o,c,h),o.updateMatrix();for(let u of r)u.setMatrixAt(h,o.matrix)}for(let h of r)h.instanceMatrix.needsUpdate=!0};((l=i.userData).machines??(l.machines=[])).push(a),a(0)}function wc(i,t,e){let n=new de,s=e(12239558),r=e(13056793),o=e(1584965);se(n,e(2568512),Ct(0,0,0),Ct(0,-1.78,0),.083),xt(n,s,0,-.07,0,1.38,.27,.26),xt(n,r,0,-3.48,0,3.08,.76,2.36,.16),xt(n,o,0,-2.52,0,3.04,1.31,2.28,.12),xt(n,s,0,-1.81,0,3.22,.21,2.49,.086);for(let a of[-1,1])xt(n,s,a*.713,-2.57,0,.084,1.38,2.32),xt(n,r,a*1.45,-2.57,0,.088,1.38,2.31),xt(n,s,0,-3.22,a*1.18,2.99,.06,.048);Sc(i,"Cable car",n,t.length,(a,l,c)=>{let{at:h,heading:u}=t[c],p=l*.111+Math.floor(c/2)*.91+c%2*Math.PI,f=.5+.465*Math.cos(p);a.position.copy(h(f)),a.rotation.set(.022*Math.sin(p*3),u,.013*Math.sin(p*2),"YXZ")})}function nd(i,t,e,n,s){let r=new de;for(let o=0;o<3;o++){let a=o*Math.PI*2/3,l=(h,u)=>[h*Math.cos(a)-u*Math.sin(a),h*Math.sin(a)+u*Math.cos(a),u*.45],c=[[0,.62],[5,1.31],[17,.73],[24,.38],[27,.08]].map(([h,u])=>[l(h,-u),l(h,u)]);zt(r,e,c.slice(0,-1)),zt(r,n,c.slice(-2))}Zt(r,new Bn(1.41,12,8),s),Sc(i,"Rotor",r,t.length,(o,a,l)=>{o.position.copy(t[l]),o.rotation.z=l*2.431-a*(1.04+.055*Math.sin(l*4))})}function id(i,t,e,n,s,r,o,a){let l=new de,c=new de,h=f=>f*Math.PI/16,u=(f,g)=>Ct(28*Math.cos(h(f)),28*Math.sin(h(f)),g);for(let f of[-1,1])for(let g=0;g<32;g++)se(l,f>0?s:n,u(g,2*f),u(g+1,2*f),.25),se(l,r,Ct(),u(g,f*2),.067),se(l,e,u(g,f*2),u(g+1,-f*2),.105);Zt(l,new Bn(2.8,16,8),a),xt(c,o,0,-.65,0,2.64,2.89,3.6,.34),xt(c,n,0,-.36,0,2.68,1.18,3.67,.113),xt(c,s,0,-1.71,0,2.64,.17,3.63);for(let f of[-.62,.62])xt(c,o,f,-.36,0,.091,1.32,3.69);let p=f=>f*Math.PI/73;Sc(i,"Wheel rim",l,t.length,(f,g,x)=>{f.position.copy(t[x]),f.rotation.z=p(g)}),Sc(i,"Observation pod",c,t.length*32,(f,g,x)=>{let m=h(x%32)+p(g);f.position.set(28*Math.cos(m),28*Math.sin(m),0).add(t[Math.floor(x/32)])})}function sd(i,t,e,n){let s=n(16117472),r=n(4739169),o=n(1384493),a=n(12209449),l=n(359560),c=m=>new le({color:m,side:he}),h=c(16774868),u=c(6155775),p=c(16733337),f=(m,d,y,_,v=_)=>se(i,m,d,y,_,8,v);function g(m,d,y,_,v,M,S){let T=e(m+1).sub(e(m-1)).normalize(),C=xt(i,S,...e(m,d,y).toArray(),_,v,M);return C.rotation.order="YXZ",C.rotation.y=Math.atan2(-T.x,-T.z),C.rotation.x=Math.asin(T.y),C}function x(m,d,y,_,v,M,S){let T=[];for(let C=d;C<=y;C+=2)T.push([e(C,_,v).toArray(),e(C,M,S).toArray()]);zt(i,m,T)}if(t==="span"){for(let m of[84,174,970,1060]){for(let d of[-1,1]){let y=(v,M)=>e(m,d*v,M),_=y(8.75,38);f(s,y(9,-9),_,1.33,.54),f(l,y(9.73,1),y(9.12,39),.54,.18),f(a,y(8.75,37.6),y(8.75,39.1),.6);for(let v of[-1,1])for(let M=0;M<9;M++){let S=e(m+v*(12+3.88*M),d*8.24,.64);f(s,y(8.75,23+1.72*M),S,.076),f(l,S,S.clone().add(Ct(0,1,0)),.17)}}for(let d of[16,31])g(m,0,d,18,1.3,1.56,s),g(m,0,d,17,.69,1.63,l)}for(let m of[42,926])for(let d of[-1,1])x(l,m,m+180,8.1*d,.1,8.1*d,1),x(s,m,m+180,8*d,.94,8.2*d,.94);for(let[m,d]of[268,326,406,491,540,634,801,895,1142,1240,1390,1520].entries()){let y=e(d,32+m%3*9);y.y=-4.9;let _=(M,S,T)=>y.clone().add(Ct(M,S,T)),v=12+m%4*2;f(o,y,_(0,v,0),.09),zt(i,s,[[-5,-4,-1,4,7].map(M=>_(M,.03,0).toArray()),[-5,-4,-1,4,7].map(M=>_(M,1.25,Math.sin(M)*.17).toArray())]);for(let M of[-1,1]){let S=[];for(let T=0;T<=9;T++){let C=T/9;S.push([_(.16*M,1.9+C*(v-2.4),0).toArray(),_((.16+(1-C)*5.6)*M,2.6+C*(v-3.1),1.4*(1-C)).toArray()])}zt(i,M===1?s:[l,a,n(16759364)][m%3],S)}}}if(t==="cedar"){for(let[d,y]of[[112,190],[608,716],[1268,1364]]){for(let _ of[-1,1])x(r,d,y,8.9*_,7.65,2*_,7.65),x(s,d,y,8.9*_,8.23,8.9*_,7.65),x(o,d,y,8.54*_,.65,8.54*_,1.14),x(h,d,y,6.44*_,7.56,6.69*_,7.56);for(let _=d;_<=y;_+=6){g(_,0,7.24,18,.8,1.02,r),g(_,0,6.84,16,.14,1.2,a);for(let v of[-1,1])g(_,8.52*v,3.56,.87,7.64,1.04,s),g(_,8.52*v,1.26,1,2.56,1.13,r),f(r,e(_,8.52*v,4.33),e(_,5.22*v,7.29),.31),g(_,v*8.03,1.52,.13,.43,.94,h)}}let m=[];for(let d of[62,394,865,1452]){let y=e(d,-48,13),_=e(d,43,33);for(let v of[y,_]){let M=v.clone();M.y=-7,f(r,M,v,1.4,.43),xt(i,r,...v.toArray(),4.5,.69,4.5)}for(let v of[-1,1]){let M=S=>y.clone().lerp(_,S).add(Ct(0,-4*Math.sin(Math.PI*S),v*1.95));for(let S=0;S<12;S++)f(o,M(S/12),M((S+1)/12),.058);m.push({at:M,heading:Math.atan2(y.z-_.z,_.x-y.x)})}}wc(i,m,n)}if(t==="sunstone"){let m=n(1592947),d=n(16757539);for(let _ of[32,844,1462])for(let v=0;v<6;v++){let M=_+16*v;for(let S of[-1,1]){let C=e(M,S*18).clone();C.y=-7,f(r,C,e(M,S*18,11),.52),f(r,e(M,S*18,7.6),e(M,S*10,10.6),.25),g(M,S*14.4,10.74,11,.4,16.1,s).rotateZ(-S*.063),g(M,S*8.93,11.03,.19,.69,16.12,v%2?a:o),g(M,S*14,.52,10,2.02,16,r),g(M,S*8.95,1.24,.28,.86,16,o),g(M,S*8.81,1.68,.27,.094,16,h);for(let b=-6;b<=6;b+=3)g(M+b,S*8.71,.99,.13,1.27,.099,s);for(let b=-6;b<=6;b+=4)g(M+b,S*8.77,1.93,.066,.296,2.59,v%2?s:d).rotateX(.15);for(let b of[-1,1])f(s,e(M+b*7.21,S*8.61,2.43),e(M+b*7.21,S*8.61,4.01),.061);for(let b of[3.4,3.96])f(r,e(M-7.95,S*8.61,b),e(M+7.95,S*8.61,b),.041);for(let b=0;b<5;b++)g(M+b*3-6,S*9.2,10.66,.44,.12,1.94,h);g(M,S*8.9,2.36,.25,1.22,15.95,v%2?m:d);for(let b=0;b<7;b++)g(M,S*(10+b*1.31),3.16+b*.66,1.37,.64,15.94,(v+b)%4?m:d),g(M,S*(9.38+b*1.31),3.37+b*.66,.14,.15,16,s)}}let y=[];for(let _ of[169,281,415,537,695,1020,1145,1316,1440,1694,1827]){let v=e(_,42,46+8*Math.sin(_)),M=v.clone();M.y=-7,f(s,M,v,1.71,.92);let S=v.clone().add(Ct(0,0,2.61));f(r,v,S,1.62,1.14),y.push(S)}nd(i,y,s,a,r)}if(t==="prism"){for(let[d,y]of[[50,164],[508,618],[986,1100],[1678,1768]]){for(let _ of[-1,1])x(o,d,y,_*9,1,_*9,7.6),x(r,d,y,_*9,7.6,_*5.3,10.8),x(_===1?p:u,d,y,_*8.57,1.14,_*8.57,1.32);for(let _=d;_<=y;_+=6){let v=(_-d)%24===0?p:u;for(let M of[-1,1]){let S=[[8.6,.02],[8.6,7.55],[5.1,10.62],[0,10.62]].map(([T,C])=>e(_,M*T,C));for(let T=1;T<S.length;T++){let C=S[T-1],b=S[T];f(o,C,b,.36),f(v,C.clone().add(Ct(0,-.15,.32)),b.clone().add(Ct(0,-.15,.32)),.157),f(v,C.clone().add(Ct(0,-.15,-.32)),b.clone().add(Ct(0,-.15,-.32)),.157)}}}}let m=[250,1218].map(d=>e(d,-51,28));for(let d of m)for(let y of[-1,1])for(let _ of[-1,1])f(r,d.clone().add(Ct(12*_,-39,y*7)),d,1.62,.86);id(i,m,r,u,p,s,o,h);for(let d=18;d<2040;d+=24)g(d,-8.6,3.3,.19,6.68,.19,r),g(d,-8.6,4.79,.29,3.81,.28,d%48===18?p:u)}}var Nx={span:[[33,229],[918,1116]],cedar:[[104,196],[600,722],[1260,1370]],sunstone:[[19,128],[828,944],[1448,1556]],prism:[[45,171],[501,625],[976,1110],[1668,1778]]};function cs(i,t,e=0){return Nx[i?.scene]?.some(([n,s])=>t>=n-e&&t<=s+e)}var Tc={6:{base:.178,track:.97,radius:.371,axles:[-1.412,1.36],flare:[1.1,1.12],body:[[-2.39,.9,.719,.734],[-2.19,1,.8,.824],[-1.47,1.053,.861,.913],[-.94,1,.9,.855],[-.57,.971,.883,.848],[.3,.981,.907,.92],[1.3,1.09,.946,1.046],[1.88,1.047,.973,.98],[2.28,.987,.924,.92]],cabin:[[-.98,.81,.81,.92,.64],[-.69,.851,.84,1.106,.671],[-.31,.861,.847,1.326,.704],[.05,.87,.854,1.381,.722],[.59,.87,.89,1.351,.731],[1.12,.852,.911,1.212,.716],[1.84,.78,.913,.96,.62]],optics:{head:[.706,.541,-2.39,.77,.39],tail:[.664,.686,2.29,.83,.46],pipe:[.693,.301,2.38,.5,.42]}},7:{base:.24,track:.94,radius:.39,axles:[-1.36,1.323],flare:[1.076,1.087],body:[[-2.25,.872,.73,.762],[-2.11,.988,.843,.895],[-1.39,1.018,.937,.995],[-1.04,.981,.963,.986],[-.51,.955,.974,.99],[.687,.964,.978,1.01],[1.36,1.045,1.02,1.048],[1.91,1.032,1.031,1.033],[2.238,.94,1.064,1.01]],cabin:[[-1.133,.846,.9,.97,.71],[-.84,.869,.91,1.238,.739],[-.443,.882,.92,1.55,.742],[-.093,.893,.919,1.611,.761],[.98,.905,.93,1.636,.766],[1.67,.902,.94,1.584,.783],[1.89,.883,.96,1.461,.795],[2.128,.856,.999,1.019,.798]],optics:{head:[.68,.626,-2.25,.94,.25],tail:[.78,.837,2.205,.56,.59],pipe:[.687,.366,2.34,.46,.38]}},8:{base:.111,track:1,radius:.363,axles:[-1.481,1.448],flare:[1.132,1.14],body:[[-2.51,.83,.407,.468],[-2.25,.986,.49,.572],[-1.944,1.07,.485,.74],[-1.48,1.102,.541,.88],[-1.08,1.046,.563,.771],[-.62,.924,.614,.675],[.22,.942,.627,.671],[.793,1.016,.689,.806],[1.41,1.112,.737,.935],[1.89,1.105,.704,.859],[2.368,1.01,.71,.737]],cabin:[[-1.435,.495,.502,.562,.281],[-1.05,.624,.538,.797,.449],[-.56,.69,.562,1.064,.498],[-.126,.693,.57,1.153,.509],[.513,.627,.587,1.094,.435],[.97,.55,.628,.949,.351],[1.834,.271,.68,.756,.186]],optics:{head:[.71,.372,-2.48,.84,.238],tail:[.669,.61,2.36,1.04,.255],pipe:[.141,.433,2.48,.51,.39]}}};function rd({body:i,index:t,glass:e,enamel:n,trim:s,lip:r,black:o,chrome:a,kit:l,b:c,line:h,tube:u,lamps:p,facet:f,trace:g,front:x,rear:m,zAt:d,base:y,red:_,led:v,mat:M}){let S=Tc[t],T=t===7,C=t===8,b=t===6,w=b?[n,r,M(16772551)][l[6]||0]:C?r:n,P=Ee(S.cabin,6).map(([U,K,at,it,ct])=>_i([[0,it],[.64*ct,it-.008],[.92*ct,it-.036],[ct,it-.082],[(K+ct)/2,at+(it-at)*.45],[K,at]].map(([Mt,Rt])=>[Mt,Rt,U+Mt*Mt*(U<0?.16:-.09)]))),A=14,L=T?30:24;zt(i,e,P.slice(0,A+1)),zt(i,e,P.slice(L)),zt(i,w,P.slice(A,L+1).map(U=>U.slice(2,-2)));let O=S.body.at(-1)[2],D=l[2]>=2||!l[2]&&C,N=D?O+.37:O+.036,X=m-.122;if(D||l[2]||b)for(let U=0;U<(l[2]===3?2:1);U++){let K=Array.from({length:29},(at,it)=>{let ct=(it-14)*(D?.074:.064),Mt=N+.043*ct*ct+U*.115,Rt=X-.133*ct*ct;return[[ct,Mt,Rt-.156],[ct,Mt+.039,Rt-.059],[ct,Mt+.064,Rt+.118],[ct,Mt+.019,Rt+.128],[ct,Mt,Rt-.156]]});zt(i,r,K,!0)}if(C&&l[6]!==2){let U=l[6]?n:r;for(let K of[-1,1])zt(i,U,Ee([[.24,1.091,1.111],[.61,1.015,1.173],[1.28,.776,1.163],[2.09,.699,1.108]]).map(([at,it,ct])=>[[K*.046,it,at],[K*.015,ct,at]]))}if(T&&(c(r,0,1.558,1.777,1.67,.073,.399,.033),c(_,0,1.543,1.978,.71,.022,.018),l[6]===1))for(let U=0;U<7;U++)c(s,0,1.735,-.061+U*.243,1.39,.046,.083,.012);for(let U of[-1,1]){let K=p[+(U>0)],at=P.map(H=>U<0?H.slice(0,3).reverse():H.slice(-3));zt(i,e,at.slice(A,L+1)),h(n,at.map(H=>H[0]),C?.022:.039,36),h(a,at.map(H=>H[2]),.011,34);for(let H of T?[A,21,L]:[A,L])h(s,at[H],.031);D&&(h(r,[[U*.577,O-.074,X-.14],[U*.535,N-.11,X-.07],[U*.532,N+.02,X]],.042),c(r,U*1.029,N+.042,X-.131,.038,.219,.39,.012));let it=T?1.12:C?.839:.989;u(r,[U*.76,it-.157,-.55],[U*1.065,it,-.69],.028),c(r,U*1.068,it,-.689,.257,.121,.177,.056),c(e,U*1.068,it,-.6,.206,.079,.012,.006),c(K,U*1.068,it,-.781,.15,.012,.01),c(r,U*.963,y+.052,0,.135,.123,1.949,.042),c(a,U*1.033,y+.054,0,.012,.019,1.934),C||c(a,U*.966,T?.887:.749,.472,.043,.047,.207,.017),T&&l[6]!==2&&(h(s,[[U*.673,1.569,-.29],[U*.673,1.694,-.05],[U*.673,1.707,1.223],[U*.673,1.545,1.612]],.034),l[6]===1&&c(r,U*.674,1.789,.653,.052,.136,1.59,.017));let ct=T?.753:C?.401:.695;f(U,x,o,[[0,y+.043,ct],[.38,y+.053,ct],[.777,y+.071,ct-.014],[.865,y+.156,ct-.062]],.026);for(let H=0;H<4;H++)g(U,x,s,[[0,y+.069+H*.039],[.311,y+.069+H*.039],[.628,y+.084+H*.036]],.01,.042);if(b){for(let H of[.515,.745])for(let[st,vt,It]of[[.112,a,.054],[.093,o,.062],[.081,v,.07]]){let bt=d(H,x);u(vt,[U*H,.548,bt-.036],[U*H,.548,bt-It],st,28)}for(let H=0;H<5;H++)c(r,U*.415,.864+H*.003,-1.52+H*.082,.353,.021,.049,.008);if(U===1)for(let H=0;H<6;H++)c(r,0,1.324-H*.054,.849+H*.16,1.429,.028,.103,.013).rotation.x=.312}else for(let H of[ct-.044,ct-.113])g(U,x,v,[[.407,H-.051],[.599,H-.024],[.751,H-.011],[.814,H]],.014,.065);if(g(U,x,K,[[.707,ct-.157],[.812,ct-.137]],.014,.059),f(U,m,o,[[0,y+.009,O-.079],[.448,y+.024,O-.081],[.839,y+.053,O-.113],[.922,y+.19,O-.157]],.039),b){for(let H of[.415,.577,.739])g(U,m,a,[[H,.55],[H+.058,.801]],.058,.061),g(U,m,_,[[H,.556],[H+.058,.795]],.046,.089);g(U,m,a,[[0,.449],[.52,.447],[.865,.43]],.018,.066)}else if(T)h(_,[[U*.803,1.43,1.899],[U*.844,1.148,2.089],[U*.854,.897,2.227],[U*.732,.813,2.259],[U*.325,.79,2.301]],.036),g(U,m,_,[[.39,.719],[.753,.741],[.836,.797]],.016,.084),c(o,U*.99,.265,1.802,.246,.305,.053),c(a,U*.839,.367,2.213,.175,.108,.135,.023);else{for(let H of[.536,.602])g(U,m,_,[[0,H-.064],[.317,H+.012],[.721,H-.012],[.926,H+.042]],.016,.076);for(let H of[1.083,1.212,1.341,1.47,1.599])c(r,U*.689,.874+.016*Math.sin(H*5),H,.258,.046,.079,.016);f(U,x,s,[[.107,.166,.288],[.263,.159,.349],[.361,.172,.302]],.053)}g(U,m,K,[[.671,O-.447],[.824,O-.421]],.014,.076);for(let H of[.331,.46,.549])c(r,H*U,y+.076,m-.035,.024,.178,.25,.01).rotation.x=-.24;let[Mt,Rt,Yt]=S.optics.pipe;for(let[H,st,vt]of[[a,.084,.005],[o,.071,.01]])u(H,[U*Mt,Rt,Yt-.225],[U*Mt,Rt,Yt+vt],st,24)}}var ch={...Tc,1:{base:.176,track:.939,radius:.35,axles:[-1.276,1.244],flare:[1.07,1.074],body:[[-2.084,.914,.667,.673],[-1.981,.981,.727,.759],[-1.674,1.035,.824,.893],[-1.282,1.048,.889,.955],[-1.04,1.022,.934,.933],[-.86,.97,.948,.927],[-.476,.942,.923,.918],[.451,.951,.921,.939],[.896,1.006,.953,.965],[1.244,1.058,.985,.996],[1.645,1.039,1.013,.98],[1.973,.967,1.061,.951]],optics:{head:[.734,.663,-2.062,.91,.29],tail:[.807,.976,1.941,.46,.94],pipe:[.099,.304,2.09,.49,.46]}},2:{base:.112,track:.988,radius:.366,axles:[-1.414,1.395],flare:[1.116,1.127],body:[[-2.438,.652,.298,.357],[-2.297,.922,.397,.514],[-2.019,1.055,.518,.728],[-1.691,1.081,.561,.846],[-1.413,1.074,.573,.896],[-1.104,1.027,.58,.839],[-.633,.942,.618,.714],[.125,.931,.622,.658],[.57,.968,.664,.708],[1.052,1.058,.705,.852],[1.398,1.107,.734,.961],[1.82,1.103,.73,.919],[2.249,1.05,.755,.846],[2.423,.954,.786,.782]],optics:{head:[.71,.515,-2.265,.823,.271],tail:[.552,.67,2.453,1.35,.329],pipe:[.11,.483,2.556,.51,.46]}},3:{base:.143,track:.947,radius:.354,axles:[-1.359,1.324],flare:[1.075,1.09],body:[[-2.224,.821,.535,.535],[-2.117,.953,.592,.636],[-1.867,1.012,.676,.786],[-1.407,1.048,.738,.89],[-1.06,1.007,.782,.838],[-.868,.975,.802,.807],[-.571,.966,.801,.802],[.151,.946,.817,.831],[.688,.992,.855,.889],[.888,1.026,.868,.92],[1.323,1.066,.87,.961],[1.74,1.034,.849,.899],[2.021,.985,.851,.854],[2.172,.896,.875,.811]],optics:{head:[.772,.561,-2.207,.984,.281],tail:[.674,.688,2.189,.818,.331],pipe:[.708,.267,2.249,.611,.45]}}},ho=[-1,1];function Fx({body:i,glass:t,lip:e,trim:n,enamel:s,line:r,index:o,b:a,black:l,kit:c}){let h=o===1,p=Ee(h?[[-1.076,.834,.87,.925,.741],[-.813,.872,.865,1.073,.749],[-.333,.879,.875,1.406,.727],[-.114,.879,.876,1.487,.728],[.532,.875,.88,1.521,.729],[1.16,.88,.913,1.51,.736],[1.491,.885,.92,1.469,.756],[1.701,.873,.94,1.316,.785],[1.879,.837,.95,1.026,.779]]:[[-1.36,.37,.51,.586,.23],[-1.085,.572,.538,.755,.406],[-.677,.699,.547,.987,.484],[-.222,.748,.55,1.137,.501],[.193,.716,.565,1.154,.482],[.635,.64,.6,1.077,.446],[1.17,.479,.623,.884,.353],[1.854,.302,.656,.725,.213]],6).map(([d,y,_,v,M])=>{let S=d<-.23?.226:d>.678?-.113:0;return _i([[0,v],[M*.45,v-.009],[M*.805,v-.028],[M,v-.061],[M+.039,v-.108],[y-.054,_+(v-_)*.466],[y,_]].map(([T,C])=>[T,C,d+S*T*T]))}),f=h?15:19,g=h?36:30;zt(i,t,p.slice(0,f+1)),zt(i,t,p.slice(g)),zt(i,e,p.slice(f,g+1).map(d=>d.slice(3,-3)));for(let d of ho){let y=p.map(_=>d===1?_.slice(-4):_.slice(0,4).reverse());if(zt(i,t,y.slice(f,g+1)),r(e,y.slice(f,g+1).map(_=>_[0]),.021),r(n,[y[2][3],y[7][2],y[11][1],y[f][0]],h?.036:.019),zt(i,s,y.slice(g).map(_=>_.map(([v,M,S])=>[v+d*.008,M+.008,S+.006]))),h)r(n,y[25],.042),r(s,y[34],.045),zt(i,s,y.slice(34,g+1).map(_=>_.map(([v,M,S])=>[v+d*.007,M+.004,S])));else{let _=Ee([[.44,.453,1.044,.038],[.792,.512,.973,.121],[1.16,.526,.894,.154],[1.491,.621,.844,.117],[1.81,.743,.821,.031]]);zt(i,s,_.map(([v,M,S,T])=>[[d*(M-T),.676,v],[d*(M-.42*T),S-.012,v],[d*M,S,v],[d*(M+T),S-.029,v],[d*(M+1.23*T),.689,v]]))}}let x=h?.11:.196,m=h?1.512:1.15;if(!h||c[6]!==1){let d=Ee([[-.291,.19,.042],[-.244,.218,.083],[-.186,.225,.096],[.142,.172,.043],[.291,.084,.002]],5).map(([y,_,v])=>_i([[0,m+v,y+x],[_*.862,m+v-.01,y+x],[_,m+v*.39,y+x],[_,m-.037,y+x]]));zt(i,h&&c[6]===2?s:e,d,!0),a(l,0,m+.024,x-.3,.348,.059,.022,.011)}}function Bx({body:i,b:t,line:e,tube:n,mat:s,kit:r,black:o,trim:a,lip:l,enamel:c,chrome:h}){let u=s([11889975,3813421,14340540][r[6]||0],.61,.033),p=s([14789738,12297880,10774847][r[6]||0],.44,.12),f=s(5538192,.091,.18);Object.assign(f,{transparent:!0,opacity:.252,depthWrite:!1});let g=Array.from({length:21},(m,d)=>{let y=(d-10)/10;return[[y*.852,.792,-.872+.154*y*y],[y*.801,1.02-.027*y*y,-.626+.089*y*y],[y*.745,1.247-.048*y*y,-.375+.064*y*y]]});zt(i,f,g),e(l,g.map(m=>m[2]),.023,24),e(a,g.map(m=>m[0]),.034,24),t(o,0,.662,-.663,1.556,.252,.359,.105),t(a,0,.583,.012,.185,.216,1.3,.071),t(o,0,.503,.671,1.608,.634,.212,.094);for(let m of ho){e(a,g[m<0?0:20],.028);let d=m*.406;t(o,d,.436,.018,.651,.13,.904,.062),t(u,d,.574,.103,.574,.153,.622,.072),t(u,d,.807,.371,.568,.597,.186,.092).rotation.x=.178,t(u,d,1.119,.434,.334,.277,.191,.084).rotation.x=.121;for(let v of ho){e(u,[[d+v*.252,.621,.192],[d+v*.244,.817,.223],[d+v*.223,1.013,.292],[d+v*.115,1.082,.359]],.055),e(p,[[d+v*.195,.603,.215],[d+v*.19,.812,.236],[d+v*.178,1.013,.288],[d+v*.135,1.064,.321]],.006);for(let M=0;M<5;M++){let S=.73+M*.064;n(p,[d-.149*v,S-.057,.27+(S-.86)*.178],[d+.149*v,S+.057,.27+(S-.746)*.178],.0032,5)}}let y=Array.from({length:17},(v,M)=>[d+.226*Math.cos(M*Math.PI/16),.976+.363*Math.sin(M*Math.PI/16),.676]);e(h,[[d+.226,.749,.676],...y,[d-.226,.749,.676]],.04,28);let _=Ee([[.654,.234,1.073],[.737,.269,1.112],[.938,.287,1.043],[1.235,.244,.962],[1.588,.166,.869],[1.699,.109,.826]],6);zt(i,c,_.map(([v,M,S])=>_i([[0,S,v],[M*.461,S-.028,v],[M*.843,S-.088,v],[M,.768,v]]).map(([T,C,b])=>[d+T,C,b])),!0)}let x=Zt(i,new We(.163,.019,7,32),l,.401,.871,-.345);x.rotation.x=-.287,n(a,[.401,.817,-.605],[.401,.871,-.345],.05);for(let m=0;m<3;m++){let d=m*Math.PI*2/3;n(h,[.401,.871,-.345],[.401+.16*Math.cos(d),.871+.152*Math.sin(d),-.345-.048*Math.sin(d)],.011)}}function Ox({index:i,kit:t,body:e,rear:n,lip:s,trim:r,enamel:o,line:a,b:l}){let c=t[2],h=i===1,u=i===2;if(i===3&&!c)return;let p=c!==1,f=p?(h?1.569:u?1.061:1.095)+(c===2?.06:0):h?1.058:u?.787:.875,g=n-(h&&p?.188:.139);if(p)for(let x of ho)a(s,h?[[x*.488,1.339,1.391],[x*.506,1.505,1.551],[x*.521,f+.026,g]]:[[x*.613,.689,g-.076],[x*.551,f-.121,g-.012],[x*.518,f+.021,g]],.035),(!u||c)&&(l(r,x*.997,f+.029,g,.039,c===3?.228:.155,.418,.019).rotation.x=-.137);for(let x=0;x<(c===3?2:1);x++){let m=Array.from({length:29},(d,y)=>{let _=(y-14)*(p?1:.871)/14,v=f+.109*x+(u?-.054*_**4:.024*_*_),M=g-.101*_*_;return[[_,v,M-.171],[_,v+.025,M-.119],[_,v+.048,M+.102],[_,v+.044,M+.147],[_,v+.016,M+.151],[_,v-.009,M-.124],[_,v,M-.171]]});zt(e,u&&!c?o:s,m,!0)}}function od(i){if(Tc[i.index])return rd(i);let{index:t,kit:e,body:n,trim:s,black:r,chrome:o,enamel:a,glass:l,lip:c,lamps:h,mat:u,b:p,tube:f,line:g,base:x}=i,m=t===1,d=t===2,y=u(m?15857919:d?[16761379,14740477,15882786][e[6]||0]:12883816,.259,.47),_={...i,accent:y};t===3?Bx(_):Fx(_),Ox(_);for(let v of ho){let M=h[+(v>0)],S=m?1.061:d?.934:.945,T=m?-.564:d?-.702:-.596,C=d?.936:1.063;f(c,[v*(d?.812:.836),d?.702:S-.119,T+.07],[v*C,S,T],d?.022:.033),p(m||d?c:a,v*C,S,T,.231,.114,.168,.057),p(l,v*C,S,T+.084,.188,.077,.012,.006),p(M,v*C,S-.014,T-.084,.153,.014,.009);let b=Ee([[-.995,.998,.022],[-.782,1.036,.003],[-.03,1.006,.011],[.611,1.02,.015],[.972,1.071,.098]]);zt(n,c,b.map(([w,P,A])=>[[v*(P-.147),x+.088+A,w],[v*P,x+.044+A,w],[v*P,x-.012+A,w],[v*(P-.109),x-.01,w]])),g(m?s:y,b.map(([w,P,A])=>[v*P,x+.021+A,w]),d?.008:.013),m?zx(_,v,M):d?kx(_,v,M):Vx(_,v,M)}}function zx({body:i,b:t,tube:e,line:n,facet:s,trace:r,front:o,rear:a,zAt:l,kit:c,trim:h,lip:u,black:p,chrome:f,led:g,red:x,enamel:m,accent:d,axles:y},_,v){s(_,o,p,[[0,.186,.509],[.349,.187,.502],[.508,.197,.389],[.573,.242,.269]],.032);for(let T=0;T<4;T++)for(let C=0;C<8;C++){let b=(C+.52*(T%2))*.068,w=.223+T*.077;if(b>.462-T*.032||!C&&_<0&&!(T%2))continue;let P=Zt(i,new We(.038,.0035,3,6),u,b*_,w,l(b,o)-.04);P.rotation.z=Math.PI/6}s(_,o,h,[[.558,.34,.384],[.65,.218,.512],[.828,.216,.519],[.904,.291,.442]],.029);let M=l(.732,o);for(let[T,C,b]of[[u,.136,.052],[f,.113,.063],[g,.091,.069]])e(T,[_*.732,.373,M-.018],[_*.732,.373,M-b],C,24);for(let T=-2;T<=2;T++)t(f,_*.732+T*.032,.373,M-.07,.008,.149,.006);s(_,o,p,[[.38,.589,.594],[.508,.577,.642],[.787,.592,.689],[.905,.668,.703]],.034),r(_,o,g,[[.414,.592],[.622,.609],[.766,.623],[.843,.676]],.014,.055),r(_,o,v,[[.772,.611],[.815,.621],[.886,.684]],.012,.056);for(let T of y)t(p,_*.948,.235,T+.466,.291,.326,.042,.02).rotation.x=-.081;c[1]||zt(i,d,Ee([[.853,1.035,.631,.665],[1.029,1.062,.831,.889],[1.239,1.073,.907,.954],[1.462,1.069,.859,.906],[1.609,1.055,.768,.781]],6).map(([T,C,b,w])=>[[_*C,b,T],[_*(C-.012),w,T]]));for(let T of[.451,.622])t(p,_*.944,T,-.626,.049,.102,.257,.018).rotation.x=-.21;t(u,_*.941,.834,.487,.036,.044,.187,.016);let S=[[_*.715,1.413,1.523],[_*.798,1.178,1.776],[_*.855,1.009,1.884],[_*.789,.879,1.94],[_*.805,.661,1.94]];n(p,S,.071),n(x,S.map(([T,C,b])=>[T+_*.021,C,b+.064]),.028),n(v,[[_*.759,.623,1.937],[_*.821,.623,1.937]],.018),s(_,a,u,[[0,.169,.49],[.443,.17,.483],[.619,.174,.411],[.88,.221,.377],[.94,.239,.257]],.038),r(_,a,f,[[0,.472],[.476,.456],[.669,.337],[.869,.327]],.011,.06);for(let T of[.293,.434,.569])t(h,_*T,.23,2.012,.03,.174,.179,.009).rotation.x=-.27;_===1&&(n(h,[[-.063,1.112,1.854],[.09,1.132,1.855],[.508,1.124,1.847]],.016),e(p,[-.064,1.103,1.83],[-.064,1.103,1.879],.033)),lh(i,.094*_,.311,2.067,.076,1,f,p)}function kx({body:i,rows:t,b:e,line:n,facet:s,trace:r,front:o,rear:a,chrome:l,lip:c,black:h,trim:u,led:p,red:f,enamel:g,accent:x},m,d){function y(M,S,T){let C=Math.floor(M),b=Math.floor(S),w=S-b,P=(U,K)=>t[U][16+K],A=U=>P(U,b).map((K,at)=>K+(P(U,b+1)[at]-K)*w),L=A(C),O=A(C+1),[D,N,X]=L.map((U,K)=>U+(O[K]-U)*(M-C));return[m*D,N+T,X-T*.55]}let _=Ee([[3,4.66,4.68],[5,4.231,6.301],[9,4.457,7.331],[12,4.942,7.293],[15,5.461,6.91],[17,6.313,6.341]],3);zt(i,h,_.map(([M,S,T])=>Array.from({length:9},(C,b)=>y(M,S+(T-S)*b/8,.01))));for(let M=0;M<3;M++)n(p,Array.from({length:9},(S,T)=>y(6+M*2.2+T*.561,4.58+M*.545+T*.095,.022)),.014);n(d,[y(10,7.2,.021),y(12,7.1,.021),y(14,6.921,.021)],.009),s(m,o,h,[[0,.119,.267],[.359,.112,.286],[.57,.115,.32],[.648,.171,.285]],.04),zt(i,h,Ee([[.54,.126,.257,-2.447],[.756,.119,.332,-2.363],[.926,.163,.308,-2.224],[1.034,.227,.234,-2.049]],5).map(([M,S,T,C])=>[[m*M,S,C],[m*M,T,C+.042]]));for(let M=0;M<4;M++){let S=-1.642+M*.074;e(u,m*.884,.859+.012*M,S,.168,.019,.041,.008).rotation.x=-.147}let v=Ee([[.128,.935,.294,.312],[.402,.966,.252,.411],[.678,1.011,.239,.608],[.891,1.066,.315,.701],[.995,1.093,.446,.65],[1.018,1.096,.548,.579]],5);zt(i,h,v.map(([M,S,T,C])=>[[m*(S-.006),T,M],[m*(S+.002),C,M]])),n(g,v.map(([M,S,T,C])=>[m*(S+.005),C,M]),.018),zt(i,g,Ee([[-.731,.942,.208,.222],[-.051,.933,.198,.267],[.328,.957,.195,.271],[.604,1.012,.192,.26],[.89,1.066,.317,.362]],4).map(([M,S,T,C])=>[[m*(S-.099),T,M],[m*S,T,M],[m*(S+.006),C,M],[m*(S-.091),C+.027,M]])),s(m,a,h,[[0,.113,.745],[.605,.116,.751],[.806,.157,.742],[.95,.262,.713],[.992,.609,.676]],.036),r(m,a,f,[[0,.588],[.228,.651],[.549,.669],[.856,.682],[.947,.706]],.013,.063),r(m,a,d,[[.742,.592],[.909,.615]],.013,.062),r(m,a,c,[[0,.342],[.451,.336],[.731,.294],[.915,.129]],.026,.129);for(let M of[.212,.483,.736])e(u,m*M,.203,2.419,.037,.258,.319,.015).rotation.x=-.221;n(x,[[m*.139,.111,-2.513],[m*.564,.109,-2.428],[m*.848,.132,-2.208]],.007),lh(i,.111*m,.481,2.513,.093,1,l,h)}function lh(i,t,e,n,s,r,o,a){let l=Zt(i,new qn(s,s,.171,28,1,!0),o,t,e,n-.085);l.rotation.x=Math.PI/2,l.scale.x=r;let c=Zt(i,new qn(s*.903,s*.91,.142,28),a,t,e,n-.08);c.rotation.x=Math.PI/2,c.scale.x=r;let h=Zt(i,new We(s,.007,6,32),o,t,e,n);h.scale.x=r}function Vx({body:i,b:t,line:e,facet:n,trace:s,front:r,rear:o,zAt:a,black:l,lip:c,led:h,red:u,enamel:p,accent:f},g,x){let m=Ee([[.356,.503,-2.218,.003],[.554,.522,-2.194,.049],[.798,.557,-2.148,.078],[.883,.596,-2.11,.072],[.948,.667,-2.023,.003]],5);zt(i,l,m.map(([y,_,v,M])=>[[g*y,_-M*.497,v],[g*y,_,v-.012],[g*y,_+M,v+.048]])),e(h,m.map(([y,_,v,M])=>[g*y,_-M*.283,v-.014]),.013,23),e(x,[[g*.794,.604,-2.122],[g*.886,.645,-2.082]],.011),n(g,r,l,[[0,.133,.309],[.431,.141,.302],[.597,.146,.228],[.667,.156,.171]],.033);for(let y=0;y<4;y++)s(g,r,c,[[0,.174+y*.032],[.214,.174+y*.032],[.56-y*.037,.174+y*.032]],.006,.044);n(g,r,l,[[.751,.359,.392],[.816,.208,.444],[.884,.182,.433],[.919,.215,.299]],.023);let d=Ee([[-.862,1.031,.463,.536],[-.784,1.014,.303,.649],[-.638,.988,.246,.688],[-.541,.974,.374,.684],[-.464,.961,.661,.682]]);zt(i,c,d.map(([y,_,v,M])=>[[g*_,v,y],[g*_,M,y]])),e(p,[[g*.996,.72,-.808],[g*.958,.704,-.476],[g*.944,.707,.029],[g*.98,.763,.703]],.018),n(g,o,l,[[.351,.653,.666],[.502,.591,.759],[.721,.6,.77],[.893,.646,.742],[.936,.701,.722]],.031);for(let y of[.556,.774]){let _=Zt(i,new We(.065,.011,7,32),u,g*y,.682,a(y,o)+.061);_.scale.set(1.441,.79,1),_.rotation.y=g*.169}s(g,o,x,[[.578,.565],[.794,.581]],.011,.046),n(g,o,c,[[0,.119,.387],[.434,.121,.389],[.729,.124,.382],[.884,.196,.306],[.912,.23,.257]],.036);for(let y of[.171,.359])t(l,g*y,.207,2.19,.038,.182,.236,.012).rotation.x=-.281;lh(i,.702*g,.259,2.158,.069,1.64,f,l)}var Gx=[[-2.32,.86,.55,.51],[-2.19,.98,.63,.635],[-1.91,1.031,.692,.799],[-1.42,1.069,.754,.898],[-1.14,1.034,.799,.886],[-.88,.989,.846,.86],[-.36,.965,.85,.856],[.36,.98,.896,.905],[.87,1.033,.916,.986],[1.36,1.094,.96,1.036],[1.73,1.07,.979,1.02],[2.04,1.013,.984,.965],[2.22,.942,1.012,.878]],Hx=[[-2.49,.953,1.035,1.01],[-2.35,1.055,1.134,1.115],[-1.67,1.08,1.19,1.196],[-1.12,1.028,1.196,1.184],[-.72,1.013,1.18,1.161],[.76,1.015,1.18,1.18],[1.49,1.098,1.15,1.205],[2.21,1.068,1.15,1.194],[2.43,1.01,1.158,1.17]],Wx=[[-2.435,.59,.31,.32],[-2.31,.877,.381,.463],[-2.08,1.046,.46,.662],[-1.8,1.086,.503,.801],[-1.425,1.093,.538,.863],[-1.03,1.017,.59,.804],[-.52,.935,.64,.697],[.24,.925,.645,.647],[.73,1.023,.652,.782],[1.39,1.131,.677,.94],[1.86,1.112,.715,.912],[2.246,1.012,.767,.802]],Ec=2*Math.PI,$n=[-1,1];function Xx({wheels:i,root:t,index:e,tyre:n,rim:s,disc:r,lip:o,trim:a,kit:l},c,h,u,p){let f=l[5]||0,g=e===1,x=e===2;r.color.set(4475474);let m=new En({color:x?[16758812,13490921,15554856][l[6]||0]:e===3?13206059:h?51137:c?15110449:14096665}),d=g?.248:x?.289:c?.249:.267,y=c?.176:.147,_=new de,v=(C,b,w,P)=>{Zt(_,new We(b,w,6,40),C,P).rotation.y=Math.PI/2},M=(C,b,w,P)=>se(_,C,Ct(w-P/2,0,0),Ct(w+P/2,0,0),b,36),S=[[-y,d],[-y,u-.047],[-y+.012,u-.018],[-y+.036,u-.004],...[-.084,-.025,.034,.093].flatMap(C=>[[C-.007,u],[C-.004,u-.013],[C+.004,u-.013],[C+.007,u]]),[y-.028,u-.006],[y-.006,u-.031],[y+.004,u-.057],[y,d],[y-.018,d-.012]];Zt(_,new qr(S.map(([C,b])=>new Et(b,C)),48),n).rotation.z=-Math.PI/2,v(n,d+.022,.007,y),v(o,d+.046,.003,y+.004),M(a,d,.015,.132),M(r,d*.81,.099,.021),v(s,d,.012,y),v(r,d+.007,.0035,y+.009),v(r,d*.78,.0035,.111),v(o,d*.48,.006,.111),v(n,u-.048,.004,y+.003),v(o,d-.018,.008,y-.009);for(let C=0;C<32;C++){let b=C*Ec/32,w=Math.cos(b),P=Math.sin(b);xt(_,a,.112,w*d*.704,P*d*.704,.005,.012,.012);let A=b+.052;if(xt(_,a,.111,Math.cos(A)*d*.605,Math.sin(A)*d*.605,.006,.011,.011),!c){let L=xt(_,a,.117,w*(u-.003),P*(u-.003),.045,.003,.006);L.rotation.x=b,L.rotation.y=.38}if(c)for(let L of $n){let O=xt(_,n,L*.092,w*(u-.004),P*(u-.004),.162,.029,.054);O.rotation.order="XYZ",O.rotation.x=b,O.rotation.y=L*.19}}x&&(v(m,d+.009,.004,y+.007),M(m,.046,.161,.014),M(o,.031,.171,.015));let T=[g?12:c?8:h?9:5,6,12,7,10][f];for(let C=0;C<T;C++){let b=C*Ec/T;for(let w of f===1||f===3||f===4||!f&&(c||g)?[0]:$n){let P=(D,N,X)=>[X,Math.cos(N)*D,Math.sin(N)*D],A=f===3?.37:f===2?.185:c?.09:.055,L=w?e===3?.017:x?.015:.012:f===3?.033:.022,O=[[.046,b,.12],[.12,b+A*.49+w*.02,y+.012],[d,b+A+w*.186,y]];zt(_,s,O.map(([D,N,X])=>[P(D,N-L/D,X-.018),P(D,N-L/D,X),P(D,N,X+.005),P(D,N+L/D,X),P(D,N+L/D,X-.018)]))}}M(s,.067,.129,.039),M(o,.035,.153,.014);for(let C=0;C<5;C++){let b=C*Ec/5;se(_,r,Ct(.146,.05*Math.cos(b),.05*Math.sin(b)),Ct(.159,.05*Math.cos(b),.05*Math.sin(b)),.008,6)}In(_);for(let C of $n)for(let b of p){let w=ch[e]?.track??(c?.985:h?1.004:.959),P=_.clone();P.scale.x=C,P.position.set(C*w,u,b),P.userData.radius=u,t.add(P),i.push(P),P.userData.brake=xt(t,m,C*(w+.119),u,b+.164,.032,.196,.069,.015)}}function ad(i){let{body:t,index:e,enamel:n,glass:s,trim:r,tyre:o,rim:a,disc:l,lip:c,brass:h,led:u,red:p,mat:f,kit:g}=i,x=e===4,m=e===5,[,,d,,y]=g,_=ch[e],v=_?.body??(x?Hx:m?Wx:Gx),M=v[0][0],S=v.at(-1)[0],T=_?.radius??(x?.451:.359),C=_?.axles??(x?[-1.544,1.513]:[-1.412,1.401]),b=_?.base??(x?.325:m?.12:.148),w=f(395280,.54,.21),P=f(11384515,.21,.72),A=f(m?51914:16739850,.28,.46),L=new le({color:16749583}),O=$n.map(()=>new le({color:4462345})),D=(...B)=>xt(t,...B),N=(...B)=>Gf(t,...B),X=(B,j,et,J,pt=10)=>se(t,B,Ct(...j),Ct(...et),J,pt),U=T+(x?.071:.046),K=(B,j)=>j+((x?.056:.14)*Math.exp(-((j-M)**2)*3)-.126*Math.exp(-((j-S)**2)*3))*B*B,it=Ee(v,9).map(([B,j,et,J])=>{let pt=Math.min(...C.map(Z=>Math.abs(Z-B))),q=pt<=U?T+Math.sqrt(U**2-pt**2):b,nt=Math.max(b,q),lt=Math.max(J,nt+.034),mt=Z=>nt+(lt-nt)*Z,R=Math.exp(-pt*pt*6),E=j+.04*R,V=[[0,et],[j*.26,et-.007],[j*.485,et-.025],[j*.53,et-.019],[j*.61,et+(lt-et)*.24-.014],[j*.722,et+(lt-et)*.79],[j*.84,lt],[j*.905,lt-.009],[j*.96,mt(.925)],[j*.985,mt(.832)],[E,mt(.712)],[E-.008,mt(.66)],[E-.026,mt(.57)],[E-.043,mt(.29)],[E-.029,mt(.17)],[E-.019,nt],[j-.127,nt+.014]];if(e===3&&B>-.875&&B<.786){let Z=Math.min(1,(B+.875)*10,(.786-B)*10);for(let rt=0;rt<=5;rt++)V[rt][1]-=.39*Z;V[5][0]=.754,V[6][0]=.777}return _i(V.map(([Z,rt])=>[Z,rt,K(Z,B)]))});zt(t,n,it);for(let B of[it[0],it.at(-1)]){let j=B.slice(6,-6),et=Math.sign(j[0][2]),J=[0,.09,.21,.49,.73,.89,1].map((pt,q)=>j.map(([nt,lt,mt])=>[nt,lt+(b-lt)*pt,mt+et*[0,.014,.017,.001,.017,.009,0][q]]));zt(t,n,J);for(let pt of $n){let q=pt<0?B.slice(0,7):B.slice(-7).reverse();zt(t,n,[q,q.map(()=>[q.at(-1)[0],b,q.at(-1)[2]])])}}D(w,0,b+.028,0,1.62,.085,e===1?3.81:4.32,.035);let ct=x?f(16118761,.23,.4):m?c:n;if(!_){let j=Ee(x?[[-1.186,.919,1.136,1.206,.88],[-.68,.94,1.12,1.71,.822],[-.553,.945,1.125,1.784,.817],[.33,.944,1.137,1.792,.807],[.669,.937,1.14,1.762,.813],[.762,.928,1.14,1.667,.84],[.791,.923,1.14,1.154,.88]]:m?[[-1.419,.437,.497,.564,.386],[-1.127,.567,.509,.701,.485],[-.68,.674,.545,.949,.532],[-.294,.706,.575,1.092,.537],[.18,.677,.57,1.119,.509],[.54,.602,.598,1.05,.449],[1.19,.407,.63,.796,.328],[1.58,.286,.65,.709,.26]]:[[-1.124,.805,.745,.807,.71],[-.942,.871,.753,.929,.735],[-.407,.87,.761,1.245,.679],[-.184,.861,.761,1.305,.668],[.232,.872,.78,1.337,.668],[.571,.883,.794,1.31,.677],[.911,.882,.829,1.225,.713],[1.38,.841,.882,1.051,.72],[1.742,.802,.903,.954,.725]],6).map(([pt,q,nt,lt,mt])=>{let R=pt<-.27?x?.134:.217:pt>.56?x?-.027:-.227:0,E=lt-nt;return _i([[0,lt],[mt*.47,lt-.008],[mt*.81,lt-.022],[mt*.954,lt-.041],[mt,lt-.057],[mt+.033,lt-.079],[mt+(q-mt)*.57,nt+E*.568],[q-.017,nt+.082],[q,nt]].map(([V,Z])=>[V,Z,pt+R*V*V]))}),et=x?10:m?18:16,J=x?25:m?30:33;zt(t,s,j.slice(0,et+1)),zt(t,ct,j.slice(et,J+1).map(pt=>pt.slice(4,-4))),zt(t,s,j.slice(J));for(let pt of $n){let q=(R,E)=>pt<0?R[E]:R.at(-1-E);zt(t,s,j.slice(et,J+1).map(R=>pt<0?R.slice(0,5):R.slice(-5)));let nt=j.slice(et,J+1).map(R=>q(R,4));N(m?c:n,nt,.022),((R,E,V,Z)=>{let rt=j.slice(R,E+1).map((Q,Nt)=>{let gt=Nt/(E-R)*4,Dt=Math.floor(gt);return Ct(...q(Q,Dt)).lerp(Ct(...q(Q,Dt+1)),gt-Dt).toArray()});N(Z,rt,V)})(x?1:2,et,x?.045:.029,m?c:n);let mt=j.slice(J);if(zt(t,m?c:n,mt.map((R,E)=>[q(R,4),q(R,3),q(R,2),q(R,1),q(R,0)].map(([V,Z,rt],Q)=>[V+pt*.009,Z+.004,rt+Q/4*.012]))),!m){let R=j[x?16:27];N(r,[0,1,2,3,4].map(E=>q(R,E)),x?.041:.022)}}}for(let B of $n){for(let J of C){let pt=(lt,mt)=>Array.from({length:33},(R,E)=>{let V=Math.PI*E/32;return[B*mt,T+(U+lt)*Math.sin(V),J+(U+lt)*Math.cos(V)]}),q=_?_.flare[J<0?0:1]:x?1.162:m?J<0?1.109:1.14:J<0?1.085:1.11;zt(t,w,[pt(.012,.76),pt(0,q-.02)]);let nt=[pt(-.003,q-.027),pt(.012,q),pt(x?.071:.028,q-.008),pt(x?.104:.046,q-.093)];for(let lt of nt){let[mt,,R]=lt[0],E=lt.at(-1);lt.unshift([mt-B*.028,b,R+.036]),lt.push([mt-B*.028,b,E[2]-.036])}if(zt(t,x?r:n,nt),x)for(let lt of[-1,1])D(w,B*1.058,.335,J+lt*.54,.206,.27,.062,.019)}if(_)continue;let j=x?1.258:m?.799:.973,et=x?-.614:m?-.38:-.579;if(X(r,[B*(m?.625:.841),j-.093,et+.046],[B*1.072,j,et],.03),D(r,B*1.1,j,et,.241,.119,.162,.055),D(x?A:m?c:n,B*1.1,j+.032,et-.016,.245,.081,.16,.04),D(s,B*1.1,j+.003,et+.083,.197,.075,.014,.007),D(O[B>0?1:0],B*1.105,j-.008,et-.084,.16,.014,.01),D(c,B*(x?1.055:1.005),b+.039,0,x?.19:.119,.096,x?1.956:2.025,.03),D(m?A:x?l:n,B*(x?1.104:1.058),b+.073,0,.028,.018,1.913,.008),!m)for(let J of x?[-.135,.582]:[.413])D(c,B*(x?1.002:.975),x?1.064:.758,J,.043,.032,.141,.012)}Xx(i,x,m,T,C);let Mt=(B,j,et,J,pt=.018)=>{let q=(lt,mt)=>[B*lt,mt,K(lt,j)+Math.sign(j)*pt],nt=Ee(J,4);zt(t,et,nt.map(([lt,mt,R])=>[q(lt,mt),q(lt,R)]))},Rt=(B,j,et,J,pt,q=.035)=>N(et,J.map(([nt,lt])=>[B*nt,lt,K(nt,j)+Math.sign(j)*q]),pt),Yt={head:x?[.809,.935,-2.486,.89,.32]:m?[.876,.557,-2.141,.71,.31]:[.789,.551,-2.269,.864,.29],tail:x?[.887,.863,2.39,.62,.76]:m?[.729,.653,2.24,1.08,.32]:[.681,.747,2.22,.99,.3],pipe:x?[.799,.333,2.53,.51,.44]:m?[.11,.516,2.37,.51,.47]:[.711,.31,2.277,.73,.47],strength:.31,indicate(B,j){O.forEach((et,J)=>et.color.set(B*$n[J]>.4&&j<.45?16753180:3741459))}};_&&(Object.assign(Yt,_.optics),od({...i,rows:it,black:w,chrome:P,lamps:O,b:D,line:N,tube:X,facet:Mt,trace:Rt,base:b,front:M,rear:S,zAt:K,axles:C}));for(let B of $n){let j=O[B>0?1:0];if(!_){if(x){Mt(B,M,r,[[0,.597,1.046],[.586,.6,1.044],[.721,.718,1.042],[.971,.747,1.024],[1.013,.84,.959]],.036);for(let q=0;q<6;q++)D(c,B*.281,.677+q*.057,-2.538,.569,.025,.027,.008);D(w,.806*B,.89,-2.516,.405,.269,.076,.038),Rt(B,M,u,[[.66,.958],[.795,.971],[.956,.971]],.017,.113),Rt(B,M,u,[[.677,.873],[.731,.819],[.928,.824],[.958,.868]],.016,.116),D(j,.805*B,.763,-2.56,.245,.018,.014),D(r,B*.883,.843,2.36,.213,.591,.096,.044);for(let q=0;q<4;q++)D(p,B*.882,.646+q*.132,2.418,.133,.086,.02,.01);D(j,B*.883,1.116,2.416,.146,.042,.018,.009),D(w,B*.876,1.249,1.543,.124,.126,1.573,.036),X(c,[B*.798,1.235,.913],[B*.798,1.691,.902],.057),X(c,[B*.798,1.691,.902],[B*.798,1.25,1.655],.058);for(let q of[-2.521,2.465])D(w,B*.802,.495,q,.513,.217,.187,.053),Zt(t,new We(.067,.022,8,18),A,B*.574,.454,q+Math.sign(q)*.132);for(let q=0;q<4;q++)D(L,B*(.073+q*.149),1.842,-.686,.115,.065,.035,.014);for(let q=0;q<4;q++)D(c,B*(.395+q*.052),1.178,-1.566,.031,.025,.618,.011);N(A,[[B*.188,1.188,1.034],[B*.188,1.44,1.149],[B*.188,1.464,1.591],[B*.188,1.44,1.964],[B*.188,1.187,2.13]],.024),D(P,B*.188,1.44,1.93,.063,.028,.099,.008),D(r,B*.972,.269,2.041,.274,.295,.049,.014),X(c,[B*.805,1.637,.808],[B*.847,1.191,.803],.054);for(let q=0;q<3;q++)D(c,B*.756,.516+q*.039,-2.621,.251,.021,.023,.01)}else if(m){let q=Ee([[-2.389,.047,.329,.286],[-2.241,.142,.404,.336],[-1.934,.264,.5,.415],[-1.408,.344,.556,.511],[-1.081,.339,.576,.547]],5);zt(t,c,q.map(([R,E,V,Z])=>[[0,V,R],[B*E*.69,V-.005,R],[B*E,Z,R]])),g[1]||N(A,q.map(([R,E,V])=>[B*.94*E,V+.004,R]),.011,20);let nt=Ee([[.731,.446,.531],[.788,.358,.601],[.894,.287,.64],[.973,.286,.563],[1.003,.343,.411]],5);zt(t,w,nt.map(([R,E,V])=>[[B*R,E,-2.284+.41*(R-.761)],[B*R,V,-2.202+.36*(R-.761)]]));for(let R=0;R<3;R++){let E=-2.235+R*.015;D(u,B*.867,.454+R*.078,E,.154,.022,.021,.01)}D(j,B*.871,.406,-2.247,.134,.014,.022),Mt(B,M,w,[[0,.122,.267],[.226,.116,.26],[.517,.147,.217],[.563,.192,.201]]);let lt=Ee([[.506,.155,.183],[.751,.123,.296],[.947,.142,.313],[1.036,.182,.227]],4);zt(t,w,lt.map(([R,E,V])=>[[B*R,E,-2.444+.498*(R-.49)],[B*R,V,-2.388+.461*(R-.49)]])),N(c,[[B*.5,.134,-2.421],[B*.824,.126,-2.292],[B*1.042,.165,-2.186],[B*1.079,.254,-1.961]],.036),N(A,[[0,.107,-2.487],[B*.642,.114,-2.413],[B*1.056,.119,-2.218],[B*1.091,.185,-1.844]],.013);for(let R=0;R<5;R++)D(c,B*.875,.871-R*.009,-1.433+R*.069,.212,.021,.034,.008);let mt=Ee([[-.51,.935,.24,.258],[.014,.974,.208,.432],[.591,1.039,.205,.675],[.866,1.077,.26,.731],[.969,1.09,.361,.588]],4);zt(t,w,mt.map(([R,E,V,Z])=>[[B*E,V,R],[B*(E+.019),Z,R]])),N(n,mt.map(([R,E,V,Z])=>[B*(E+.019),Z,R]),.029),N(c,[[B*.531,1.041,.294],[B*.615,.921,.864],[B*.728,.864,1.432],[B*.841,.837,1.981]],.047),Mt(B,S,w,[[0,.332,.72],[.413,.314,.701],[.772,.36,.765],[.993,.439,.7],[1.018,.594,.639]],.042);for(let R of[.577,.637])Rt(B,S,p,[[.384,R-.047],[.552,R+.021],[.78,R+.055],[.918,R+.021],[.978,R-.036]],.014,.068);Rt(B,S,j,[[.767,.53],[.883,.512],[.959,.482]],.013,.072);for(let R=0;R<4;R++)D(r,B*(.191+R*.22),.217,2.19,.039,.336,.469,.019).rotation.x=-.16;Rt(B,S,A,[[0,.087],[.473,.087],[.796,.12],[1.03,.306]],.013,.197)}else{Mt(B,M,w,[[.035,.17,.232],[.123,.164,.378],[.272,.167,.448],[.551,.169,.448],[.672,.176,.392],[.714,.192,.253]],.034);for(let nt=0;nt<11;nt++){let lt=.13+nt*.047,mt=.177+Math.sin(nt*.3)*.074;D(c,B*lt,.185+mt/2,K(lt,M)-.041,.011,mt,.016)}for(let nt of[.218,.267,.316,.365])Rt(B,M,c,[[.13,nt],[.368,nt],[.622,nt]],.006,.048);Mt(B,M,r,[[.744,.196,.227],[.812,.205,.366],[.881,.246,.427],[.938,.278,.304]],.019);let q=Ee([[.494,.51,-2.316,.004],[.664,.541,-2.279,.066],[.855,.572,-2.227,.083],[.938,.627,-2.134,.052],[.964,.697,-2.029,.004]],5);zt(t,w,q.map(([nt,lt,mt,R])=>[[B*nt,lt-R*.61,mt],[B*nt,lt,mt-.016],[B*nt,lt+R*.77,mt+.044],[B*nt,lt+R,mt+.093]]));for(let nt of[.718,.826]){let lt=nt<.8?-2.29:-2.259,mt=nt<.8?.557:.58;X(P,[B*nt,mt,lt+.052],[B*nt,mt,lt],.04,16),X(u,[B*nt,mt,lt],[B*nt,mt,lt-.004],.024,16)}N(u,q.map(([nt,lt,mt,R])=>[B*nt,lt-R*.565,mt-.008]),.011),N(j,[[B*.879,.548,-2.23],[B*.938,.598,-2.156],[B*.966,.67,-2.076]],.012),Mt(B,S,r,[[.291,.767,.774],[.535,.692,.796],[.812,.685,.815],[.965,.764,.821],[.981,.799,.806]],.027),Rt(B,S,p,[[.327,.752],[.543,.706],[.804,.705],[.949,.768]],.012,.043);for(let nt=0;nt<3;nt++){let lt=.579+nt*.101;Rt(B,S,p,[[lt,.727],[lt+.032,.75],[lt+.055,.792]],.015,.047)}Rt(B,S,j,[[.704,.656],[.829,.67],[.941,.709]],.012,.049),Mt(B,S,r,[[0,.128,.401],[.321,.128,.425],[.639,.148,.47],[.861,.176,.419],[.938,.219,.311]],.023);for(let nt=0;nt<3;nt++)D(c,B*(.067+nt*.141),.19,2.204,.024,.169,.246,.011).rotation.x=-.22;N(n,[[0,1.007,2.212],[B*.445,1.005,2.187],[B*.733,.975,2.157],[B*.898,.917,2.103]],.022)}let[et,J,pt]=Yt.pipe;for(let[q,nt,lt]of[[P,x?.063:.099,.011],[w,x?.051:.082,.019]]){let mt=X(q,[B*et,J,pt-(m?.289:.175)],[B*et,J,pt-.054+lt],nt,28);mt.scale.x=m||x?1:1.34}}if(y===1)for(let et of[M,S]){let J=et+Math.sign(et)*(x?.195:.102),pt=B*.386,q=b+.124;X(w,[pt,q,et-.15*Math.sign(et)],[pt,q,J],.026),Zt(t,new We(.053,.014,6,18),h,pt,q,J)}if(y===2)for(let et of[.142,.377]){let J=x?.798:m?.303:.392;X(r,[B*et,J,M+.056],[B*et,J,M-.152],.104,20),X(u,[B*et,J,M-.152],[B*et,J,M-.161],.082,20)}if(y===4){for(let et of[-.75,.75])D(c,B*1.039,b+.085,et,.043,.169,.411,.018).rotation.x=et*.33;D(h,B*1.04,b+.009,0,.045,.046,1.913,.015)}if(y===5){let et=b+.108;D(r,B*.651,et,M-.008,.377,.137,.179,.04);for(let J=-1;J<=1;J++)D(u,B*.651+J*.106,et,M-.102,.083,.072,.017,.008)}if(y===3)for(let et=0;et<3;et++)D(c,B*(.977+et*.021),b+.08+et*.072,M+.316,.225,.028,.462,.012).rotation.x=-.165}if(x){D(ct,0,1.759,.069,1.681,.088,1.412,.044),D(r,0,1.828,-.594,1.311,.132,.153,.044),D(w,0,1.175,1.567,1.796,.075,1.528,.018),D(n,0,1.197,2.363,1.786,.098,.149,.032),D(r,0,1.041,2.442,.384,.084,.036,.014),D(p,0,1.687,.789,.398,.036,.051,.016),X(c,[-.806,1.69,.9],[.806,1.69,.9],.056);for(let B=-5;B<=5;B++)D(r,B*.14,1.211,1.57,.048,.037,1.375,.012);X(o,[0,1.207,1.586],[0,1.442,1.586],.437,40),X(a,[0,1.438,1.586],[0,1.448,1.586],.243,32),X(w,[0,1.447,1.586],[0,1.452,1.586],.193,32);for(let B=0;B<32;B++){let j=B*Ec/32;D(o,.417*Math.cos(j),1.333,1.586+.417*Math.sin(j),.075,.225,.048).rotation.y=-j}for(let B of[-2.522,2.436]){D(r,0,.493,B,1.959,.211,.157,.036),D(l,0,.391,B+Math.sign(B)*.067,.859,.209,.086,.031);for(let j=-2;j<=2;j++)D(w,.123*j,.379,B+Math.sign(B)*.114,.067,.087,.019,.007)}}else{for(let B of[M,S]){let j=Array.from({length:37},(et,J)=>{let pt=(J-18)*.056,q=pt*pt,nt=Math.sign(B),lt=B+nt*(.072-q*((m||e===2)&&B<0?.269:.175)-.209*q**6),mt=b-.031+q**3*.046;return[[pt,mt,lt-nt*.325],[pt,mt,lt],[pt,mt+.013,lt+nt*.008],[pt,mt+.045,lt],[pt,mt+.056,lt-nt*.281]]});zt(t,c,j,!0)}if(m){for(let B=0;B<8;B++)D(c,0,.833-B*.012,1.18+B*.117,.846,.038,.087,.016).rotation.x=.196;D(w,0,.263,2.251,1.584,.261,.141,.049)}}if(!_&&(d||m)){let B=d>=2||!d&&m,j=x?1.246:m?.827:1.006,et=j+(B?m?.363:.265:.021),J=S-.148;if(B)for(let pt of $n)N(c,[[pt*.633,j-.165,J+.03],[pt*.587,et-.209,J-.055],[pt*.547,et,J]],.043),D(r,pt*1.04,et+.011,J,.038,d===3?.245:.141,.396,.017).rotation.x=-.1;for(let pt=0;pt<(d===3?2:1);pt++){let q=Array.from({length:21},(nt,lt)=>{let mt=(lt-10)*(B?.105:.088),R=et+.043*mt*mt+.105*pt,E=J-.113*mt*mt;return[[mt,R,E-.156],[mt,R+.022,E-.112],[mt,R+.039,E+.145],[mt,R+.009,E+.158],[mt,R-.017,E-.092],[mt,R,E-.156]]});zt(t,c,q,!0)}}let H=e===2||m,st=H?.32:.462,vt=H?-.538:0,It=[.537,.724,.481,.468,.831,.476,.662,.586,.321][e],bt=K(vt,S)+(H?.088:.037);D(c,vt,It,bt-.038,st+.053,.148,.102,.021),D(P,vt,It,bt+.014,st,.119,.006),D(w,vt,It,bt+.019,st-.012,.106,.006);for(let B=0;B<3;B++)D(B===2?P:h,vt-.102+.026*B,It,bt+.026,.018,.071,.008).rotation.z=-.32;let Qt=["07","24","38","46","55","91","68","32","86"][e],qt=["abcdef","bc","abdeg","abcdg","bcfg","acdfg","acdefg","abc","abcdefg","abcdfg"];for(let B=0;B<2;B++){let j=vt+.004+B*.072;for(let et of qt[Qt[B]]){let J="abcdefg".indexOf(et),pt=J===0||J===3||J===6,q=[0,1,1,0,-1,-1,0][J]*.022,nt=[2,1,-1,-2,-1,1,0][J]*.018;D(u,j+q+nt*.12,It+nt,bt+.026,pt?.05:.012,pt?.011:.036,.005)}}let F=v.at(-1)[2]-.055;D(c,0,F,S+.015,.352,.044,.042,.008);for(let B=-5;B<=5;B++)D(p,B*.029,F,S+.04,.025,.017,.008);return Yt}function cd(i,t,e,n,s=0){let r=n===1&&!s,o=s===1||!s&&[2,3,4,7,8].includes(n),a=r?"vec3(.94,.97,1.)":n===5&&!s?"vec3(.0,.47,.50)":["vec3(.009,.013,.021)","vec3(0.)","vec3(.93,.95,1.)","vec3(1.,.19,.012)","vec3(.014,.69,.86)","vec3(.94,.016,.031)","vec3(.98,.60,.048)","vec3(.96,.94,.84)","vec3(.22,1.,.69)"][s];i.onBeforeCompile=l=>{ir(l,t),l.uniforms.scenery={value:t},l.vertexShader=`varying vec3 chassis;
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
  #include <opaque_fragment>`)},i.customProgramCacheKey=()=>e?"gp-glass":"gp-lacquer-"+n+"-"+s}var hh;function qx(i){if(!hh){let s=function(r,o,a,l,c,h){n.filter="blur("+h+"px)",n.fillStyle="rgba(3,6,13,"+c+")",n.beginPath(),n.roundRect(r-a/2,o-l/2,a,l,a*.21),n.fill()},e=document.createElement("canvas");e.width=256,e.height=512;let n=e.getContext("2d");s(128,256,148,342,.68,13),s(128,256,147,343,.91,4);for(let r of[52,204])for(let o of[149,363])s(r,o,28,46,.99,3);hh=new Ze(e)}let t=new le({map:hh,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2});Zt(i,new De(3.3,6.6),t,0,.033,0).rotation.x=-Math.PI/2}function ld(i,t,e,n=[0,0,0,0,0,0]){let s=new de,r=new de,o=[];s.add(r);let[a,l,,c]=n,h=(A,L=.45,O=.12)=>new En({color:A,roughness:L,metalness:O,side:he}),u=new Zr({color:si[t],roughness:.185,metalness:.55,clearcoat:.96,clearcoatRoughness:.088,side:he}),p=h(595487,.095,.54),f=h(1054241),g=h(921620,.91),x=h([12897493,4277842,14190160,16764231,14409963,7653887,14559302,2023588,16750190,16252159][a],.2,.67),m=h(5727339,.5,.6);cd(u,e,!1,i,l),cd(p,e,!0,i);let d=h(1514529,.26,.49),y=h(14651443,.34,.45),_=new le({color:[15400959,3464191,16757015,13597951,6684606,16742307,16774239][c]}),v=new le({color:16721208});a||x.color.set([7897228,16448250,4539204,13867617,11893057,4542814,12832466,2634561,14733207][i]),i===1&&!a&&(x.metalness=.21);let M=ad({body:r,root:s,wheels:o,index:i,enamel:u,glass:p,trim:f,tyre:g,rim:x,disc:m,lip:d,brass:y,led:_,red:v,mat:h,kit:n}),[S,T,C,b,w]=[[.711,.31,2.247,.095,1.34],[.094,.311,2.07,.074,1],[.111,.481,2.517,.09,1],[.702,.259,2.163,.067,1.64],[.799,.333,2.5,.061,1],[.11,.516,2.34,.095,1],[.693,.301,2.39,.084,1],[.687,.366,2.35,.084,1],[.141,.433,2.49,.084,1]][i];for(let A of[-1,1]){for(let[D,N,X]of[[m,b,0],[d,b*.82,.004]])Zt(r,new We(N,.006,6,32),D,A*S,T,C+X).scale.x=w;let L=[.36,.43,.52,.39,.42,.46,.36,.35,.54][i],O=i===4?.265:.142;for(let D of[L,L+.122]){let N=xt(r,d,A*D,O,C-.395,.026,.109,.66,.01);N.rotation.x=-.13,xt(r,m,A*D,O-.011,C-.068,.028,.088,.013).rotation.x=-.13}}In(r),qx(s),s.traverse(A=>{A.isMesh&&!A.material.transparent&&(A.receiveShadow=!0)});let P=Yx(r,M,_.color);return{root:s,body:r,wheels:o,red:v,lightColor:_.color,glow(A,L,O,D,N=0){P(A,L,N),M.indicate(O,D)}}}var uh;function Yx(i,t,e){if(!uh){let a=document.createElement("canvas");a.width=a.height=96;let l=a.getContext("2d"),c=l.createRadialGradient(48,48,0,48,48,48);for(let[h,u]of[[0,1],[.12,.75],[.34,.28],[.7,.065],[1,0]])c.addColorStop(h,"rgba(255,255,255,"+u+")");l.fillStyle=c,l.fillRect(0,0,96,96),uh=new Ze(a)}let n=(a,l)=>new Ws({map:uh,color:a,opacity:l,transparent:!0,blending:ts,depthWrite:!1}),s=n(e,t.strength),r=n(16717320,.47),o=n(6744831,0);for(let a of[-1,1])for(let[l,c,h,u,p,f]of[[s,...t.head],[r,...t.tail],[o,...t.pipe]]){let g=new Br(l);g.position.set(c*a,h,u),g.scale.set(p,f,1),i.add(g)}return(a,l,c)=>{s.opacity=t.strength+.34*c,r.opacity=a?1:.44+.28*c,o.opacity=l>0?.96:0}}var hs=[126],zi=i=>i%2?1:-1,Zx=[[[350,399],[788,844]],[[430,527],[1086,1160]],[[312,422],[658,802],[1172,1332]],[[539,698],[1190,1341],[1665,1730]]],$x=[[48,217],[938,1102]];function Ac(i,t,e){let n=e?.scene==="span"?$x:Zx[t],s=Math.min(...n.map(([r,o])=>Math.max(r-i,i-o)));return ao.smoothstep(s,-12,29)}function ls(i,t,e){return Ac(i,t,e)*([1.85,3.1,.85,.48][t]+[.66,1.3,.45,.08][t]*Math.sin(i/Xt*Math.round(Xt*.0075)*2*Math.PI))}function hd(i,t,e,n,s){let r=zi(n),o=new Map;function a(h){let u=2*Math.PI*h/Xt,p=ls(h,n,s),f=Ac(h,n,s),g=.68*Math.sin(39*u)+.28*Math.cos(75*u),x=(M,S)=>e(h,r*M,S),m=11.9+g,d=[e(h,-r*8.12,-.06),e(h,-r*7.34,-.016),x(7.34,-.016),x(8.12,-.06),x(m,-.21),x(m+.17,p),x(14,p-.04)],y=us(h,n),_=([6,10,21,0][n]+[3,6,12,0][n]*Math.sin(u*5)+(n===3?.3:2.35)*Math.sin(17*u)+1.1*Math.cos(58*u)+g)*f;for(let M=1;M<=7;M++){let S=.49*Math.sin(117*u+M)+.82*Math.sin(u*39+M*.3),T=[0,.09,.24,.29,.56,.61,.94,1][M];d.push(x(14+M*1.28+S,p-.04+T*_*(y+(1-y)*ao.smoothstep(M,5,7))+S*.5))}let v=d.at(-1).y-e(h).y;for(let M=1;M<=4;M++){let S=v-(v+e(h).y+6)*[0,.17,.52,.79,1][M];d.push(x(22.9+M*1.14+1.04*Math.sin(u*36+M)+g,S+Math.sin(77*u+M)*.92))}if(f<1)for(let M=4;M<d.length;M++){let S=x(8.11+(M-4)*.067,-1.65);S.y=Math.min(S.y,-5.3),d[M].lerp(S,1-f)}return d}function l(h,u,p,f,g,x,m,d,y,_){o.has(h)||o.set(h,{pos:[],uv:[]});let{pos:v,uv:M}=o.get(h);for(let S of[u,p,f,p,g,f])v.push(S.x,S.y,S.z);if(_)for(let S of[u,p,f,p,g,f])M.push(S===u||S===p?x:m,S.y/_+(S===u||S===f?d:y));else M.push(x,d,x,y,m,d,x,y,m,y,m,d)}let c=a(0);for(let h=0;h<Xt;h+=2){let u=a(h+2);for(let p=0;p<c.length-1;p++){if(p===1)continue;let f=p>=6&&n!==3,g=p===4||p>4&&n===3,x=g?"stone":f?n===2?"sandstone":"granite":"ground",m=f?n===2?27:13:g?4:5,d=f?(p-6)*.06:0,y=f?.06:g?.024:.73;l(x,c[p],c[p+1],u[p],u[p+1],h/m,(h+2)/m,d,d+y,f||g?m:0)}c=u}for(let[h,{pos:u,uv:p}]of o){let f=t[h];f.wrapS=f.wrapT=Fs,f.anisotropy=4;let g=new _e;g.setAttribute("position",new ne(u,3)),g.setAttribute("uv",new ne(p,2)),g.computeVertexNormals();let x=new An({map:f,side:he,color:h==="ground"?[12571020,12570013,16759698,7829381][n]:16777215});(h==="granite"||h==="sandstone")&&(x.onBeforeCompile=d=>{d.fragmentShader=d.fragmentShader.replace("#include <map_fragment>",`
        vec2 uvRock=vMapUv;
        float mask=texture2D(map,uvRock*.41+.17).r;
        vec3 fine=texture2D(map,uvRock*1.13+mask*.09).rgb;
        vec3 coarse=texture2D(map,uvRock*vec2(-.61,.74)+.28).rgb;
        diffuseColor.rgb*=mix(fine,coarse,clamp(mask*2.4,.07,.77))*(.81+mask*.84);
        `)});let m=Zt(i,g,x);m.castShadow=m.receiveShadow=!0}}var ud=[[44,72,156,246,275,463,567,681,758,889,981,1035,1144],[56,135,265,365,565,736,853,989,1197,1366],[51,82,284,447,537,851,955,1067,1126,1390,1552],[36,64,92,163,261,291,321,373,456,739,817,868,928,958,1037,1138,1164,1368,1440,1470,1543,1631,1755]];function us(i,t){let e=Math.min(...ud[t].map(n=>Math.min(Math.abs(i-n),Xt-Math.abs(i-n))));return ao.smoothstep(e,10,24)}function fd(i,t,e,n,s,r,o){let a=s(2303788),l=s(5847080),c=s(15722452),h=d=>new le({color:d,side:he}),u=h(16186111),p=h(16762232),f=[],g=r[["villa","lodge","workshop","warehouse"][e]];g.anisotropy=8;function x(d,y,_,v,M,S=e){let T=new de;T.position.copy(d),T.rotation.y=y,T.updateMatrix();let C=new wn(_,v,M);C.translate(0,v/2,0),C.applyMatrix4(T.matrix),f.push(C);let b=[s(10044712),s(5328716),s(7879463),a][S];if(xt(T,s(7234392),0,-1.36,0,_+.3,2.76,M+.32),xt(T,a,0,v,0,_+.53,.26,M+.72),S<2){let A=S===1?.46:.22,L=_/2*Math.tan(A),O=new _e().setFromPoints([Ct(-_/2,v,0),Ct(0,v+L,0),Ct(_/2,v,0)]);O.computeVertexNormals();for(let D of[-1,1])Zt(T,O.clone(),S?l:c,0,0,D*M/2),xt(T,b,D*_*.25,v+L*.5,0,(_*.5+1.2)/Math.cos(A),.32,M+1.5).rotation.z=-D*A,xt(T,S?l:c,D*_*.25,v+L*.5,M/2+.76,(_*.5+1.2)/Math.cos(A),.22,.16).rotation.z=-D*A;xt(T,s(7955541),-_*.29,v+L*.5,0,.92,L+1.6,.93)}let w=S===2?v*.68:v*.49,P=[c,l,a,a][S];xt(T,P,0,w,M/2+.56,_+.6,.21,1.43);for(let A=0;A<=4;A++){let L=(A/4-.5)*_;xt(T,P,L,w/2,M/2+1,.18,w,.18),S===3&&xt(T,p,L,w*.69,M/2+1.12,.21,.47,.16)}if(S<2){for(let A=-9;A<=9;A++)xt(T,P,_*A/19,w+.52,M/2+1.21,.069,1.01,.07);for(let A=-1;A<=1;A++){let L=xt(T,S===0?c:l,A*_*.329,v*.88,M/2+.51,_*.276,.11,1.08);L.rotation.x=.23}}else for(let A=-2;A<=2;A++)xt(T,S===3?p:a,A*_*.219,w-.25,M/2+1.17,1.28,.072,.32);if(S<2)for(let A of[.41,.97])xt(T,a,0,w+A,M/2+1.23,_,.063,.07);S===3&&xt(T,p,0,v-.27,M/2+.1,_,.072,.1),Hf(T,S,_,v,M,w,s,p,u,o);for(let A of[...T.children])A.applyMatrix4(T.matrix),t.add(A)}for(let d of ud[e]){if(cs(o,d,12))continue;let y=zi(e),_=n(d,-y).sub(n(d)),v=n(d,y*(18.25+Math.cos(d)*.68),ls(d,e,o)-.13);if(x(v,Math.atan2(_.x,_.z),[17,13,20,21][e]+2*Math.sin(d),[8,7,6,10][e]+Math.sin(d*3),8.5+Math.sin(d*1.6)),d%3!==0){let M=n(d+3,y*23,ls(d,e,o)+[3.7,3,1,6.7][e]);x(M,Math.atan2(_.x,_.z)+.16*Math.cos(d),[13,10,12,15][e],e===3?10+5*Math.sin(d):4.9,6.6)}}if(e===0&&o?.biome==null)for(let d of hs){let y=n(d-7,34,.33);x(y,d*.31,7.2,3.9,5)}let m=Zt(i,Mc(f),e===3?new le({map:g}):new An({map:g,emissive:2369322,emissiveMap:g}));if(m.castShadow=m.receiveShadow=!0,o?.biome!=null&&sd(t,o.scene,n,s),e===1&&o?.biome==null){let d=[];for(let y of[115,365,739,1015,1355]){let _=n(y-27,-39,14),v=n(y+11,14,22);for(let M of[_,v])se(t,a,Ct(M.x,-5,M.z),M,.41,8,.23),xt(t,a,M.x,M.y,M.z,1,1,5);for(let M of[-2,2]){let S=_.clone().add(Ct(0,0,M)),T=v.clone().add(Ct(0,0,M));se(t,a,S,T,.048,5),d.push({at:C=>S.clone().lerp(T,C),heading:Math.atan2(S.z-T.z,T.x-S.x)})}}wc(t,d,s)}if(e===3){let d=s(5265510),y=[];for(let T=0;T<Xt;T+=20){if(cs(o,T))continue;let C=T%40===0,b=C?-7.99:8.14,w=n(T,b,-.23),P=n(T,b,C?9.3:5.2);se(t,d,w,P,.126,8,.081),y.push([P,C]);let A=new de;A.position.copy(P);let L=n(T-1).sub(n(T));if(A.rotation.y=Math.atan2(L.x,L.z)+(C?.63:-.8),A.rotation.x=.37,C){xt(A,a,0,0,0,1.96,1.23,.19);for(let O=-2;O<3;O++)for(let D=-1;D<2;D++)xt(A,u,O*.38,D*.39,.109,.315,.323,.06)}else xt(A,d,0,0,0,.62,.14,.59),xt(A,p,0,-.3,0,.39,.57,.38);A.updateMatrix();for(let O of[...A.children])O.applyMatrix4(A.matrix),t.add(O)}let _=new Ye({transparent:!0,depthWrite:!1,blending:ts,vertexShader:`varying vec2 offset;varying vec3 tint;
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
      }`}),v=new xn(new De,_,y.length);y.forEach(([T,C],b)=>{v.setMatrixAt(b,new re().makeScale(C?9:5,1,1).setPosition(T)),v.setColorAt(b,new Ft(C?13098239:16759915))}),i.add(v);let M=n(162,0,12),S=(T,C,b=0)=>M.clone().add(Ct(T,C,b));xt(t,d,...M.toArray(),527,2,12);for(let T of[-5.7,5.7]){se(t,u,S(-263,1,T),S(263,1,T),.13);for(let C of[-72,52,180,-199]){let b=S(C,39,T*.28);se(t,c,S(C,0,T),b,1.71,8,.74),se(t,u,S(C,0,T+Math.sign(T)*1.47),b,.19,6),se(t,d,S(C,-31,T),S(C,-.75,T),2.12);for(let w=1;w<=8;w++)for(let P of[-1,1])se(t,u,S(C,21+2*w,T*.33),S(C+P*(7+7*w),1,T),.086,4)}}}}function dd(i,t,e,n,s,r){let o=[],a=[],l=[],c=Ct(0,1,0),h=zi(n),u=17475+n,p=()=>(u=Math.imul(1664525,u)+1013904223>>>0)/4294967296,f=(b,w)=>b+p()*(w-b);function g(b,w,P,A,L){b.push([new re().compose(w,A,P),L])}let x=b=>new rn().setFromAxisAngle(c,b);function m(b,w,P){let A=w.clone().sub(b);g(o,b.clone().lerp(w,.5),Ct(P,A.length()+.04,P),new rn().setFromUnitVectors(c,A.normalize()),new Ft(5849397).multiplyScalar(f(.69,1.35)))}function d(b,w,P,A,L){for(let O of[A,A+1.571])g(a,b,Ct(w,P,1),x(O),L)}function y(b,w,P,A){let L=e(b,w,P),O=e(b,0,P).sub(L).normalize(),D=(X,U=0)=>L.clone().addScaledVector(O,U).addScaledVector(c,X*A),N=new Ft([13886127,13885899,16766110,10060904][n]).multiplyScalar(f(.58,1.08));if(n===1)m(L,D(.91),.02*A),d(D(.5),A*.57,A,p()*3,N);else{let X=D(.26,.48);m(L,X,.037*A);for(let U=0;U<5;U++){let K=U*2.4+b,at=Ct(Math.cos(K),0,Math.sin(K)),it=D(f(.42,.54),.74).addScaledVector(at,A*.145),ct=D(f(.54,.73),.93).addScaledVector(at,A*.255);m(X,it,A*.022),m(it,ct,A*.013),d(ct,A*f(.47,.65),A*f(.42,.62),K,N.clone().multiplyScalar(f(.79,1.1)))}}s.push([b,w,A*.7,A*.46])}function _(b,w,P){let A=x(p()*6.28);A.multiply(new rn().setFromAxisAngle(Ct(0,0,1),f(-.52,.52))),g(l,b,Ct(w,P,w*f(.64,1.14)),A,new Ft(n===2?16763813:15064528).multiplyScalar(f(.56,1.14)))}for(let b=0;b<Xt;b+=4){if(cs(r,b))continue;let w=ls(b,n,r);if(!(w<.37)&&(n===1?(b%24===0&&us(b,n)>.42&&y(b,10.9,-.46,f(9,14)),b%12===0&&us(b,n)>.28&&y(b,22,w+f(-2,0),f(14,21)),b%84===8&&y(b,-8.05,-.68,f(8,13))):(n===0&&b%44===8||n===2&&b%40===0||n===3&&b%40===8)&&y(b,h*f(9.85,10.7),-.25,n===2?f(6,9):f(9.8,13.8)),n!==3&&p()>.26)){let P=f(.35,1.32);_(e(b,h*(9.69+.6*p()),-.27),P,P*f(.6,1.21)),us(b,n)>.4&&(_(e(b+1,h*14,w-.2),f(1.62,3.12),f(.91,3.3)),_(e(b+2,h*11.68,-.36),f(.62,1.26),f(.72,1.79)))}}if(n===0&&r?.biome==null)for(let b of[...hs,442,878]){let w=e(b,34);for(let P=0;P<48;P++){let A=2.4*P,L=f(7,15.8);_(Ct(w.x+L*Math.cos(A),-3.85,w.z+L*.84*Math.sin(A)),f(2.7,4.4),f(2.1,4.4)+(16-L)*.47)}}function v(b,w,P){let A=new xn(w,P,b.length);b.forEach(([L,O],D)=>{A.setMatrixAt(D,L),A.setColorAt(D,O)}),A.castShadow=!0,A.receiveShadow=!0,i.add(A)}v(o,new qn(.61,1,1,7),new An);let M=new De,S=M.attributes.uv,T=[.315,0,.36,.315][n];for(let b=0;b<S.count;b++)S.setY(b,T+(1-T)*S.getY(b));let C=new le({map:t[["plane","fir","juniper","plane"][n]],side:he,alphaTest:.46,alphaToCoverage:!0});if(C.onBeforeCompile=b=>{b.fragmentShader=b.fragmentShader.replace("#include <alphatest_fragment>",`
      float feather=smoothstep(.0,.19,(vMapUv.y-${T.toFixed(3)})/(1.-${T.toFixed(3)}));
      vec2 ellipse=vec2(vMapUv.x-.5,(vMapUv.y-(.5+.5*${T.toFixed(3)}))/(1.-${T.toFixed(3)}));
      float edge=length(ellipse)+.11*(.21-diffuseColor.g)+.026*sin(vMapUv.x*62.);
      diffuseColor.a*=feather*${n===1?"1.":"(1.-smoothstep(.4,.55,edge))"};
      diffuseColor.rgb*=.53+.56*smoothstep(.2,.9,vMapUv.y);
      #include <alphatest_fragment>`)},v(a,M,C),l.length){let b=new Xr(1,1),w=b.attributes.position;for(let P=0;P<w.count;P++){let A=w.getX(P),L=w.getY(P),O=w.getZ(P),D=1+.16*Math.sin(5*A+2*L)*Math.cos(O*8);w.setXYZ(P,A*D,Math.min(.69,L*D),O*D)}b.computeVertexNormals(),v(l,b,new An({map:t.granite||t.sandstone}))}}async function pd(i,t){let e=[["bay","port","palm","bush","plane","flowers","villa","granite"],["alps","fir","lodge","granite"],["mesa","workshop","juniper","yucca","sandstone"],["night","warehouse","plane"]][i];t?.biome!=null&&e.splice(0,i===0?2:1,"horizons"),e.push("track","stone","ground");let n=new Jr;return Object.fromEntries(await Promise.all(e.map(async s=>{let r=await n.loadAsync("art/gp-"+s+".webp");return r.colorSpace=Ie,[s,r]})))}function md(i,t,e){let n=document.createElement("canvas");n.width=4096,n.height=2048;let s=n.getContext("2d"),r=s.createLinearGradient(0,0,0,2048);for(let[f,g]of[[0,"#12356e"],[.27,"#2272c4"],[.5,"#e8fbff"],[.52,"#1783a8"],[.7,"#244561"],[1,"#282936"]])r.addColorStop(f,g);s.fillStyle=e===3?"#100f39":r,s.fillRect(0,0,4096,2048);function o(f,g,x,m,d){let y=document.createElement("canvas");y.width=2144,y.height=m;let _=y.getContext("2d");e===3&&(_.filter="saturate(.52) hue-rotate(-9deg)"),e===2&&(_.filter="saturate(.81)"),_.drawImage(f,0,0,2144,m),_.filter="none",_.globalCompositeOperation="destination-in";let v=_.createLinearGradient(0,0,0,m);for(let[M,S]of[[0,"transparent"],[.105,"black"],[.91,"black"],[1,"transparent"]])v.addColorStop(M,S);if(_.fillStyle=v,_.fillRect(0,0,2144,m),d){let M=_.createLinearGradient(0,0,2144,0);for(let[S,T]of[[0,"transparent"],[.044,"black"],[.956,"black"],[1,"transparent"]])M.addColorStop(S,T);_.fillStyle=M,_.fillRect(0,0,2144,m)}for(let M of[-4096,0,4096])s.drawImage(y,g+M,1024-m*x)}if(t.horizons){let f=t.horizons.image,g=document.createElement("canvas"),x=[[2,308],[316,307],[630,306],[943,308]][e];g.width=f.width,g.height=x[1];let m=g.getContext("2d");m.drawImage(f,0,x[0],f.width,x[1],0,0,f.width,x[1]);let d=[.847,.89,.88,.812][e],y=[389,408,423,428][e];o(g,-48,d,y,!1),m.translate(g.width,0),m.scale(-1,1),m.drawImage(f,0,x[0],f.width,x[1],0,0,f.width,x[1]),o(g,2e3,d,y,!0)}else if(e){let f=[null,t.alps,t.mesa,t.night][e].image,g=[0,.7,.706,.64][e],x=document.createElement("canvas");x.width=f.width,x.height=f.height;let m=x.getContext("2d");m.translate(f.width,0),m.scale(-1,1),m.drawImage(f,0,0);let d=[0,424,452,472][e];for(let y of[-390,1658,3706])s.save(),s.translate(y,0),s.scale(.5,1),o(f,-48,g,d,!1),o(x,2e3,g,d,!0),s.restore();e===3&&(s.fillStyle="rgba(3,12,29,.29)",s.fillRect(0,0,4096,2048))}else o(t.port.image,-48,.715,619,!1),o(t.bay.image,2e3,.627,647,!0);let a=new Ze(n);a.colorSpace=Ie;let l=Zt(i,new Bn(610,88,44),new le({side:$e,map:a,depthWrite:!1,fog:!1}));l.renderOrder=-100;let c=document.createElement("canvas");c.width=1024,c.height=512;let h=c.getContext("2d");h.drawImage(n,0,0,1024,512);let u=h.createLinearGradient(0,260,0,512);u.addColorStop(0,"#393a41"),u.addColorStop(.21,"#202329"),u.addColorStop(1,"#14161c"),h.fillStyle=u,h.fillRect(0,260,1024,252),h.fillStyle="#fff8da",h.fillRect(0,259,1024,2);let p=new Ze(c);return p.colorSpace=Ie,p.mapping=Zs,i.environment=p,i.environmentIntensity=e===3?.98:1.52,l}function gd(i,t,e,n){i.wrapS=i.wrapT=Pi,i.anisotropy=Math.min(8,t.capabilities.getMaxAnisotropy());let s=new En({map:i,color:[14866384,12960447,12498089,4737876][e],roughness:e===3?.27:.83,metalness:.03,side:he}),r=Array.from({length:4},()=>new Se);return s.userData.shadows=r.map(()=>new Se),s.userData.beams=r,s.userData.tints=r.map(()=>new Ft),s.customProgramCacheKey=()=>e===3?"night-asphalt":"day-asphalt",s.onBeforeCompile=o=>{o.vertexShader=`attribute float apex; varying float lineX;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
lineX=apex;`),o.fragmentShader=`varying float lineX;
`+o.fragmentShader,ir(o,n),o.uniforms.harbour={value:n},o.uniforms.beams={value:r},o.uniforms.tints={value:s.userData.tints},o.fragmentShader=`uniform sampler2D harbour; uniform vec4 beams[4];uniform vec3 tints[4];
`+o.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
       // Broken highlights from the quay lamps and the lit warehouse frontage.
       float shimmer=clamp(.38+4.5*(grain.r-.065)+1.6*(cloudy-.08),.05,1.);
       if(wet>0. || ${e===3?"true":"false"}){
       float ripple=(grain.g-.08)*3.5+wet*.15*sin(x*20.+d*5.);
       vec3 reflected=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
       vec2 skyUv=vec2(fract(atan(reflected.z,-reflected.x)*.159155+1.+ripple*.008),.5+.21*abs(reflected.y)+ripple*.058);
       vec3 city=texture2D(harbour,skyUv,-1.6).rgb;
       totalEmissiveRadiance+=skyGrade(city)*(${e===3?"1.":".34"}+.22*wet)*(.19+.82*shimmer)*(1.-smoothstep(.09,.6,abs(reflected.y)));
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
        float ahead=mod(vMapUv.y-car.y+${Xt.toFixed(1)}+30.,${Xt.toFixed(1)})-30.;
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
  `),qf(o,s),ed(o,s,e)},s}function xd(i,t,e){let n=new le({color:1146780,fog:!1}),s={value:0};n.onBeforeCompile=o=>{ir(o,e),o.uniforms.waveTime=s,o.uniforms.horizonMap={value:e},o.vertexShader=`varying vec3 coast;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
coast=(modelMatrix*vec4(position,1.)).xyz;`),o.fragmentShader=`varying vec3 coast;uniform float waveTime;uniform sampler2D horizonMap;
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
   float foam=smoothstep(.78,1.,wave)*(.11+.78*sun);
   lit+=foam*vec3(.92,.97,1.)*(1.-smoothstep(40.,115.,dist));
   float merge=smoothstep(38.,178.,dist);
   diffuseColor.rgb=skyGrade(mix(lit,texture2D(horizonMap,uvSky+ripples*.31*(1.-merge)).rgb,merge));
   `)};let r=Zt(i,new De(1760,1760),n,155,-4.65,0);return r.rotation.x=-Math.PI/2,s}function _d(i,t,e,n,s){let r=new Map,o=[];function a(c,h,u,p,f=16777215){r.has(c)||r.set(c,[]),r.get(c).push([h,u,u*p,f])}let l=zi(n);for(let c=0;c<Xt;c+=4){let h=Math.sin(c*71.31),u=Math.cos(c*4.34),p=ls(c,n,s);if(cs(s,c)||p<.42)continue;let f=us(c,n),g=(x,m=0)=>e(c,l*x,m);n===0?(c%24===0&&o.push([c,-9.85,9,3.8]),c%24===0&&a("palm",g(9.85),10.6+h*2,.69),u>-.63&&a(h>0?"flowers":"bush",g(9.2+.67*u,-.25),1.67+.74*h,1.91),c%8===0&&a("bush",g(14,p-.58),2.57+h,1.93)):n===1?(u>.15&&f>.72&&a("fir",g(10.3+.92*h,-.29),10+5*h,.58),c%8===0&&f>.64&&a("fir",g(14.4,p-.84),12+u*6,.64,u>.44?16757051:14544363),h>-.21&&f>.34&&a("fir",g(20,p-.3),14+6*h,.61)):n===2?(c%36===0&&f>.3&&a("juniper",g(10.86,-.13),7+h*2,1.24),u>-.83&&a("yucca",g(9.31+.71*u,-.15),1.7+.52*h,1.61),c%12===4&&a("yucca",g(14,p-.18),2+h,1.5)):c%40===28&&a("plane",g(10,.01),10.4+h*2,1.05,c%40===8?8621718:13343069)}if(n===0&&s?.biome==null)for(let c of hs){let h=e(c,34,-7);for(let u=0;u<38;u++){let p=.52+.31*Math.cos(u*7.91),f=-7+(h.y+16.6)*Math.sqrt(1-p*p);a("bush",Ct(h.x+17*p*Math.cos(u*2.4),f-.85,h.z+15*p*Math.sin(u*2.4)),2.5+.7*Math.sin(u),2)}}if(n===1){let c=Array.from({length:Xt/3|0},(h,u)=>e(u*3));for(let h=0;h<Xt;h+=4)for(let u of[0,1]){let p=Math.sin(h*33.256+u*1.82),f=e(h+u*2,26.5+4*u+1.6*p);if(c.some(x=>(f.x-x.x)**2+(f.z-x.z)**2<121))continue;f.y=u?-5.1:Math.max(-4.9,f.y-4.8);let g=(u?11:17)+4.8*p+3.2*Math.cos(h*.191);a("fir",f,g,.59,p>.77?11969113:u?7902597:10072233)}}for(let[c,h]of r){let u=t[c],p=new le({map:u,alphaTest:.42,side:he,alphaToCoverage:!0}),f=new xn(new De,p,h.length),g=new Pe;h.forEach(([x,m,d,y],_)=>{g.position.copy(x),g.position.y+=m/2,g.scale.set(_%2?-d:d,m,1),g.rotation.y=_*.57,g.updateMatrix(),f.setMatrixAt(_,g.matrix);let v=.77+.21*(.5+.5*Math.sin(_*47.1));f.setColorAt(_,new Ft(y).multiplyScalar(v))}),f.material.onBeforeCompile=x=>{x.vertexShader=x.vertexShader.replace("#include <project_vertex>",`
    vec3 origin=instanceMatrix[3].xyz;
    vec3 across=normalize(vec3(cameraPosition.z-origin.z,0.,origin.x-cameraPosition.x));
    float flip=determinant(mat3(instanceMatrix))<0.?-1.:1.;
    vec3 world=origin+across*(position.x*length(instanceMatrix[0].xyz)*flip)+vec3(0.,position.y*instanceMatrix[1].y,0.);
    vec4 mvPosition=viewMatrix*vec4(world,1.);
    gl_Position=projectionMatrix*mvPosition;`)},f.castShadow=!0,f.frustumCulled=!1,i.add(f)}return dd(i,t,e,n,o,s),o}function vd(i,t,e){let n=e(16644583),s=e(598851),r=e(16738099),o=e(6648701);for(let[a,l,c]of[[18,-56,1],[127,-72,1.4],[175,-80,.65],[896,-62,.85],[1030,-56,1.1],[772,-96,1.5],[65,56,1.1],[950,63,.82]]){let h=t(a,l);h.y=-4.5;let u=(f,g,x)=>h.clone().add(Ct(f,g,x).multiplyScalar(c)),p=new Bn(1,16,6);p.scale(4.9*c,.86*c,1.4*c),Zt(i,p,n,h.x,h.y,h.z),se(i,o,h,u(0,13,0),.068),se(i,s,u(-3.8,.67,0),u(3.8,.67,0),.13),xt(i,n,...u(-1,1.03,0).toArray(),c*2.85,.55*c,1.5*c);for(let f of[-1,1]){let g=new _e().setFromPoints([u(f*.2,1.6,0),u(f*4.2,1.35,.6),u(f*.2,f>0?10:12.7,0)]);g.computeVertexNormals(),Zt(i,g,f===1?r:n)}}}function yd(i,t,e,n,s){let r=t(2305853),o=t(10786944),a=t(16381413);for(let l=0;l<32;l++){let c=l*Math.PI/16,h=Math.cos(c),u=Math.sin(c),p=Ct(e+h*2.78,n+17.6,s+u*2.78);if(se(i,r,p,p.clone().add(Ct(0,1.02,0)),.042,4),l%4===0){let g=Ct(e+h*1.98,n+17.57,s+u*1.98);se(i,r,g,g.clone().add(Ct(0,2.78,0)),.102,6)}let f=new Gr(1.1+Math.sin(l*49)*.5,1);f.scale(1.53,1.49,1.2),f.rotateZ(l*51.6),Zt(i,f,t([8091500,4672588,7761249,5987929][l%4]),e+h*14.15,-3+.87*Math.sin(l*71),s+u*11.79)}for(let l of[18.15,18.61])Zt(i,new We(2.78,.043,4,32),r,e,n+l,s).rotation.x=Math.PI/2;for(let l of[0,3.4,6.8,10.2,13.6,16.98]){let c=3.66-l*.103;if(se(i,l===0?o:a,Ct(e,n+l,s),Ct(e,n+l+.102,s),c,28),!(l>15))for(let h of[0,1,2,3]){let u=h*Math.PI/2+.6,p=xt(i,r,e+Math.sin(u)*(c-.2),n+l+1.55,s+Math.cos(u)*(c-.2),.76,1.29,.227);p.rotation.y=u}}se(i,a,Ct(e,n+22,s),Ct(e,n+24.2,s),.071,6)}var fs,uo;function Md(i,t){lr(i,t);let e=new Ui(Pn[i].points.map(u=>Ct(...u)),!0);e.arcLengthDivisions=e.points.length*512;let n=Xt/e.getLength(),s=u=>e.getPointAt((u%Xt+Xt)%Xt/Xt).multiplyScalar(n);fs=Array.from({length:Xt*2},(u,p)=>{let f=p*.5,g=s(f+.3).sub(s(f-.3)).normalize(),x=Ct(-g.z,0,g.x).normalize();return{pos:s(f),t:g,right:x,up:x.clone().cross(g),q:new rn().setFromRotationMatrix(new re().makeBasis(x,x.clone().cross(g),g.clone().negate()))}});let r=fs.map(u=>u.pos.x),o=fs.map(u=>u.pos.z),a=Math.min(...r),l=Math.max(...r),c=Math.min(...o),h=Math.max(...o);uo={x:(a+l)/2,z:(c+h)/2,scale:Math.min(250/(l-a),174/(h-c))}}Md(0,2);function fh(i){return[150+(i.x-uo.x)*uo.scale,110+(i.z-uo.z)*uo.scale]}function Jn(i){return fs[(Math.floor(i*2)%fs.length+fs.length)%fs.length]}function Ae(i,t=0,e=0){let n=Jn(i);return n.pos.clone().lerp(Jn(i+.5).pos,i*2-Math.floor(i*2)).addScaledVector(n.right,t).addScaledVector(n.up,e)}function bd(i){return Jn(i).t.y}function hn(i){let t=Jn(i-4).t,e=Jn(i+4).t;return(t.x*e.z-t.z*e.x)/8}function Jx(i,t,e,n,s,r,o){let a=new de;i.add(a);let l=new Map,c=A=>(l.has(A)||l.set(A,new An({color:A,side:he})),l.get(A)),h=c(16776433),u=c(15743528),p=c(1254977),f=c(16760345),g=[bc(14735304,t.track),bc(13316129,t.track)],x=bc(12567237,t.track,!0),m=new le({color:n===3?16764554:16729636,side:he}),d=gd(t.track,e,n,s),y=[],_=[],v=new Map;function M(A,L,O,D,N,X=0,U=X){v.has(A)||v.set(A,[]);let K=v.get(A),at=Ae(L,D,X),it=Ae(L,N,U),ct=Ae(O,D,X),Mt=Ae(O,N,U);for(let Rt of[at,it,ct,it,Mt,ct])K.push(Rt.x,Rt.y,Rt.z)}for(let A=0;A<Xt;A+=2){M(d,A,A+2,-7,7),y.push(-7,A,7,A,-7,A+2,7,A,7,A+2,-7,A+2);let L=N=>3.5*Math.tanh(23*(hn(N-12)+hn(N)+hn(N+12))),O=L(A),D=L(A+2);_.push(O,O,D,O,D,D);for(let N of[-1,1]){let X=A+2,U=N===zi(n);if(N*(hn(A-8)+hn(A)+hn(A+8))>.012){let K=g[A%4?1:0];M(K,A,X,N*6.22,N*6.78,.012,.103),M(K,A,X,N*6.78,N*7,.103,.018)}if(A%4===0&&Math.abs(hn(A))>.011&&M(h,A,A+.46,N*5.72,N*6.01,.012),M(c(4539459),A,X,N*7,N*7.36,0,-.02),A%24===0&&M(p,A,A+1,N*7.04,N*7.32,.006),(!U||Ac(A,n,o)<.93)&&(M(c(10788233),A,X,N*8.12,N*8.12,-.06,-.85),M(c(6578006),A,X,N*8.12,N*7.7,-.85,-1.3),M(c(9012343),A,X,N*7.7,N*7.7,-1.3,-1.82),A%20===0)){let K=Ae(A,N*6.3,-1.28);se(a,c(8617844),Ct(K.x,-5,K.z),K,1.08,8,1.43),xt(a,c(9012343),...K.toArray(),3.28,1.42,2.9)}if(!U&&(n===3||n===2)&&(M(c(9539206),A,X,N*7.31,N*7.52,0,.62),M(c(10722964),A,X,N*7.52,N*7.52,.62,.79),M(x,A,X,N*7.52,N*7.9,.79,.8)),n!==3||U){for(let[K,at,it,ct]of[[7.52,.28,7.41,.37],[7.41,.37,7.41,.44],[7.41,.44,7.53,.52],[7.53,.52,7.41,.6],[7.41,.6,7.41,.67],[7.41,.67,7.52,.77],[7.52,.77,7.66,.77]])M(x,A,X,N*K,N*it,at,ct);A%4===0&&xt(a,c(5395286),...Ae(A,N*7.62,.34).toArray(),.16,.91,.16)}A%8===0&&M(m,A,A+.21,N*7.38,N*7.38,.605,.68)}}for(let A=-10;A<10;A++)for(let L=0;L<3;L++)M((A+L)%2?h:p,3+L*.6,3+(L+1)*.6,A*.6,(A+1)*.6,.033);for(let[A,L]of Mi){M(f,A-5,A+1,L-1.8,L+1.8,.05);for(let O=0;O<3;O++)for(let D of[-1,1]){let N=Ae(A-4+O*1.64,L+D*1.51,.091),X=Ae(A-3+O*1.64,L,.091);se(a,h,N,X,.159,5)}}for(let[A,L]of v){let O=new _e;O.setAttribute("position",new ne(L,3)),O.computeVertexNormals(),A===d?(O.setAttribute("apex",new ne(_,1)),O.setAttribute("uv",new ne(y,2)),Zt(i,O,A).receiveShadow=!0):Zt(a,O,A)}let S=xd(i,n,s);d.userData.clock=S,hd(i,t,Ae,n,o);let T=_d(i,t,Ae,n,o);t.canopy=d.userData.canopy=Qf(n,T,Ae,r),fd(i,a,n,Ae,c,t,o),o.scene==="bay"&&vd(a,Ae,c);for(let A of o.scene==="bay"?hs:[]){let L=Ae(A,34,-7),O=new Bn(1,36,16);O.scale(17,L.y+16.6,15);let D=Zt(i,O,new An({map:t.granite}),L.x,-7,L.z);D.receiveShadow=!0;let N=O.attributes.uv;for(let at=0;at<N.count;at++)N.setXY(at,N.getX(at)*6,N.getY(at)*3);let X=L.y+8.6,U=L.x,K=L.z;yd(a,c,U,X,K);for(let at=0;at<5;at++)se(a,h,Ct(U,X+at*3.4,K),Ct(U,X+(at+1)*3.4,K),3.6-at*.35,20,3.25-at*.35);for(let[at,it,ct,Mt,Rt]of[[17,2.96,p,.67,2.96],[17.65,1.97,f,2.54,1.97],[20.2,2.8,u,2.29,0]])se(a,ct,Ct(U,X+at,K),Ct(U,X+at+Mt,K),it,20,Rt)}for(let A=0;A<Xt;A+=20){let L=hn(A);if(Math.abs(L)<.008)continue;let O=Math.sign(L),D=Ae(A,-O*8.24,1.42),N=new de;N.position.copy(D),N.quaternion.copy(Jn(A).q),xt(N,n===2?f:h,0,0,0,1.53,1.03,.11);for(let X of[-.32,.32])for(let U of[-1,1])xt(N,p,X,U*.201,.072,.65,.23,.032).rotation.z=-O*U*.76;xt(N,p,0,-.94,0,.15,1,.16),N.updateMatrix();for(let X of[...N.children])X.applyMatrix4(N.matrix),a.add(X)}Wf(a,i,Xt,Ae,hn,c);let C=document.createElement("canvas");C.width=1024,C.height=128;let b=C.getContext("2d");b.fillStyle="#102140",b.fillRect(0,0,1024,128),b.fillStyle="#fff",b.textAlign="center",b.font="italic 900 94px Arial",b.fillText("COASTLINE",432,98),b.fillStyle="#ffcd34",b.fillText("GP",795,98);for(let A of[0,896])for(let L=0;L<4;L++)for(let O=0;O<4;O++)(L+O)%2&&b.fillRect(A+L*32,O*32,32,32);let w=new Ze(C);w.colorSpace=Ie;let P=new de;i.add(P),P.position.copy(Ae(9)),P.quaternion.copy(Jn(9).q);for(let A of[-1,1])xt(P,p,A*7,3.1,0,.6,6.2,.69),xt(P,f,A*7,2.4,0,.72,3.8,.74);return xt(P,p,0,6,0,15.1,1.96,.63),Zt(P,new De(15,1.87),new le({map:w}),0,6,.33),In(a),a.traverse(A=>{A.isMesh&&!A.isInstancedMesh&&(A.castShadow=!0,A.receiveShadow=!0),A.material?.isMeshBasicMaterial&&!A.material.map&&A.layers.enable(2)}),P.traverse(A=>{A.isMesh&&(A.castShadow=!0)}),{machines:a.userData.machines??[],water:S,road:d,shadows:d.userData.shadows,beams:d.userData.beams,tints:d.userData.tints}}async function dh(i,t=0,e=2,n=null,s=fr(null)){let r=Pn[t],o=r.biome??t,a=await pd(o,r),l=n?.renderer??new _c({canvas:i,antialias:!0,alpha:!1}),c=new Ki,h=new Ge(54,1,.12,850);n?.dispose(),Md(t,e);let u=md(c,a,o);c.fog=new Nr([12048098,9808574,14787451,1648975][o],[.00275,.00235,.00295,.00235][o]);let p=new Ys([16769713,15661567,16760448,10207231][o],o===3?1.22:3.38);if(p.position.set(o===0?-168:495,o===2?211:301,-176),p.target.position.set(180,0,-4),c.add(p,p.target,new jr(o===3?9018108:15070463,o===3?5584995:13350560,1.22)),o===3){let it=new Ys(16775662,2.75);it.position.set(-4,8,-4),c.add(it)}let f=Math.min(l.capabilities.maxTextureSize,innerWidth<750?2048:3072);l.shadowMap.enabled=!0,l.shadowMap.type=to,l.shadowMap.autoUpdate=!1,l.shadowMap.needsUpdate=!0,p.castShadow=!0,p.shadow.mapSize.set(f,f),Object.assign(p.shadow.camera,{left:-375,right:375,bottom:-320,top:320,near:5,far:900}),p.shadow.camera.updateProjectionMatrix(),p.shadow.normalBias=.061,p.shadow.bias=-22e-5,p.shadow.radius=1.5;let g=p.position.clone().sub(p.target.position),{machines:x,road:m,water:d,beams:y,tints:_,shadows:v}=Jx(c,a,l,o,u.material.map,g,r),M=Xf(l,c,m,Ae);for(let it of c.children)it.isLight&&it.layers.enable(2);c.add(h);let S=Jf(h),T=jf(l),C=Zf(c,p,u,o,m),b=$f(c,o),w,P=[],A=0;function L(it){for(let ct of P)c.remove(ct.root),ct.root.traverse(Mt=>{Mt.isSprite&&Mt.material.dispose(),Mt.isMesh&&(Mt.geometry.dispose(),Mt.material.map&&!Mt.material.transparent&&Mt.material.map.dispose(),Mt.material.dispose())});w=it.map(()=>({x:0,roll:0,valid:!1})),P=it.map(ct=>{let Mt=ld(ct.car,ct.color,u.material.map,ct.kit);return Mt.root.traverse(Rt=>{Rt.isMesh&&!Rt.material.transparent&&Rt.layers.enable(2)}),c.add(Mt.root),Mt})}let O=0,D=0,N=1,X=0,U;function K(){U=s.quality;let it=U==="Economy"?1024:U==="Balanced"?Math.min(f,2048):f;p.shadow.mapSize.x!==it&&(p.shadow.map?.dispose(),p.shadow.map=null,p.shadow.mapSize.set(it,it),l.shadowMap.needsUpdate=!0);let ct={High:2,Auto:1.7,Economy:1,Balanced:1.35}[U],Mt=U==="High"?2304:U==="Economy"?1050:1800;l.setPixelRatio(Math.min(devicePixelRatio,ct,Mt/innerWidth,Mt*.74/innerHeight)*(U==="Auto"?N:U==="Balanced"?.91:U==="Economy"?.79:1)),l.setSize(innerWidth,innerHeight,!1)}K();function at(it,ct,Mt,Rt=0){U!==s.quality&&(N=1,X=0,K());let Yt=C(s);if(!ct&&s.motion&&Rt>0){O+=Rt;for(let qt of x)qt(O)}D=(D+Rt)%.9,ct?(X=0,N!==1&&(N=1,K())):U==="Auto"&&Rt>0&&(X=Math.max(0,X+(Rt>.043?1:-2)),X>22&&N>.7&&(X=0,N-=.16,K()));let H=innerWidth,st=innerHeight,vt=Mt&&H/st<1.38,It=Mt&&!vt?H/2:H,bt=vt?st/2:st,Qt=It/bt;it.forEach((qt,F)=>{let B=P[F];B.root.position.copy(Ae(qt.d,qt.x,.035)),B.root.quaternion.copy(Jn(qt.d).q),B.root.rotateY(ct?A:(s.motion?qt.suspension.yaw:0)-qt.dx*.019+qt.slip*hn(qt.d)*1.1),B.glow(qt.brake,qt.boost,qt.turn,D,Yt);let j=qt.suspension,et=ct?0:s.motion?1:.32;B.body.rotation.z=j.roll*et,B.body.rotation.x=j.pitch*et,B.body.position.y=j.heave*et,B.red.color.set(qt.brake?16752242:16715809);for(let J of B.wheels){let pt=(J.position.z>0?2:0)+(J.position.x>0?1:0),q=j.road[pt];J.position.y=J.userData.radius+q,J.userData.brake.position.y=J.position.y,J.rotation.order="YXZ",J.rotation.y=J.position.z<0?-qt.turn*.18:0,J.rotation.x=-qt.d/(J.userData.radius||.366)}}),l.setScissorTest(!0);for(let qt=0;qt<(Mt?2:1);qt++){let F=qt*It*(vt?0:1),B=vt&&qt===0?bt:0;l.setViewport(F,B,It,bt),l.setScissor(F,B,It,bt),h.aspect=Qt,h.clearViewOffset();let j=it[qt],et=P[qt].root.position;if(ct){let q=(H<=740||H<st)&&st>525;h.fov=36;let nt=q?Math.max(1.46,1.15/Qt):Math.max(1.02,2.07/Qt);h.position.copy(et).add(Ct(4.32,j.car===4?1.72:1.42,-5.43).applyAxisAngle(Ct(0,1,0),Math.atan2(-Jn(j.d).t.x,-Jn(j.d).t.z)).multiplyScalar(nt*(j.car===4?1.09:1))),h.lookAt(et.clone().add(Ct(0,j.car===4?.94:j.car===5?.6:.72,0))),h.setViewOffset(It,bt,q?It*.018:-It*.165,q?bt*(st<660?.242:st>960?.18:.199):0,It,bt)}else Kf(h,j,s,Ae,hn,w[qt],Rt);let J=!ct&&s.camera==="Cockpit";S(j,J),it.forEach((q,nt)=>{let lt=j.d-q.d;P[nt].root.visible=qt===nt?!J:lt<-3||lt>11||Math.abs(q.x-j.x)>2.05}),td(it,P,v,g,Ae,ct),u.position.copy(h.position),d.value=performance.now()/1e3,Yt&&y.forEach((q,nt)=>{let lt=it[nt];!lt||!P[nt].root.visible&&nt!==qt||ct?q.set(0,0,0,0):(q.set(lt.x,lt.d,Yt,lt.brake?1.7:.36),_[nt].copy(P[nt].lightColor))}),h.updateProjectionMatrix();let pt=d.value;if(!Yt)for(let q of y)q.z=0;b(it,P,s,ct,pt,Yt===1,j),M.render(h,j,s,Mt,ct,Yt===1,N),l.render(c,h),!ct&&!J&&T.draw(F,B,It,bt,j,s)}}return{renderer:l,dispose(){M.dispose(),T.dispose(),L([]),c.traverse(it=>{it.geometry?.dispose(),it.material?.map?.dispose(),it.material?.dispose(),it.isInstancedMesh&&it.dispose()}),p.shadow.dispose(),c.environment.dispose(),Object.values(a).forEach(it=>it.dispose()),l.renderLists.dispose()},reset:L,draw:at,resize:K,turn(it){A=it}}}var tt=i=>document.getElementById(i),Kx=["Ruby red","Azure","Sunshine","Deep teal","Pearl silver","Violet","Tangerine","Lime","Lagoon"],Sd="shire.gp.cup.1",wd,Cc;try{wd=localStorage.getItem(Sd),Cc=Number(localStorage.getItem("shire.gp.best.1"))}catch{}var Je=kh(wd);!Je.times["0-2"]&&Cc>0&&Number.isFinite(Cc)&&(Je.times["0-2"]=Cc);var Ne=Je.drivers,ps=0,en=-1,Kn=!1,Rc=!0,me=()=>Gn[en],po=()=>me()?.laps||2,yh=()=>Gc(ps,po(),ei.weather,en),Ic=!1;function Mh(){if(!Me)try{localStorage.setItem(Sd,JSON.stringify(Je)),Rc=!0}catch{Rc=!1}}function Td(){let{car:i,kit:t}=Ne[ze];tt("kitName").textContent=cn[i].name,tt("fittings").replaceChildren(),yo(i).forEach(([e,...n],s)=>{let r=document.createElement("label");r.textContent=e;let o=document.createElement("select");o.id="part"+s,n.forEach((a,l)=>{let c=cr(s,l),h=c>Je.completed,u=new Option(a+(h?" \xB7 Level "+c:""),String(l));u.disabled=h,o.add(u)}),o.value=String(t[s]),o.onchange=()=>{let a=Number(o.value);cr(s,a)>Je.completed||(t[s]=a,Mh(),Qn=[.8,0,Math.PI,0,0,.8,i===2?.68:.22][s],Fe.turn(Qn),Ed())},r.append(o),tt("fittings").append(r)})}function Ed(){let{car:i,color:t,kit:e}=Ne[ze];jt=[gs(i,t,0)],Object.assign(jt[0],{kit:e,x:0,d:-21}),Fe.reset(jt),Fe.draw(jt,!0,!1)}function bh(){tt("designs").hidden=Me||Kn,tt("normal").hidden=Kn,tt("custom").hidden=!Kn,tt("modes").hidden=Kn||Me,tt("toolbar").hidden=Me||Kn,tt("record").hidden=Kn,Kn&&Td()}tt("factory").onclick=()=>{let i=Ne[ze];Object.assign(i,Hc(i.car)),Qn=0,Fe.turn(Qn),Td(),ni()};tt("fit").onclick=()=>{Kn=!0,bh()};tt("doneKit").onclick=()=>{Kn=!1,bh(),Qn=0,Fe.turn(0),ni()};async function Sh(i,t=-1){if(ue==="loading"||t>Je.completed||Me)return;tt("box").close(),ue="loading",tt("race").hidden=!0,tt("garage").hidden=!0,tt("load").hidden=!1,tt("loadingName").textContent="Loading "+Pn[i].name+"\u2026",rr();let e=Gn[t]?.laps||2;try{i!==ps?Fe=await dh(tt("road"),i,e,Fe,ei):lr(i,e),en=t,ps=i,me()&&(ye=!1),Kn=!1,ze=0,Qn=0,Fe.turn(0),bh(),ue="garage",tt("load").hidden=!0,tt("garage").hidden=!1,ni()}catch(n){console.error(n),tt("load").hidden=!0,ue="garage",kn("Track unavailable","Check your connection and try loading the circuit again.",[["Retry",()=>Sh(i,t)],["Reload",()=>location.reload()]])}}function Ad(i){kn(i?"Coastline Cup":"Quick race",i?"Win parts in 24 events. Levels 17\u201324 take you to four new circuits.":"Pick a circuit for two laps. All tracks support split screen.",[["Back",()=>{}]]);let t=document.createElement("div");if(t.className="courses",(i?Gn:Pn).forEach((e,n)=>{let s=i?e.track:n,r=Pn[s],o=i&&n>Je.completed,a=i&&n<Je.completed,l=document.createElement("button");l.id="route"+n,l.disabled=o,l.setAttribute("aria-pressed",i?en===n:en<0&&ps===s);let c=Je.times[Gc(s,2,ve.weather,-1)],h=c?" \xB7 "+jn(c):"";l.innerHTML='<img alt="" src="art/gp-card-'+r.scene+'.webp?v=11"><div><b>'+(i?n+1+". "+e.title:r.name)+"</b><small>"+(i?r.name+(e.weather?" \xB7 "+e.weather:"")+" \xB7 "+e.laps+(e.laps===1?" lap":" laps"):r.tag+" \xB7 "+(r.length*2/1e3).toFixed(1)+" km"+h)+"</small>"+(i?"<em>"+e.goal+"</em>":"")+"</div><strong>"+(o?"Locked":a?"\u2713":"\u203A")+"</strong>",l.onclick=()=>Sh(s,i?n:-1),t.append(l)}),tt("info").append(t),i){t.classList.add("events");let e=t.querySelector("#route"+Math.min(Je.completed,Gn.length-1));e.classList.add("current"),en<0&&e.scrollIntoView({block:"center"})}t.querySelector("button:not(:disabled)[aria-pressed=true]")?.scrollIntoView({block:"nearest"})}tt("routes").onclick=()=>Ad(!1);tt("cup").onclick=()=>Ad(!0);var ze=0,ye=!1,jt=[],Fe,ue="garage",un=0,sr,go,yi=0,Me=window.parent!==window&&new URLSearchParams(location.search).has("student"),Cd="shire.gp.options.1",Rd=matchMedia("(prefers-reduced-motion: reduce)").matches,Id;try{Id=localStorage.getItem(Cd)}catch{}var ve=fr(Id,Rd),ti=Yh(),ei=Object.create(ve,{weather:{get:()=>me()?me().weather||"Clear":ve.weather},time:{get:()=>me()?me().time||"Circuit":ve.time}}),jx={Clear:"Dry road. Brake before tight bends and accelerate out.",Rain:"Wet road. Brake early and steer gently to avoid sliding.",Mist:"Damp road. Visibility is short, so watch the corner warning.",Dust:"Loose surface. Ease off before bends and leave room to stop."};function Pd(){tt("roadHint").textContent=(me()?"Cup conditions are fixed. ":"")+jx[tt("weather").value]}tt("weather").onchange=Pd;var Dd=ve.volume||35;function Lc(){try{localStorage.setItem(Cd,JSON.stringify(ve))}catch{}tt("views").classList.toggle("cockpit",ve.camera==="Cockpit"),tt("camera").querySelector("span").textContent=ve.camera,tt("camera").setAttribute("aria-label","Switch camera, currently "+ve.camera)}function Ld(){ue==="race"&&(ve.camera=ur[(ur.indexOf(ve.camera)+1)%ur.length],Lc())}function Ud(i){tt("lens").value=i.camera;for(let t of["quality","weather","time","volume"])tt(t).value=i[t];tt("skill").value=i.skill,tt("skill").parentElement.hidden=!!me()||ye||Me;for(let t of["weather","time"])tt(t).disabled=!!me(),me()&&(tt(t).value=ei[t]);Pd(),tt("motion").checked=i.motion,tt("volume").oninput()}function Nd(){!Fe||ue==="loading"||(Ud(ve),tt("options").showModal())}tt("camera").onclick=Ld;tt("settings").onclick=Nd;tt("volume").oninput=()=>{tt("soundLevel").value=+tt("volume").value?tt("volume").value+"%":"Muted"};tt("defaults").onclick=()=>Ud(fr(null,Rd));tt("options").querySelector("form").onsubmit=()=>{ue==="paused"&&ei.weather!==tt("weather").value&&(Ic=!0),ve.camera=tt("lens").value,!me()&&!ye&&!Me&&(ve.skill=tt("skill").value);for(let i of["quality","weather","time"])tt(i).disabled||(ve[i]=tt(i).value);ve.motion=tt("motion").checked,ve.volume=+tt("volume").value,ve.volume&&(Dd=ve.volume),Lc(),ue==="garage"?ni():Fe.draw(jt,!1,ye)};tt("options").onclose=()=>{ue==="paused"&&zd()};Lc();var Qx="https://acornandshine.com",mh,ds,vi,Uc=0,wh,Fd,mo=new Set,Pc=new Map,Bd=["left","right","brake","gas"],gh=[["ArrowLeft","ArrowRight","ArrowDown","ArrowUp"],["KeyA","KeyD","KeyS","KeyW"]],jn=i=>Math.floor(i/60)+":"+String(Math.floor(i%60)).padStart(2,"0")+"."+String(Math.floor(i*100)%100).padStart(2,"0");Me&&Ne.forEach((i,t)=>{i.car=t,i.color=t,i.kit.fill(0)});function rr(){mo.clear(),Pc.clear(),document.querySelectorAll(".held").forEach(i=>i.classList.remove("held"))}function kn(i,t,e){rr();let n=tt("box");n.querySelector("h2").textContent=i,tt("info").innerHTML=t,tt("actions").replaceChildren();for(let[s,r]of e){let o=document.createElement("button");o.textContent=s,tt("actions").children.length||(o.className="go"),o.onclick=()=>{n.close(),r()},tt("actions").append(o)}n.open||n.showModal()}tt("box").oncancel=i=>{i.preventDefault(),ue==="paused"?Eh():ue==="garage"&&tt("box").close()};tt("help").onclick=()=>kn("How to race","<p>Choose <b>Tracks</b> for a quick race or <b>Cup</b> for 24 solo challenges. Use Accessories to fit parts. Progress stays in this browser. Your car cruises and follows the bends. Hold <b>GO</b> to accelerate. Steer into yellow strips for a boost and brake before tight turns.</p><p>Set rival skill in Settings. Rain and dust reduce grip. Brake when the red turn cue appears. Follow close behind another car for a slipstream. Avoid the rails. Leave room to overtake. Side contact nudges cars apart, and a hard impact cancels your boost.</p><p><b>Player 1</b> uses the arrow keys. <b>Player 2</b> uses W, A, S and D. On touchscreens, use the buttons in your view. Tap the camera or press C to change views. Pause for settings. Press M to mute or restore sound.</p>",[["Got it",()=>{}]]);function ni(){yi=Je.times[yh()]||0,tt("where").textContent=Pn[ps].name.toUpperCase()+"  /  "+po()+(po()===1?" LAP":" LAPS")+"  /  "+ei.weather.toUpperCase(),tt("cup").textContent="Cup "+Je.completed+"/"+Gn.length,tt("cup").setAttribute("aria-pressed",!!me()),tt("routes").setAttribute("aria-pressed",!me()),tt("road").setAttribute("aria-label","3D race on "+Pn[ps].name);let{car:i,color:t}=Ne[ze],e=cn[i];tt("driver").textContent=ye?"PLAYER "+(ze+1)+"  /  CHOOSE YOUR CAR":"CAR "+(i+1)+" / "+(Me?3:cn.length),tt("name").textContent=e.name,tt("type").textContent=e.type,tt("specs").innerHTML=[["Top speed",e.max/65,Math.round(e.max*3.6)+" km/h"],["Acceleration",e.acc/13,e.acc+" m/s\xB2"],["Grip",e.grip/1.25,["Balanced","High","Sport","Precise","All-road","Race","Touring","Rally","Sport"][i]]].map(([n,s,r])=>'<div class="stat">'+n+'<i style="--n:'+100*Math.min(1,s)+'%"></i><span>'+r+"</span></div>").join(""),tt("paint").replaceChildren(),si.forEach((n,s)=>{if(Me&&s>=6)return;let r=document.createElement("button");r.style.backgroundColor=n,r.setAttribute("aria-label",Kx[s]),r.setAttribute("aria-pressed",t===s),r.onclick=()=>{Ne[ze].color=s,ni(),tt("paint").children[s].focus({preventScroll:!0})},tt("paint").append(r)}),tt("solo").setAttribute("aria-pressed",!ye),tt("split").setAttribute("aria-pressed",ye),tt("go").textContent=Me?"Find a racer":ye&&!ze?"Choose Player 2\u2019s car":ye?"Start split-screen race":me()?"Start level "+(en+1):"Start race",tt("record").textContent=ye?ze?"Player 2 \xB7 W A S D or touch":"Player 1 \xB7 Arrows or touch":yi?"Personal best  \xB7  "+jn(yi):(bi/1e3).toFixed(1)+" km \xB7 3 computer rivals",me()&&(tt("record").textContent=me().goal+(yi?" \xB7 Best "+jn(yi):"")),Mh(),Rc||(tt("record").textContent+=" \xB7 Session only"),Ed()}function Th(i){Me?Ne[ze].car=i:Vh(Ne[ze],i),Qn=0,Fe.turn(0),ni()}tt("prev").onclick=()=>{let i=Me?3:cn.length;Th((Ne[ze].car+i-1)%i)};tt("next").onclick=()=>Th((Ne[ze].car+1)%(Me?3:cn.length));var xh=[[0,"marlin","Ruby red coup\xE9 with twin graphite stripes"],[1,"kestrel","Azure rally hatch with white wheels and a roof scoop"],[2,"skyrill","Sunburst gold long-tail with a full-width wing"],[3,"solara","Violet speedster with bronze wheels and caramel seats"],[4,"ridgeline","Teal pickup with an ivory roof and bronze rims"],[5,"vortex","Pearl silver prototype with teal accents and a carbon wing"],[6,"sable","Tangerine fastback with triple rear lamps"],[7,"tern","Lime estate with roof rails and rally wheels"],[8,"lucent","Lagoon prototype with a central fin and bridge wing"]];function Od(i){let[t,e,n]=xh[i];kn("Design studio",'<div class="design-tabs">'+xh.map(([s],r)=>'<button aria-pressed="'+(r===i)+'">'+cn[s].name+"</button>").join("")+'</div><img id="concept" alt="'+n+', front and rear views" src="art/gp-'+e+'.webp">'+(t<6?"<p>Concept art \xB7 ":"<p>In-game model \xB7 ")+n+"</p>",[["Choose car",()=>Th(t)],["Back",()=>{}]]),tt("info").querySelectorAll("button").forEach((s,r)=>{s.onclick=()=>{Od(r),tt("info").querySelectorAll("button")[r].focus({preventScroll:!0})}})}tt("designs").onclick=()=>Od(Math.max(0,xh.findIndex(([i])=>i===Ne[ze].car)));tt("solo").onclick=()=>{ye=!1,ze=0,ni()};tt("split").onclick=()=>{ye=!0,en=-1,lr(ps,2),ze=0,ni()};tt("go").onclick=()=>{if(Me)return i_();if(ye&&!ze){ze=1,Ne[1].car===Ne[0].car&&Ne[1].color===Ne[0].color&&(Ne[1].color=(Ne[1].color+1)%si.length),ni();return}Nc()};function ph(i){let t=document.createElement("section");t.className="view",t.innerHTML='<div class="hud"><strong></strong><span></span><time></time></div><div class="telemetry"><div><b></b><span></span></div><div class="grip"><i></i></div><small></small></div><canvas width="300" height="220" class="map"></canvas><div class="speed"><b></b>KM/H</div><div class="note"></div><div class="keys"></div>';let e=t.querySelector(".keys");Bd.forEach((a,l)=>{let c=document.createElement("button");c.className=a,c.setAttribute("aria-label","Player "+(i+1)+" "+a),c.innerHTML=["\u2039","\u203A","Brake","GO"][l]+"<small>"+(i?["A","D","S","W"]:["\u2190","\u2192","\u2193","\u2191"])[l]+"</small>",c.onpointerdown=h=>{h.preventDefault(),c.setPointerCapture(h.pointerId),Pc.set(h.pointerId,{i,key:a}),c.classList.add("held")},c.onlostpointercapture=c.onpointerup=c.onpointercancel=h=>{Pc.delete(h.pointerId),c.classList.remove("held")},c.oncontextmenu=h=>h.preventDefault(),e.append(c)}),tt("views").append(t);let n=t.querySelector("canvas").getContext("2d"),s=new Path2D;for(let a=0;a<Xt;a+=5){let l=Ae(a);s.lineTo(...fh(l))}s.closePath();let r=new Map,o=a=>(r.has(a)||r.set(a,t.querySelector(a)),r.get(a));return a=>{let l=1+jt.filter(f=>f.d>a.d||f.done&&(a.done?f.done<a.done:!1)).length;o("strong").textContent=(ye?"P"+(i+1)+" \xB7 ":"")+l+"/"+jt.length,o("span").textContent="LAP "+Math.min(po(),1+Math.floor(a.d/Xt))+"/"+po(),o("time").textContent=jn(a.done||Math.max(0,un));let c=hr[ei.weather],h=Xc(a,c,hn),u=a.v>h.speed*1.08+1&&!a.done,p=u?"brake":a.slip>.18?"slide":a.draft>.18?"draft":"normal";o(".telemetry").dataset.state=p,o(".telemetry b").textContent=ei.weather.toUpperCase(),o(".telemetry span").textContent=me()?"LV "+(en+1):ye||Me?"DUEL":ve.skill.toUpperCase(),o(".grip i").style.width=Math.max(5,Math.round(c.grip*(1-.68*a.slip)*100))+"%",o(".telemetry small").textContent=a.done?"Finish":a.contact>0?"Contact":u?h.curve>0?"Brake  \u21B1":"\u21B0  Brake":p==="slide"?"Sliding":p==="draft"?"Slipstream":a.splits.length&&un-a.last<4?"Lap "+jn(a.splits.at(-1)):"Grip "+Math.round(c.grip*100)+"%",o(".speed b").textContent=Math.round(a.v*3.6),o(".speed").style.setProperty("--power",a.v/65*100+"%"),o(".speed").classList.toggle("turbo",a.boost>0),o(".hud").style.setProperty("--progress",Math.max(0,a.d/bi*100)+"%"),o(".note").textContent=a.done?"Finished \xB7 "+jn(a.done):a.hit?"Rail hit":a.boost?"Turbo!":un>0&&un<4&&!kd(i).gas?"Hold GO to speed up":me()?Vc(me(),a,un):"",n.clearRect(0,0,300,220),n.lineWidth=7,n.strokeStyle="#adccdb",n.stroke(s);for(let f of[...jt.filter(g=>g!==a),a]){let g=Ae(f.d,f.x);n.beginPath(),n.arc(...fh(g),f===a?13:9,0,7),n.fillStyle=si[f.color],n.fill(),n.strokeStyle=f===a?"white":"#152337",n.lineWidth=4,n.stroke()}}}var _h=[];function Nc(i){rr(),Ic=!1,yi=Je.times[yh()]||0,ti.start(ve.volume),ue="race",un=i?i.ms/1e3:-3,tt("box").close(),tt("garage").hidden=!0,tt("race").hidden=!1;let t=Ne[0],e=Ne[1];if(jt=[{...gs(t.car,t.color,i?.slot||0),kit:t.kit}],i)jt.push(gs(i.car,i.color,1-i.slot));else if(ye)jt.push({...gs(e.car,e.color,1),kit:e.kit});else for(let n=0;n<3;n++){let s=gs((t.car+n+1)%cn.length,(t.color+n+1)%si.length,n!==1);s.d=n===0?0:-6.4,jt.push(s)}tt("views").replaceChildren(),tt("views").classList.toggle("two",ye),_h=ye?[ph(0),ph(1)]:[ph(0)],Fe.reset(jt),sr=performance.now(),Ah(sr)}function ki(){ti.quiet(),or(),cancelAnimationFrame(go),ue="garage",ze=0,rr(),tt("box").close(),tt("garage").hidden=!1,tt("race").hidden=!0,ni(),Me&&n_()}function Fc(){if(ue==="race"){if(Me){kn("Online race","The clock keeps running for both racers.",[["Keep racing",()=>{}],["Leave",ki],["Block racer",()=>{or("block"),ki()}]]);return}ue="paused",cancelAnimationFrame(go),ti.quiet(),zd()}}function zd(){kn("Race paused","Resume from this bend or choose a different car.",[["Resume",Eh],["Settings",Nd],["Restart",()=>Nc()],["Garage",ki]])}function Eh(){tt("box").close(),ti.start(ve.volume),ue="race",sr=performance.now(),Ah(sr)}tt("pause").onclick=Fc;addEventListener("blur",()=>{rr(),Me||Fc()});document.addEventListener("visibilitychange",()=>{document.hidden&&(rr(),Me||Fc())});addEventListener("keydown",i=>{if(!tt("options").open){if(ue==="race"&&!i.repeat&&!i.metaKey&&!i.ctrlKey&&!i.altKey&&(i.code==="KeyC"&&Ld(),i.code==="KeyM"&&(ve.volume=ve.volume?0:Dd,ve.volume?ti.start(ve.volume):ti.quiet(),Lc())),ue==="paused"&&i.code==="KeyP"){Eh();return}if(ue==="race"){if(["Escape","KeyP"].includes(i.code)&&!tt("box").open){i.preventDefault(),Fc();return}gh.flat().includes(i.code)&&(i.preventDefault(),mo.add(i.code))}}});addEventListener("keyup",i=>mo.delete(i.code));function kd(i){let t={};Bd.forEach((e,n)=>t[e]=mo.has(gh[i][n])||!ye&&mo.has(gh[1][n]));for(let e of Pc.values())e.i===i&&(t[e.key]=!0);return t}function Ah(i){if(ue!=="race")return;let t=Me?Math.max(0,(i-Fd)/1e3-un):Math.min(.3,(i-sr)/1e3);sr=i;let e=_h.map((s,r)=>kd(r)),n=Math.min(t,Me?2:.3);for(;n>0;){let s=Math.min(n,.011111111111111112);n-=s,un+=s,!(un<=0)&&qh(jt,e,hn,bd,Math.min(s,un),un,hr[ei.weather],Hh(en,ve.skill),Me)}if(Me&&vi){let s=jt[1];s.d=Math.min(bi,vi.d+vi.v*Math.min(1.3,vi.age+(i-vi.at)/1e3)),s.x+=(vi.x-s.x)*Math.min(1,t*5),s.done=vi.peerTime/1e3}if(ti.update(jt,e,ei),Fe.draw(jt,!1,ye,t),_h.forEach((s,r)=>s(jt[r])),tt("count").textContent=un<0?Math.ceil(-un):un<.8?"GO!":"",!Me&&jt[0].done&&(!ye||jt[1].done))return t_();Me&&jt[0].done&&!mh&&(mh=!0,Vd()),go=requestAnimationFrame(Ah)}function t_(){ti.quiet(),ue="result";let i=jt[0].done,t=jt.slice().sort((o,a)=>(o.done||1/0)-(a.done||1/0)||a.d-o.d),e=me()&&Oh(me(),jt[0],t.indexOf(jt[0])+1),n=e&&Je.completed===en;n&&Je.completed++;let s=!Ic&&!ye&&(!yi||i<yi);s&&(yi=i,Je.times[yh()]=i),Mh();let r=me()?e?en===Gn.length-1?"Cup champion!":"Level complete!":"Try again":ye?jt[0].done===jt[1].done?"Dead heat!":(t[0]===jt[0]?"Player 1":"Player 2")+" wins!":t[0]===jt[0]?"You won!":"Race complete";kn(r,t.map((o,a)=>"<p><b>"+(a+1)+". "+(ye?"Player "+(jt.indexOf(o)+1):o===jt[0]?"You":Wc[jt.indexOf(o)-1].name)+"</b> \xB7 "+cn[o.car].name+" \xB7 "+(o.done?jn(o.done):Math.ceil(bi-o.d)+" m left")+"</p>").join("")+(ye?"":'<div class="raceStats"><span>Best lap<b>'+jn(jt[0].fastest)+"</b></span><span>Peak<b>"+jt[0].peak+" km/h</b></span><span>Boosts<b>"+jt[0].boosts+"</b></span><span>Rail hits<b>"+jt[0].hits+"</b></span><span>Contacts<b>"+jt[0].contacts+"</b></span></div>")+(Ic&&!ye?"<p>Weather changed mid-race. Best time unchanged.</p>":"")+(s?"<p><b>New personal best!</b></p>":"")+(me()?"<p>"+me().goal+(me().boosts||me().hits!=null||me().fast||me().peak?" \xB7 "+Vc(me(),jt[0],i):"")+"</p>":"")+(n?"<p><b>Unlocked "+zh(en+1)+"</b></p>":"")+(Rc?"":"<p>Storage unavailable. Progress lasts for this session.</p>"),[...e&&en<Gn.length-1?[["Next level",()=>Sh(Gn[en+1].track,en+1)]]:[],["Race again",()=>Nc()],["Garage",ki]])}addEventListener("resize",()=>{Fe&&ue!=="loading"&&(Fe.resize(),Fe.draw(jt,ue==="garage",ye&&ue!=="garage"))});function Dc(i){return new Promise((t,e)=>{let n=new MessageChannel,s=setTimeout(()=>{n.port1.close(),e(Error("timeout"))},9e3);n.port1.onmessage=r=>{clearTimeout(s),n.port1.close(),t(r.data)},parent.postMessage({game:"coastline",req:i},Qx,[n.port2])})}function or(i="leave"){Uc++,clearTimeout(wh),ds&&Dc({op:i,id:ds}).catch(()=>{}),ds=null,vi=null,mh=!1}function e_(i){ti.quiet(),ue="result",cancelAnimationFrame(go),or(),kn("Race unavailable",i,[["Garage",ki]])}async function n_(){tt("record").textContent="Checking Play Together permissions\u2026",tt("go").disabled=!0;try{let{modes:i}=await Dc({op:"modes"});tt("scope").replaceChildren(...i.map(t=>new Option({class:"My class",quick:"My year",family:"My family"}[t],t))),tt("go").disabled=!i.length,tt("record").textContent=i.length?"Only approved, available racers can join.":"Ask a parent or teacher to enable Play Together."}catch{tt("record").textContent="Online racing isn\u2019t available yet."}}async function i_(){or();let i=Uc;ue="waiting",kn("Finding a racer","Waiting for another approved student to choose the same group.",[["Cancel",ki]]);let t=Ne[0];await Gd({op:"join",mode:tt("scope").value,car:t.car,color:t.color},i)}var vh=!1;function Vd(){if(vh||!ds)return;clearTimeout(wh);let{d:i,x:t,v:e}=jt[0];Gd(ue==="waiting"?{op:"tick",id:ds}:{op:"tick",id:ds,d:i,x:t,v:e},Uc)}async function Gd(i,t){let e=performance.now();vh=!0;let n;try{n=await Dc(i)}catch{}if(t!==Uc){n?.id&&i.op==="join"&&Dc({op:"leave",id:n.id}).catch(()=>{});return}if(vh=!1,!n||!["race","waiting"].includes(n.state))return e_({denied:"Play Together permission is required.",busy:"An earlier race is still open. Close it or wait a few seconds.",closed:"The session ended. Check your group and try again."}[n?.state]||"Connection lost. Please try again.");if(ds=n.id,n.state==="race"){let s=performance.now();if(vi={...n,at:s},ue==="waiting"&&(Fd=(e+s)/2-n.ms,Nc(n)),n.win!==null){ti.quiet(),ue="result",cancelAnimationFrame(go),or(),kn(n.win===0?"Dead heat!":n.win>0?"You won!":"Race complete","You \xB7 "+jn(n.time/1e3)+"<br>Rival \xB7 "+jn(n.peerTime/1e3),[["Garage",ki]]);return}}wh=setTimeout(Vd,n.state==="waiting"?1600:550)}addEventListener("pagehide",()=>or());async function s_(){try{Fe=await dh(tt("road"),0,2,null,ei),tt("load").hidden=!0,tt("garage").hidden=!1,Me&&(tt("designs").hidden=!0,tt("modes").hidden=!0,tt("toolbar").hidden=!0,tt("online").hidden=!1,tt("pause").textContent="\u22EF",tt("pause").setAttribute("aria-label","Race options")),ki()}catch(i){tt("load").hidden=!0,console.error(i),kn("3D graphics unavailable","Open the game in a browser with WebGL 2 enabled.",[["Acorn Shire",()=>{location.href="./"}]])}}s_();var Qn=0,fo;function Hd(i){ue!=="garage"||!Fe||(Qn=(Qn+i)%(2*Math.PI),Fe.turn(Qn),Fe.draw(jt,!0,!1))}tt("turnCar").onclick=()=>Hd(Math.PI/4);tt("garage").addEventListener("pointerdown",i=>{i.target!==tt("garage")||!i.isPrimary||(fo=i.clientX,tt("garage").setPointerCapture(i.pointerId))});tt("garage").addEventListener("pointermove",i=>{if(fo==null||!i.isPrimary||!tt("garage").hasPointerCapture(i.pointerId))return;let t=i.clientX-fo;fo=i.clientX,Hd(t*6/Math.min(innerWidth,950))});tt("garage").addEventListener("lostpointercapture",()=>{fo=null});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
