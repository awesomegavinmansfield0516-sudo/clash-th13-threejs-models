// Original procedural Scattershot 2, a static game-display sculpture.
export const scattershot2Spec=Object.freeze({id:'scattershot-2',level:2,townHall:13,placementsAtTH13:2,footprint:Object.freeze([3,3]),origin:Object.freeze([0,0,0]),front:'+Z',unitsPerTile:1,state:'idle'});
const cache=new WeakMap();
const TAU=2*Math.PI;
function build(T,detail){
 const V=(...a)=>new T.Vector3(...a), C=s=>new T.Color(s), P=[],N=[],K=[],F=[],M=[],triBy={};let role='unclassified';
 const rand=i=>{const n=Math.sin(i*127.1+31.793)*43758.5453123;return n-Math.floor(n);};
 const color=(hex,v=1)=>C(hex).multiplyScalar(v);
 const lerp=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
 function tri(a,b,c,col,mul=1,cols,sub=true){
  const n=V().subVectors(V(...b),V(...a)).cross(V().subVectors(V(...c),V(...a)));
  const area=n.lengthSq();
  if(area<1e-13)return;
  n.normalize();
  const isStone=/ice|foot|stone|plinth|frost/i.test(role);
  const isCrown=/teal|cheek|wood|graphite/i.test(role);
  const visible=/plate|rim|brace|clasp|tip|conduit/i.test(role);
  // Irregular weathering is painted into the vertices, not mapped from the still.
  // Only sizable, near-visible polygons get additional facets.
  if(sub&&detail&&area>(isStone?.015:isCrown?.0048:.22)&&(isStone||isCrown)){
   const seed=(a[0]*17+b[1]*29+c[2]*11+area)*2;
   const w=.22+.12*rand(seed), h=.27+.12*rand(seed+1);
   const d=a.map((q,i)=>q*w+b[i]*h+c[i]*(1-w-h)-n.getComponent(i)*(isStone?.010:.005));
   const r0=(rand(seed+37)-.5)*(isStone?.119:.074);
   const r1=(rand(seed+71)-.5)*(isStone?.164:.084);
   tri(a,b,d,col,mul*(1+r0),undefined,false);
   tri(b,c,d,col,mul*(1+r1),undefined,false);
   tri(c,a,d,col,mul*(1-.55*r0),undefined,false);
   return;
  }
  const colors=cols??[.97,1.015,1.03],clr=color(col,mul);
  let i=0;
  for(const p of [a,b,c]){
   const w=detail?(isStone?.273:isCrown?.229:visible?.142:.054):(isStone?.084:isCrown?.052:.023);
   const t=.54*Math.sin(8.88*p[0]+4.12*p[1]-6.27*p[2]+1.4*Math.sin(7.9*p[2]))+
           .29*Math.cos(17.82*p[0]-13.32*p[1]+8.97*p[2])+.17*Math.sin(24.56*p[0]+9.17*p[2]);
   const goldZone=/yellow|gold|ochre|amber/i.test(role);const hue=detail?(isCrown?.039:isStone?.029:goldZone?.026:.008):.003;
   const vein=isStone&&(role.includes('Ice')||role.includes('ice'))?
    (.074*Math.cos(37*p[0]+17*p[2]+.95*Math.sin(4.7*p[1]))+.064*Math.sin(7.1*p[0]+10.3*p[2])):0;
   const grain=isCrown&&role.includes('teal')?
    (.081*Math.cos(31*p[0]+.56*p[2]+1.5*Math.sin(6.8*p[2]))+.031*Math.sin(44*p[0]-5*p[2])):0;
   const scratch=detail&&/stone turntable|gray armor/i.test(role)?
     .075*Math.cos(14*p[0]-13*p[2]+4*p[1])+.042*Math.sin(35*p[2]-22*p[0]):0;
   const band=role.includes('graphite cheek')&&detail?.034*Math.sin(16*p[2]-8*p[1]):0;
   const weather=vein+grain+scratch+band;
   const scuff=detail&&goldZone?(.042*Math.sin(22*p[0]+16*p[1]+5*p[2])+.021*Math.cos(31*p[2]+7*p[1])):0;
   const shade=colors[i++]*(1+w*t+weather+scuff);
   P.push(...p);N.push(n.x,n.y,n.z);
   K.push(clr.r*shade*(1+hue*t),clr.g*shade,clr.b*shade*(1-hue*t));
   const finish=/Ice |ice crown|frost foot/i.test(role)?[182,245,0]:
    /teal|basket/i.test(role)?[167,0,232]:/stone|armor|cheek|bridge|Graphite/.test(role)?[170,0,12]:[70,0,0];
   F.push(...(detail?finish:[0,0,0]));
   const value=(clr.r+clr.g+clr.b)/3;
   const metal=/gold|button|boss|pin/i.test(role)?[.54,.28]:
     /silver|graphite|center bridge/i.test(role)?(value>.35?[.38,.24]:[.69,.105]):
     /ice|frost/i.test(role)?[.68,.0]:/armou?r|stone|plinth/i.test(role)?[.82,.04]:[.87,0];
   M.push(Math.round(metal[0]*255),Math.round(metal[1]*255));
  }
  triBy[role]=(triBy[role]??0)+1;
 }
 function quad(a,b,c,d,co,v=1,other=co,diag=false){
  if(diag){tri(a,b,d,co,v,[.965,1.02,1.008]);tri(d,b,c,other,v,[1.008,1.02,1.047]);}
  else{tri(a,b,c,co,v,[.965,1.02,1.047]);tri(a,c,d,other,v,[.965,1.047,1.008]);}
 }
 const circle=(n,fn,angle=0)=>Array.from({length:n},(_,i)=>{const a=TAU*i/n+angle,r=typeof fn==='function'?fn(i):fn;return [Math.cos(a)*r,Math.sin(a)*r];});
 const oct=(w,d,c)=>[[-w/2+c,-d/2],[w/2-c,-d/2],[w/2,-d/2+c],[w/2,d/2-c],[w/2-c,d/2],[-w/2+c,d/2],[-w/2,d/2-c],[-w/2,-d/2+c]];
 const bits=(p,sx,sz,dx=0,dz=0)=>p.map(([x,z])=>[x*sx+dx,z*sz+dz]);
 function cap2(poly,mapper,flip,co,v=1){
  const f=T.ShapeUtils.triangulateShape(poly.map(p=>new T.Vector2(...p)),[]);
  for(const k of f){const [a,b,c]=k.map(i=>poly[i]);const sg=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
   const q=(sg>0)!==flip?[a,b,c]:[a,c,b];tri(...q.map(mapper),co,v);}
 }
 function loft(name,rows,side,top,bottom=side[0],seed=1,transform=p=>p){
  role=name;const count=rows[0][1].length;
  for(let k=0;k<rows.length-1;k++){
   const [y,a]=rows[k],[z,b]=rows[k+1];
   const co=side[Math.min(k,side.length-1)];
   for(let i=0;i<count;i++){
    const j=(i+1)%count,h=.89+.18*rand(i*1.19+k*.87+seed),along=i%3===0;
    const points=[[...a[i]],[...b[i]],[...b[j]],[...a[j]]].map(([x,t],j)=>transform([x,j===0||j===3?y:z,t]));
    quad(...points,Array.isArray(co)?co[i%co.length]:co,h,undefined,along);
   }
  }
  const a=rows[0],b=rows.at(-1);
  cap2(a[1],([x,z])=>transform([x,a[0],z]),false,bottom,.86);
  cap2(b[1],([x,z])=>transform([x,b[0],z]),true,top,1.02);
 }
 function block(name,at,w,h,d,cut,tones,{yaw=0,roll=0,pitch=0,jag=0,seed=1}={}){
  const s=oct(w,d,cut).map(([x,z],i)=>[x+(rand(i*9.69+seed)-.5)*jag,z+(rand(i*.77+seed)-.5)*jag]);
  const e=Math.min(h*.3,cut*.7);
  const matrix=new T.Matrix4().makeRotationFromEuler(new T.Euler(pitch,yaw,roll));const v=V();
  const transform=p=>v.set(...p).applyMatrix4(matrix).add(V(...at)).toArray();
  const rings=detail?[[0,bits(s,.87,.89)],[e,s],[h-e,bits(s,1.035,.97)],[h,bits(s,.87,.86)]]:
   (/yellow shoulder-foot clasp|Gold saddle|layered/i.test(name)?[[0,s],[h-e,s],[h,bits(s,.88,.88)]]:[[0,bits(s,.93,.94)],[h,bits(s,.87,.89)]]);
  loft(name,rings,tones,tones.at(-1),tones[0],seed,transform);
 }
 // Profile in an arbitrary plane; the four boundary bands make real bevels.
 function plaque(name,poly,at,u,v,depth,bevel,tones,seed=1,edgeTone=null){
  role=name;
  const U=V(...u).normalize(), W=V(...v).normalize(), D=U.clone().cross(W).normalize();
  const O=V(...at);
 {
   const area=poly.reduce((sum,p,i)=>{const q=poly[(i+1)%poly.length];return sum+p[0]*q[1]-q[0]*p[1];},0);
   if(area<0)poly=poly.slice().reverse();
  }
  const mid=poly.reduce(([x,y],[h,k])=>[x+h/poly.length,y+k/poly.length],[0,0]);
  const shrink=poly.map(([x,y])=>[mid[0]+(x-mid[0])*(1-bevel),mid[1]+(y-mid[1])*(1-bevel)]);
  const map=(p,h)=>O.clone().addScaledVector(U,p[0]).addScaledVector(W,p[1]).addScaledVector(D,h).toArray();
  const a=depth*.5,b=Math.max(.002,a-Math.min(a*.45,depth*bevel*.98));
  const rows=detail||/axle cap|hub center|gold bracket/.test(name)?[[-a,shrink],[-b,poly],[b,poly],[a,shrink]]:[[-a,shrink],[-b,poly],[a,shrink]];
  for(let i=0;i<rows.length-1;i++)for(let j=0;j<poly.length;j++){
   const z=(j+1)%poly.length,[h,q]=rows[i],[f,r]=rows[i+1];
   const k=i===0?tones[0]:i===rows.length-2?tones[2]:tones[1];
   quad(map(q[j],h),map(q[z],h),map(r[z],f),map(r[j],f),edgeTone?.(poly[j],poly[z],i)??k,.89+.18*rand(j*4.21+seed+i*.9));
  }
  cap2(shrink,p=>map(p,-a),true,tones.at(-1),.94);
  cap2(shrink,p=>map(p,a),false,tones.at(-1),1);
 }
 function tube(name,nodes,colors,sides=8,seed=1){
  role=name;
  const shape=nodes.map(([x,y,z,r,phase=0],i)=>{
   const prev=V(...nodes[Math.max(0,i-1)].slice(0,3)),next=V(...nodes[Math.min(i+1,nodes.length-1)].slice(0,3));
   const t=next.sub(prev).normalize(), ref=Math.abs(t.z)<.89?V(0,0,1):V(0,1,0);
   const u=ref.cross(t).normalize(),v=t.clone().cross(u),ctr=V(x,y,z);
   return Array.from({length:sides},(_,j)=>{const w=TAU*j/sides+phase;return ctr.clone().addScaledVector(u,r*Math.cos(w)).addScaledVector(v,r*Math.sin(w)).toArray();});
  });
  for(let i=0;i<shape.length-1;i++)for(let j=0;j<sides;j++){
   const k=(j+1)%sides,co=colors.length===1?colors[0]:colors[Math.min(i,colors.length-1)];
   quad(shape[i][j],shape[i][k],shape[i+1][k],shape[i+1][j],co,.86+.20*rand(seed+i*.29+j*5.17),undefined,(i+j)%2===0);
  }
  for(let j=1;j<sides-1;j++){
   tri(shape[0][0],shape[0][j+1],shape[0][j],colors[0],.77);
   tri(shape.at(-1)[0],shape.at(-1)[j],shape.at(-1)[j+1],colors.at(-1),.91);
  }
 }
 const charcoal=['#1c2028','#292c33','#42434b','#515057'];
 const stone=['#414047','#56555c','#747176','#8c8484'];
 const iron=['#25282d','#424145','#686464','#8c8380'];
 const dusk=['#263343','#3b4b64','#536b8a','#6c86a6'];
 const teal=['#093e50','#075e75','#0c829d','#21a2b9'];
 const ice=['#46799e','#6da7cf','#a0d4f0','#c4effb'];
 const gold=['#78521f','#aa772e','#d7a64b','#efc560'];
 const wrap=['#71542e','#9c7943','#bf9a54','#e0b970'];
 function sector(a,b,r,ir,n=3){
  const q=Array.from({length:n+1},(_,i)=>a+(b-a)*i/n);
  return [...q.map(a=>[Math.cos(a)*r,Math.sin(a)*r]),...q.reverse().map(a=>[Math.cos(a)*ir,Math.sin(a)*ir])];
 }
 const base=Array.from({length:12},(_,i)=>{
 const a=TAU*i/12+Math.PI/12,r=1.099+(rand(i+3)-.48)*.071;
 return [Math.cos(a)*r,Math.sin(a)*r];});
 const coldBase=base.map(([x,z],i)=>[x*(i%3===1?1:.948),z*(i%3===1?1:.948)]);
 loft('Dark beveled base below the teal turntable',[[.086,bits(base,.91,.90)],[.154,bits(base,.994,.996)],[.504,bits(base,1.04,1.05)],[.662,bits(base,.957,.970)]],
  ['#202829','#33363c','#4a4c52'],'#3a424d','#21262a',3);
 loft('Teal circular platform inside the four stone plates',[[.195,bits(coldBase,.960,.983)],[.271,bits(coldBase,1.047,1.046)],[.511,bits(coldBase,1.036,1.055)],[.665,bits(coldBase,.980,.985)],[.709,bits(coldBase,.902,.932)]],
   ['#14424e',['#0a6074','#137383','#106371','#13738b'],'#107e91','#238e9e'],'#238597','#133f53',12.8);
 for(let j=0;j<4;j++){
  const a=TAU*j/4+(rand(12+j)-.55)*.035;
  const r0=1.157+(rand(j+12)-.42)*.104;
  const rawArc=sector(a-.392,a+.401,r0,.442,detail?5:3);
  if(detail){
   const p=1+(j%3),A=rawArc[p],B=rawArc[p+1];
   for(const [n,t,m] of [[0,.22,.996],[1,.49,.962-(j%2)*.012],[2,.69,.989]]){
    rawArc.splice(p+1+n,0,lerp(A,B,t).map(c=>c*m));
   }
  }
  const arc=rawArc.map(([x,z],i)=>[x+(rand(i+18*j)-.5)*.056,z+(rand(i+41*j)-.5)*.049]);
  const f=j%2===0?[.011,-.002]:[-.014,.007];
  loft('Chipped stone turntable quarter plate',[[.116,bits(arc,.954,.961)],[.212,arc],[.692,bits(arc,1.035,1.016)],[.839,bits(arc,.963,.975,...f)]],
    ['#27282e',['#414045','#3a3d46','#4f4c51','#43444b'],'#67666c'],j===0?'#8c858a':j===1?'#77747a':'#827d82','#25292f',37+j,
    ([x,y,z])=>[x,y+(detail&&y>.60?.025*Math.sin(x*19.6+z*18.4+j*3.7)+.015*Math.sin(x*32-z*15):0),z]);

 }
 // Four distinct frozen shoes, each with a dark irregular shoulder belt and gold pin.
 for(const k of [-1,1])for(const l of [-1,1]){
  const seed=19+(k+1)*8+(l+1)*2.8;const ang=Math.atan2(k,l);
  const R=new T.Matrix4().makeRotationY(ang),B=V(k*.913,.0,l*.911),Q=V();
  const F=([x,y,z])=>Q.set(x,y,z).applyMatrix4(R).add(B).toArray();
  const count=detail?14:10;
  const sh=Array.from({length:count},(_,i)=>{
   const a=TAU*i/count+TAU/(count*2),u=Math.cos(a),v=Math.sin(a);
   const f=.294+(rand(seed+i*18)-.50)*.067;
   return [Math.sign(u)*Math.pow(Math.abs(u),.61)*f,Math.sign(v)*Math.pow(Math.abs(v),.647)*f*1.033];
  });
  const B0=sh.map(([x,z],i)=>[x*(1.026+rand(seed+i)*.143),z*(1.036+rand(seed+i*7)*.166)]);
  function lower(p){
   const [x,y,z]=p,phase=Math.atan2(z,x),floor=Math.min(.096,Math.max(0,(rand(seed+(phase+Math.PI)*7)-.25)*.117));
   const h=y<.044?Math.max(0,y*.68+floor-.010):y;
   return F([x,h,z]);
  }
  loft('Graded frost foot with ragged ice toes',[[0,B0],[.064,bits(sh,1.086,1.132)],[.225,bits(sh,1.029,1.014,-.010,.011)],[.304,bits(sh,.911,.938,-.010,-.019)]],
    [['#6098c6','#69a0cf','#689ac6','#5289ba'],['#73a6d2','#85b4dd','#78add3','#648fc4'],'#8bbce7'],
    '#accfeb','#568bb5',seed,lower);
  const belt=oct(.629,.631,.117).map(([x,z],i)=>[x+(rand(seed+i)-.50)*.036,z+(rand(seed+i*3)-.50)*.037]);
  loft('Uneven gray armor belt on each ice pillar',[[.228,bits(belt,.950,.964)],[.273,belt],[.552,bits(belt,.956,.984,.008,-.017)],[.612,bits(belt,.882,.90,.014,-.015)]],
   ['#34353c',['#555355','#626062','#4f5158','#646063'],'#737072'],'#8c8588','#36373c',seed,F);
  const high=[ [.553,bits(sh,.854,.903,.01,-.020)],[.637,bits(sh,.941,.948,-.005,-.011)],[.817,bits(sh,.897,.917,.006,-.020)],[.961+(rand(seed+5)-.49)*.052,bits(sh,.755,.759,.013,-.016)] ];
  loft('Translucent-looking faceted ice crown',high,['#659bc7',['#7ebee8','#91cced','#8dc9f0','#77afd8'],'#a1dbf3'],
   '#d0f4fd','#6a99c5',seed+3.2,F);
  const highKey=k<0&&l>0;
  const crop=[[-.087,-.146],[.079,-.158],[.115,-.031],[.091,.148],[-.067,.155],[-.105,.033]]
    .map(([x,z],i)=>[x*(highKey?1:.92)+(rand(seed+4*i)-.5)*.018,z*(highKey?1:1.31)+(rand(seed+2*i)-.5)*.021]);
  const xx=highKey?.024:k*.046,zz=highKey?-.070:-.106;
  loft('Unequal seated dark cap key on top of the crystal',[[.904,bits(crop,.81,.891,xx,zz)],[.944,bits(crop,.97,1.002,xx,zz)],
   [highKey?1.095:1.040,bits(crop,.838,.889,xx+.012,zz-.013)]],
   ['#363a43','#62656d'],'#8f8588','#31343e',seed+8,F);
  const U=[Math.cos(ang),0,-Math.sin(ang)],W=[0,1,0],pin=[[-.081,-.033],[-.068,.052],[.008,.091],[.082,.050],[.091,-.019],[.031,-.072],[-.024,-.078]];
  plaque('Small warm metal pin on ice armor',pin,F([.006,.416,.296]),U,W,.099,.168,gold,seed+7);
  if(detail)for(let i=0;i<3;i++){
   const u=(rand(seed+81+i)-.5)*.35,y=i===1?.163:.707+i*.048;
   const a0=[[-.033,-.037],[-.005,.072],[.028,.046],[.019,-.039]];
   plaque('Uneven frost vein catching the key light',a0,F([u,y,i===1?.291:.244]),U,W,.015,.22,
    ['#679cc3','#80b7da','#b3e2f6',i===1?'#91c6e4':'#bde9f3'],seed+i);
  }
  const shift=F([-.203,.448,-.247]);
  const ir=[[-.057,0],[0,.045],[.048,-.006],[.014,-.052]];
  if(detail)plaque('Dark belt chip',ir,shift,U,W,.033,.18,
   ['#383840','#515258','#858087','#5d555a'],seed*.6);
 }
 // Visible thin square collar plates on the blue deck, not loose ornaments.
 for(const k of [-1,1])for(const l of [-1,1]){
  const n=Math.atan2(k,l),x=k*.541,z=l*.556;
  block('Dark beveled deck attachment plate',[x,.753,z],.266,.088,.232,.044,['#29313a','#3f424d','#554f58','#665e64'],
   {yaw:n+.11,seed:k*l+10,jag:.023});
  block('Gold square seating pin',[x+.006,.819,z-.009],.143,.112,.134,.028,gold,{yaw:n+.09,roll:k*.033,jag:.013,seed:20+k+l});
 }
 // The fine gold straps are let into the exposed teal between its stone plates.
 for(let i=0;i<4;i++){
  const a=TAU*(i+.5)/4, yaw=Math.PI/2-a, n=[Math.cos(a),Math.sin(a)],u=[Math.sin(a),-Math.cos(a)];
  for(const k of [-1,1]){
   const f=k*(.294+rand(74+i+k)*.023),O=[n[0]*1.063+u[0]*f,.363+(rand(i*7+k)-.5)*.044,n[1]*1.063+u[1]*f];
   block('Recessed narrow gold accent on the teal rim',O,.176+(rand(i+k)-.5)*.035,.065,.125,.023,
    ['#725027','#a67d36','#d1a64c','#dda947'],{yaw,roll:k*.041,seed:91+i*7+k,jag:.019});
  }
 }
 const platformEnd=P.length;
 // Turntable post and a single exterior graphite collar.
 const post=oct(.64,.578,.112);
 loft('Closed slate display post',[[.682,bits(post,1.214,1.261)],[.778,bits(post,1.080,1.142)],[1.081,bits(post,.784,.860)],[1.193,bits(post,.842,.906,0,-.067)]],
   ['#262437','#2a4168','#47698c'],'#6289a4','#222632',40);
 const ring=Array.from({length:(detail?24:16)+1},(_,i)=>{
  const a=TAU*i/(detail?24:16);return [.425*Math.cos(a),.947+.036*Math.sin(a),.444*Math.sin(a)-.050, .073+.009*Math.sin(a*3)];});
 // A continuously closed collar without overlap at its seam.
 role='Graphite rim with a pale key-lit edge';
 const sides=detail?11:8,points=ring.slice(0,-1).map(([x,y,z,r],i)=>{
   const a=TAU*i/(ring.length-1),ctr=V(x,y,z);
   return Array.from({length:sides},(_,j)=>{const b=TAU*j/sides;
    return [x+Math.cos(a)*Math.cos(b)*r,y+Math.sin(b)*r,z+Math.sin(a)*Math.cos(b)*r];});
 });
 for(let i=0;i<points.length;i++)for(let j=0;j<sides;j++){
  const a=points[i],b=points[(i+1)%points.length],k=(j+1)%sides;
  quad(a[j],a[k],b[k],b[j],j===1||j===2?'#9b9088':j<sides*.42?'#727078':j<sides*.63?'#5a5860':'#424750',.93+rand(i+j*3)*.14);
 }
 const hub=oct(.693,.803,.14);
 loft('Dark seated heel behind the collar',[[.779,bits(hub,.987,1.016,.0,-.089)],[.933,bits(hub,.988,1.025,.0,-.090)],[1.183,bits(hub,.805,.913,.0,-.122)]],
  ['#262c39','#334360'],'#4f6786','#262837',13);
 // A continuous dark display saddle seats the head visibly on the outer ring.
 // The bevels are exterior sculpture; there is no internal/working mechanism.
 const heel=[[-.278,-.291],[-.125,-.398],[.174,-.381],[.318,-.273],[.299,.203],
   [.179,.318],[-.188,.300],[-.317,.184]];
 loft('Continuous broad graphite seating under the raised body',[[1.028,bits(heel,.83,.935,0,-.072)],
  [1.144,bits(heel,.895,.956,-.007,-.062)],[1.306,bits(heel,1.018,1.063,.003,-.066)],
  [1.492,bits(heel,.893,.884,-.006,-.070)]],
  ['#242938',['#2b394b','#383550','#303a4f','#35314d'],'#4b5268'],'#637188','#222533',54.3);
 // All upper forms are fixed and decorative, in the catalog's loaded display pose.
 const headAt=V(0,1.449,-.084), tilt=-.137;
 const m=new T.Matrix4().makeRotationX(tilt),v=V();
 const transform=q=>v.set(q[0],q[1],q[2]*.874).applyMatrix4(m).add(headAt).toArray();
 const U=[1,0,0], Y=[0,Math.cos(tilt),Math.sin(tilt)], Z=[0,-Math.sin(tilt),Math.cos(tilt)];
 const wood=[
  [-.374,-.894],[-.213,-1.027],[.266,-1.024],[.381,-.869],[.435,-.247],[.396,.434],[.298,.646],
  [-.287,.655],[-.400,.462],[-.429,-.248]];
 const strips=(z,w,d)=>bits(wood,w,d,0,z);
 const carvedTransform=p=>transform([p[0],p[1] + (.032-.073*p[2])*(.40+.56*Math.max(0,Math.min(1,(p[1]-.03)*3.0))),p[2]]);
 loft('Carved teal fluted upper body',[[.017,strips(.007,.834,.905)],[.089,strips(.002,1.015,.998)],[.384,strips(.000,1.000,1.028)],
   [.468,strips(-.006,.891,.980)]],['#103f54',['#08617a','#0a6b92','#0b7098','#09627f'],'#1088ac'],'#0c8eae','#104554',56,carvedTransform);
 // Shallow, tapering paint and relief on the upper teal plane, using its own geometry only.
 for(const [i,x] of [-.275,-.172,-.066,.059,.165,.267].entries()){
  if(!detail&&i%2)continue;
  const a=-.529+(rand(8+i)-.5)*.211,z=.402+(rand(22+i)-.5)*.241,w=.030+.035*rand(i*13);
  const t=[ [x-w,a],[x+w*.90,a+.056],[x+w*.78,(a+z)*.53],[x+w*.55,z-.114],[x+w*.16,z-(i%3)*.031],[x-w*.54,z-.044],[x-w*.89,(a+z)*.41] ];
  loft('Teal carved relief and colored wear streak',[[.463,t],[.481+(rand(i*3)-.44)*.019,bits(t,.985,.99)]],
   ['#086a8b'],i%3===1?'#1c9dba':i%3===2?'#08718a':'#0f87a7','#075f78',80+i,carvedTransform);
 }
 // One recessed teal basket with a visible closed lining and a broad lip.
 const scoopShape=[[-.444,-.254],[-.189,-.403],[.193,-.424],[.421,-.314],[.513,-.103],[.519,.164],[.388,.343],
  [.145,.422],[-.125,.418],[-.380,.323],[-.515,.145],[-.525,-.081]];
 const tray=(w,d,x,z)=>bits(scoopShape,w*1.353,d*1.083,x-.104,z-.010);
 const trayRings=[[-.175,tray(.847,.788,0,-.919)],[-.076,tray(.977,.913,.001,-.960)],[.306,tray(1.042,1.050,.003,-.972)],
  [.368,tray(.963,1.008,.005,-.991)],[.374,tray(.775,.815,.006,-.993)],[.275,tray(.658,.744,.010,-.989)],[.205,tray(.592,.657,.013,-.976)]];
 role='Thick teal basket and closed recessed inner surface';
 for(let a=0;a<trayRings.length-1;a++){
  const [y1,p1]=trayRings[a], [y2,p2]=trayRings[a+1],n=p1.length;
  const pal=['#083e53','#086283','#087491','#1194b6','#0d6889','#084f6d'];
  for(let j=0;j<n;j++){const k=(j+1)%n,A=p1[j],B=p2[j],C=p2[k],D=p1[k];
   quad(transform([A[0],y1,A[1]]),transform([B[0],y2,B[1]]),transform([C[0],y2,C[1]]),transform([D[0],y1,D[1]]),
    pal[a],.91+.18*rand(j+a*4.51));}
 }
 cap2(trayRings[0][1],([x,z])=>transform([x,trayRings[0][0],z]),false,'#114d65');
 cap2(trayRings.at(-1)[1],([x,z])=>transform([x,trayRings.at(-1)[0],z]),true,'#144a65');
 for(const k of [-1,1]){
  const X=[0,-Y[2]*k,Y[1]*k],t=[k*.679-.093,.101,-1.111],g=circle(7,.101,.04);
  plaque('Single gold boss at the basket side',g,transform(t),X,Y,.102,.22,gold,74+k);
  // The bright chisel-like caps are the actual forward faces of the graphite cheeks.
  // They form one sealed exterior mass instead of being separate, intersecting strips.
  const cheek=[[-.531,-.217],[-.573,.125],[-.429,.310],[.115,.358],[.431,.342],
   [.827,.056],[.832,-.176],[.685,-.289],[.116,-.320],[-.453,-.256]];
  const loc=transform([k*.535,.295,.104]),W=[0,Math.cos(tilt),Math.sin(tilt)];
  const u=[0,-Math.sin(tilt)*k,Math.cos(tilt)*k];
  const pix=cheek.map(([x,y],i)=>[k*x+(rand(i+k+42)-.5)*.038,y+(rand(i*13+k)-.5)*.033]);
  if(detail){
   const a=pix[0],b=pix[1];
   pix.splice(1,0,[lerp(a,b,.38)[0]+k*.031,lerp(a,b,.38)[1]-.004],[lerp(a,b,.53)[0]+k*.045,lerp(a,b,.53)[1]+.013]);
  }
  plaque('Broad graphite cheek with integral brushed silver end',pix,loc,u,W,.412,.149,
   ['#373639','#504e53','#8b8484','#514f54'],65+k,
   (a,b,j)=>(a[0]+b[0])*k>.778?(j===1?'#e4d7d5':j===2?'#f1e5e5':'#aca2a4'):
    ((a[1]+b[1])>.37?(j===1?'#777371':'#8d8583'):null));
  const pin=circle(detail?9:7,.116,.25),Uside=[0,-Y[2]*k,Y[1]*k];
  for(const [i,z] of [-.188,.414].entries()){
   plaque('Gold side boss seated in graphite',pin,transform([k*(.727+(i?.007:0)),.246,z+.014]),Uside,W,.110,.234,gold,49+i*3+k);
  }

 }
 const lowerBand=[[-.205,-.244],[-.095,-.277],[.140,-.262],[.236,-.139],[.229,.127],
   [.126,.242],[-.119,.233],[-.226,.140]];
 loft('Curved closed silver-gray cover below center bridge',[[.068,bits(lowerBand,.771,.837,0,.627)],
  [.169,bits(lowerBand,.962,1.02,0,.622)],[.307,bits(lowerBand,1.04,.982,0,.593)],
  [.398,bits(lowerBand,.873,.851,0,.544)]],['#34363c','#555450','#a59a90'],'#a09589','#292830',226,transform);
 const tongue0=oct(.374,.502,.076);
 loft('Small raised gray center bridge and top gold head',[[.249,bits(tongue0,.798,.982,0,.576)],[.345,bits(tongue0,1.008,1.033,0,.576)],
   [.492,bits(tongue0,.962,.918,0,.553)],[.600,bits(tongue0,.894,.840,0,.451)],[.669,bits(tongue0,.756,.733,0,.393)]],['#414043','#696261','#aaa098','#94918b'],
  '#96908d','#33343c',72,transform);
 block('Center bridge gold square head',transform([-.001,.645,.427]),.138,.081,.128,.032,gold,
  {pitch:tilt+.04,yaw:.1,seed:92,jag:.016});
 // Faceted pale rock bundle: decorative inventory, no simulated feed or firing state.
 const rockA=[[-.193,-.274],[-.022,-.309],[.188,-.260],[.319,-.132],[.275,.131],[.101,.305],[-.138,.287],[-.307,.140],[-.285,-.166]];
 const rx=-.068,rz=-1.018,lo=.146,hi=.922;
 const rockStart=P.length;
 const rsh=(w,d,dx=0,dz=0)=>bits(rockA,w,d,rx+dx,rz+dz);
 loft('Angular pale loaded stone',[[lo,rsh(.751,.811)],[.356,rsh(1.166,1.089,-.005,.020)],[.638,rsh(1.145,1.047,.016,.012)],
   [.798,rsh(.961,.944,-.034,-.032)],[hi,rsh(.643,.619,-.064,-.063)]],
   [['#4e4d52','#69665d','#5e6066'],['#777470','#ac9c83','#727471','#bab5ad','#988a77'],['#aba59f','#b3aca0','#8e8987','#cab9a2'],['#c7bdae','#d3c7b6','#aba6a3']],
   '#cbbdac','#746a5b',61.45,transform);
 // The carved bundle uses flat facets and continuously seated decorative wrap strips.
 // Conform the strips to the original procedural rock, not to the catalog raster.
 const ctr=V(...transform([rx,.606,rz])),rockEnd=P.length;
 const triangles=[];
 for(let i=rockStart;i<rockEnd;i+=9)triangles.push([V(...P.slice(i,i+3)),V(...P.slice(i+3,i+6)),V(...P.slice(i+6,i+9))]);
 const hit=V(),direction=V(),ray=new T.Ray();
 function onStone(dir,r){
  direction.copy(dir).applyAxisAngle(V(1,0,0),tilt).normalize();
  ray.set(ctr,direction);let d=0;
  for(const [a,b,c] of triangles){const t=ray.intersectTriangle(a,b,c,false,hit);if(t)d=Math.max(d,t.distanceTo(ctr));}
  return ctr.clone().addScaledVector(direction,d+r*.59);
 }
 const loops=[
  {a:[.956,.241,.192],b:[-.303,.728,.614],ph:.181,n:detail?32:18},
  {a:[.477,-.055,.877],b:[-.405,.861,.275],ph:.187,n:detail?34:19},
  {a:[.987,.156,-.076],b:[.035,.280,.957],ph:.097,n:detail?28:16}
 ];
 for(const [i,loop] of loops.entries()){
  const U=V(...loop.a).normalize(),W=V(...loop.b);W.addScaledVector(U,-U.dot(W)).normalize();
  const path=Array.from({length:loop.n+1},(_,j)=>{
   const a=TAU*j/loop.n+loop.ph,dir=U.clone().multiplyScalar(Math.cos(a)).addScaledVector(W,Math.sin(a));
   const r=.037+(i===2?-.003:.008)+.007*Math.sin(j*2.61+i);
   const p=onStone(dir,r+(i===2?.005:0));return [...p.toArray(),r,.22+Math.sin(a)*.45];
  });
  tube('Continuous ochre strap over the loaded stone',path,
    path.map((_,j)=>j%7===2?'#d6b477':j%4===1?'#aa8b56':'#c4a66b'),detail?8:6,77+i);
  if(detail){
   for(let j=0;j<path.length-2;j+=3){
    const a=path[j],b=lerp(a,path[j+1],.55),d=lerp(a,path[j+1],.38);
    tube('Short irregular braided relief along rope',[[...d.slice(0,3),d[3]+.008],[...b.slice(0,3),b[3]+.003]],j%5===1?['#e5c68e']:['#c5a66d'],7,55+j+i);
   }
  }
 }
 for(const [i,d0] of [[0,[-.40,.91,-.39]],[1,[-.89,.32,-.37]],[2,[.17,.37,.898]]]){
  const dir=V(...d0).normalize(),center=onStone(dir,.059),N=dir.clone().applyAxisAngle(V(1,0,0),tilt);
  const u=(Math.abs(N.z)<.86?V(0,0,1):V(0,1,0)).cross(N).normalize(),v=N.clone().cross(u);
  const loop=[],n=i===0?19:detail?14:9;
  for(let j=0;j<n;j++){
   const a=j/(n-1)*TAU*1.60,r=.020+(i===0?.082:.068)*j/(n-1);
   loop.push([...center.clone().addScaledVector(u,r*Math.cos(a)).addScaledVector(v,r*Math.sin(a)).addScaledVector(N,.016*j/(n-1)).toArray(),(i===0?.029:.024)+.004*Math.cos(a)]);
  }
  tube('Raised curled rope crossing on the inventory',loop,['#9f8050','#d0ad71','#e1bd80','#aa884c'],i===0?8:detail?7:5,37+i);
 }
 const high=Math.max(...P.filter((_,i)=>i%3===1));
 const scaleY=2.315/high;
 // Catalog-facing upper housing stays +Z. The quadrants beneath it sit turned slightly on the tile.
 const turn=new T.Matrix4().makeRotationY(-.285),nv=V();
 for(let i=0;i<platformEnd;i+=3){
  const t=nv.fromArray(P,i).applyMatrix4(turn);P[i]=t.x*.934;P[i+2]=t.z*.934;
  const n=nv.fromArray(N,i).transformDirection(turn);n.x/=.934;n.z/=.934;n.normalize();N[i]=n.x;N[i+1]=n.y;N[i+2]=n.z;
 }
 const positions=[],normals=[],colors=[],finish=[],metal=[],idx=[],lookup=new Map();
 for(let j=0;j<P.length;j+=3){
  const p=[P[j]*1.046,P[j+1]*scaleY,P[j+2]*1.046].map(v=>Math.round(v*1e6)/1e6);
  const n=V(N[j]/1.046,N[j+1]/scaleY,N[j+2]/1.046).normalize().toArray().map(v=>Math.round(v*32767));
  const k=K.slice(j,j+3).map(v=>Math.round(Math.max(0,Math.min(1,v))*65535));
  const f=F.slice(j,j+3),m=M.slice(j/3*2,j/3*2+2),q=[...p,...n,...k,...f,...m].join('/');
  let i=lookup.get(q);
  if(i===undefined){i=positions.length/3;lookup.set(q,i);positions.push(...p);normals.push(...n);colors.push(...k);finish.push(...f);metal.push(...m);}
  idx.push(i);
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(positions,3));g.setAttribute('normal',new T.Int16BufferAttribute(normals,3,true));
 g.setAttribute('color',new T.Uint16BufferAttribute(colors,3,true));g.setAttribute('finish',new T.Uint8BufferAttribute(finish,3,true));g.setAttribute('surface',new T.Uint8BufferAttribute(metal,2,true));g.setIndex(idx);
 g.computeBoundingBox();g.computeBoundingSphere();g.userData.triByPart=triBy;return g;
}
function makeMaterial(T){
 const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:1,metalness:0});
 mat.name='Scattershot compressed pigment and material finish';
 mat.customProgramCacheKey=()=> 'scattershot2-pigment-v2';
 mat.onBeforeCompile=shader=>{
  shader.vertexShader=shader.vertexShader
   .replace('#include <common>',`#include <common>
 attribute vec3 finish;
 attribute vec2 surface;
 varying vec2 ssSurface;
 varying vec3 ssPigmentPosition;
 varying vec3 ssFinish;`)
   .replace('#include <begin_vertex>',`#include <begin_vertex>
 ssPigmentPosition=position;ssFinish=finish;ssSurface=surface;`);
  shader.fragmentShader=shader.fragmentShader
   .replace('#include <common>',`#include <common>
 varying vec2 ssSurface;
 varying vec3 ssPigmentPosition;
 varying vec3 ssFinish;`)
   .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
 roughnessFactor=ssSurface.x;`)
   .replace('#include <metalnessmap_fragment>',`#include <metalnessmap_fragment>
 metalnessFactor=ssSurface.y;`)
   .replace('#include <color_fragment>',`#include <color_fragment>
 if(ssFinish.x>0.004){
  vec3 p=ssPigmentPosition;
  float footprint=length(fwidth(p));
  float aa=1.0-smoothstep(.042,.185,footprint);
  float n=sin(dot(p,vec3(13.3,17.7,10.1))+1.24*cos(dot(p,vec3(29.7,4.0,-27.3))));
  float broad=.63*n+.37*cos(dot(p,vec3(24.1,-22.1,33.1)));
  float vein=sin(46.0*p.x+36.0*p.z+1.6*sin(11.3*p.y+7.2*p.z));
  float carved=sin(67.0*p.x+2.0*p.z+1.24*sin(13.0*p.z));
  float fleck=.115*broad+.11*ssFinish.y*vein+.076*ssFinish.z*carved;
  diffuseColor.rgb*=1.0+fleck*aa*ssFinish.x;
 }`);
 };
 return mat;
}
function resources(T,detail){
 let x=cache.get(T);
 if(!x){x={material:makeMaterial(T),g:new Map()};cache.set(T,x);}
 if(!x.g.has(detail))x.g.set(detail,build(T,detail));
 return [x.g.get(detail),x.material];
}
function tag(o,opts){o.castShadow=opts.castShadow??true;o.receiveShadow=opts.receiveShadow??true;}
export function createScattershot2(T,opts={}){
 const detail=opts.detail!==false,g=new T.Group(),[G,M]=resources(T,detail);
 const mesh=new T.Mesh(G,M);mesh.name='Scattershot · composed static model';tag(mesh,opts);
 g.name='Scattershot · Level 2';g.userData={...scattershot2Spec,detail};g.add(mesh);return g;
}
export function instanceScattershot2(T,placements,opts={}){
 if(!Array.isArray(placements)||placements.some(p=>!p?.isMatrix4))throw new TypeError('Expected THREE.Matrix4 tile placements');
 const root=new T.Group(),detail=opts.detail!==false;root.name='Scattershot 2 · instance batch';root.userData={...scattershot2Spec,detail};
 if(!placements.length)return root;
 const [G,M]=resources(T,detail),mesh=new T.InstancedMesh(G,M,placements.length);placements.forEach((M,i)=>mesh.setMatrixAt(i,M));
 mesh.instanceMatrix.needsUpdate=true;mesh.computeBoundingBox();mesh.computeBoundingSphere();tag(mesh,opts);root.add(mesh);return root;
}
export const batchScattershot2=instanceScattershot2;
export function removeScattershot2(group){group?.removeFromParent();group?.traverse(o=>{if(o.isInstancedMesh)o.dispose?.();});}
