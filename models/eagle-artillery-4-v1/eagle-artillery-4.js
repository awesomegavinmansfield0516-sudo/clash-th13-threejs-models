// Original procedural Eagle Artillery 4, a static game-display sculpture.
export const eagleArtillery4Spec=Object.freeze({id:'eagle-artillery-4',level:4,townHall:13,placementsAtTH13:1,footprint:Object.freeze([4,4]),origin:Object.freeze([0,0,0]),front:'+Z',unitsPerTile:1,state:'idle'});
const cache=new WeakMap();
const TAU=2*Math.PI;
function build(T,detail){
 const V=(...a)=>new T.Vector3(...a), C=s=>new T.Color(s), P=[],N=[],K=[],triBy={};let role='unclassified';
 const rand=i=>{const n=Math.sin(i*127.1+31.793)*43758.5453123;return n-Math.floor(n);};
 const color=(hex,v=1)=>C(hex).multiplyScalar(v);
 const lerp=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
 function tri(a,b,c,col,mul=1,cols,sub=true){
  const n=V().subVectors(V(...b),V(...a)).cross(V().subVectors(V(...c),V(...a)));
  const area=n.lengthSq();
  if(area<1e-13)return;
  n.normalize();
  const isStone=/foot|slate|granite|shale|coal|stone|plinth/i.test(role);
  const isCrown=/steel cheek|champagne|crown plate|brow armor/i.test(role);
  const visible=/plate|rim|brace|clasp|tip|conduit/i.test(role);
  // Irregular weathering is painted into the vertices, not mapped from the still.
  // Only sizable, near-visible polygons get additional facets.
  if(sub&&detail&&area>(isStone?.015:isCrown?.0048:.22)&&(isStone||isCrown)){
   const seed=(a[0]*17+b[1]*29+c[2]*11+area)*2;
   const w=.22+.12*rand(seed), h=.27+.12*rand(seed+1);
   const d=a.map((q,i)=>q*w+b[i]*h+c[i]*(1-w-h)-n.getComponent(i)*(isStone?.010:.005));
   tri(a,b,d,col,mul,undefined,false);tri(b,c,d,col,mul,undefined,false);tri(c,a,d,col,mul,undefined,false);
   return;
  }
  const colors=cols??[.97,1.015,1.03],clr=color(col,mul);
  let i=0;
  for(const p of [a,b,c]){
   const w=detail?(isStone?.205:isCrown?.191:visible?.128:.043):(isStone?.084:isCrown?.052:.023);
   const t=.54*Math.sin(8.88*p[0]+4.12*p[1]-6.27*p[2]+1.4*Math.sin(7.9*p[2]))+
           .29*Math.cos(17.82*p[0]-13.32*p[1]+8.97*p[2])+.17*Math.sin(24.56*p[0]+9.17*p[2]);
   const goldZone=/yellow|gold|ochre|amber/i.test(role);const hue=detail?(isCrown?.039:isStone?.029:goldZone?.026:.008):.003;
   const peach=role==='Champagne inset face facet'
     ?-.074+.173*Math.exp(-((p[0]+.101)**2/.135+(p[2]-.372)**2/.284)):0;
   const crownWear=isCrown&&detail?(Math.sin(9.19*p[2]+13.07*p[1]-4.77*p[0])*.108+Math.sin(31.4*p[0]+2.8*p[2])*.061)+peach:peach*.62;
   const iceWear=/ice-blue terrace|conduit|icy conduit/i.test(role)?
     (.069*Math.sin(8.47*p[0]-5.87*p[2]+1.5*Math.sin(9*p[1]))+.034*Math.cos(23*p[2]-12*p[0])):0;
   const crownEnd=role==='Split rear champagne crown plate'&&detail?
     -.079*Math.sin(7.0*p[0]+13.1*p[2])+ .079*Math.cos(6.4*p[1]-8.82*p[2]):0;
   const weather=crownWear+iceWear+crownEnd;
   const scuff=detail&&goldZone?(.037*Math.sin(23*p[0]+11*p[1]+4*p[2])+.022*Math.cos(37*p[2]+10*p[1])):0;
   const shade=colors[i++]*(1+w*t+weather+scuff);
   P.push(...p);N.push(n.x,n.y,n.z);
   K.push(clr.r*shade*(1+hue*t),clr.g*shade,clr.b*shade*(1-hue*t));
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
 function plaque(name,poly,at,u,v,depth,bevel,tones,seed=1){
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
   quad(map(q[j],h),map(q[z],h),map(r[z],f),map(r[j],f),k,.89+.18*rand(j*4.21+seed+i*.9));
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
 const rock=['#111b21','#1f2e32','#314447','#546065'];
 
 const gold=['#76501e','#a57b29','#cda63b','#e7bb51'];
 const plum=['#242239','#37374e','#504964','#726583'];
 const gray=['#30323b','#494d5d','#626879','#8c8e9e'];
 const mint=['#30564f','#508a72','#75bc9e','#a2dbbd'];
 const coin=(n,r)=>circle(n,r,Math.PI/n);
 const ice=['#427197','#6897be','#8cc6eb','#a5d9f8'];

 // Chipped dark curtain foot, slate middle and interrupted violet seams.
 const base=oct(3.31,3.48,.61).map(([x,z],i)=>[x+(rand(i+7)-.5)*.09,z+(rand(i+38)-.5)*.098]);
 loft('Recessed irregular obsidian footing',[[.016,bits(base,.856,.814)],[.202,bits(base,.889,.866)],[.545,bits(base,.929,.908)],[.86,bits(base,.862,.868)]],[rock[0],rock[1],gray[0]],'#4d535e','#142129',2.4);
 for(let i=0;i<8;i++){
  const a=TAU*i/8+.28,yaw=Math.PI/2-a,v=.34+(rand(i*5)-.5)*.096;
  const rad=1.426+.061*rand(5+i*6);
  block('Recessed individual plum seam stones',[Math.cos(a)*rad,v,Math.sin(a)*(rad+.021)],
    .516+(rand(i*11)-.50)*.11,.15+rand(i+11)*.07,.29,.047,
    ['#302338','#60274c','#733657','#814769'],{yaw,roll:(rand(80+i)-.52)*.18,jag:.066,seed:i*4});
 }
 loft('Upper slate fascia',[[.665,bits(base,.881,.874)],[.748,bits(base,.917,.930)],[.943,bits(base,.905,.925)],[1.014,bits(base,.857,.876)]],
  ['#292834',['#4c465d','#545468','#5e5b70','#454354'],'#6b687d'],'#827e8d','#343543',7.2);
 const supports=[
  {a:Math.PI/2+.048,x:-.30,z:1.61,w:.53,h:.54,v:0},{a:Math.PI/4+.014,x:1.22,z:1.255,w:.59,h:1.084,v:1},
  {a:0.043,x:1.61,z:-.035,w:.51,h:.951,v:2},{a:-Math.PI/4+.070,x:1.27,z:-1.32,w:.52,h:.86,v:3},
  {a:-Math.PI/2+.110,x:-.05,z:-1.61,w:.63,h:.83,v:4},{a:-3*Math.PI/4+.017,x:-1.24,z:-1.31,w:.49,h:1.01,v:5},
  {a:Math.PI-.042,x:-1.59,z:.04,w:.54,h:.838,v:6},{a:3*Math.PI/4+.020,x:-1.321,z:.965,w:.59,h:.691,v:7}];
 for(const {a,x,z,w,h,v} of supports){
  const radial=[Math.cos(a),Math.sin(a)],tangent=[radial[1],-radial[0]];
  const world=([x0,y,z0])=>{
   const wear=detail?Math.min(1,y*7)*(Math.sin(x0*18.07+v)*.018+Math.sin(z0*14.93+v*1.1)*.024):0;
   return [x+x0*tangent[0]+z0*radial[0],Math.max(0,y+wear),z+x0*tangent[1]+z0*radial[1]];
  };
  const q=[[-w*.61,-.195],[w*.49,-.156],[w*.77,-.063],[w*.84,.121],[w*.49,.288],[-w*.57,.269],[-w*.81,.141],[-w*.75,-.061]]
   .map(([x,z],i)=>[x+(rand(i*7.07+v*17)-.5)*.062,z+(rand(i*11.81+v*23)-.5)*.069]);
  let rows=[
    [0,bits(q,1.05,1.05,-.012,.012)],[.088+h*.013,bits(q,1.10,1.04,-.026,.028)],
    [h*.47,bits(q,1.05,.91,.008,-.021)],[h*.86,bits(q,.91,.90,((v%3)-1)*.039,-.021)],
    [h,bits(q,.681,.662,.021,-.072)]];
  if(!detail)rows=rows.filter((v,i)=>i!==1);
  loft('Obsidian feet and split corner uprights',rows,
    [v%2?'#18232a':'#151c24',['#1b292d','#263838','#26363e','#2f3b45','#202e33'],'#2d3d45',['#36484b','#37484e','#35484a','#263845']],
    v%2?'#3d5759':'#35554e','#11181f',v*18.7,world);
  const yaw=Math.PI/2-a;
  if(detail||v%2===0)for(let l=0;l<(detail?2:1);l++){
   const off=(rand(v*3+l+15)-.5)*w*.54,y=h*(.40+l*.17);
   const t=world([off,y,.221-l*.031-.017*v/7]);
   const tones=l===1||(v%3===1)?mint:['#202a37','#2e3d41','#465053','#59706d'];
   block('Broken malachite and dark shale lip',t,.095+.065*rand(32+l+v),.029+.041*rand(v+l*.63),.039+.035*rand(v*6+l),.015,tones,
     {yaw,roll:(rand(v*8+l)-.55)*.48,pitch:.18+(v%3)*.1,jag:.042,seed:v*18+l});
  }
  if(detail||v%2===1){
   const t=world([v%2?.13:-.08,h*(v===0?.78:.735),.182]);
   const size=.076+rand(v+60)*.067;
   plaque('Mint mineral fracture on an exposed stone flank',
    [[-size*.8,-.035],[size*.86,-.029],[size*.28,.061],[-size*.13,.033]],t,
    [tangent[0],0,tangent[1]],[0,1,0],.098,.20,
    ['#305448','#437b6a','#74b8a0',v%3===0?'#71ab9e':'#8ed9b6'],77+v);
  }
  if(detail&&v%3!==0){
   const scale=.047+rand(v+72)*.041;
   const ctr=world([-.074+rand(v+39)*.15,h*(.30+rand(v+79)*.45),.200]);
   plaque('Dark cleft in the outer stone',
    [[-scale*.67,-.125],[-scale*.16,-.058],[-scale*.55,-.014],[scale*.05,.037],[scale*.54,.082],
     [scale*.70,.073],[scale*.32,.011],[-scale*.26,-.021],[-scale*.07,-.058],[-scale*.57,-.128]],ctr,
    [tangent[0],0,tangent[1]],[0,1,0],.045,.11,
    ['#16282a','#203139','#3c5960',v%2?'#1b292f':'#253338'],64+v);
  }
  // Violet side shards are between, not laid over, the outer foot face.
  if(v%2||detail){
   const t=world([w*.58,.04,.072]);
   block('Irregular violet granite toe',t,.20+rand(v)*.07,.47+rand(v*4)*.16,.291,.06,
     ['#222331','#39343f','#494451','#5b5263'],{yaw,roll:-.13+(v%3)*.067,jag:.057,seed:v});
  }
 }

 // Ice terrace captured between the stone and segmented ochre castings.
 const terrace=oct(2.70,2.81,.50);
 loft('Beveled silver-gray terrace collar',[[.773,bits(terrace,1,1)],[.91,bits(terrace,1.034,1.025)],[1.119,bits(terrace,.988,1.005)],[1.217,bits(terrace,.931,.952)]],
   ['#383247',['#484357','#575468','#6a6778','#50485c'],'#686f82'],'#95919a','#414557',42);
 loft('Ice-blue terrace sealed in its slot',[[1.150,bits(terrace,.911,.93)],[1.241,bits(terrace,.937,.975)],[1.293,bits(terrace,.891,.92)]],
   ['#4f7da5','#608eac'],'#8cc5e5','#4b6586',12);
 const front=oct(1.197,.565,.148).map(([x,z],i)=>[x+(rand(i+23)-.5)*.058,z+(rand(i+5)-.5)*.047]);
 const panelMatrix=new T.Matrix4().makeRotationY(-.68),panelV=V();
 const panel=q=>panelV.set(...q).applyMatrix4(panelMatrix)
  .add(V(-1.305,.078+.056*Math.max(0,q[1]),1.086)).toArray();
 loft('Layered gray foreground plinth plate',[[.753,bits(front,.88,.93)],[.881,bits(front,.962,.947)],[.966,bits(front,1.057,1.03)],[1.123,bits(front,1.012,.982)],[1.206,bits(front,.921,.903)]],
  ['#3f4152','#676876','#83858e','#939399'],'#afabb0','#3d414d',27.31,panel);
 for(const j of [-1,1]){
  const q=[[-.187,-.161],[.162,-.139],[.211,-.071],[.236,.122],[.145,.224],
   [-.119,.229],[-.235,.145],[-.216,-.053]];
  const y=j<0?1.385:1.442;
  const r=([x,y,z])=>panel([x+j*.693,y-.070,z+.011]);
  const bands=[[.009,bits(q,1.08,.96,(j<0?.025:-.023),.014)],[.119,bits(q,1.01,1.010,0,.022)],
   [y*.48,bits(q,.885,.947,-j*.026,-.011)],[y*.858,bits(q,1.015,.873,j*.021,-.014)],[y,bits(q,.785,.801,.008,-.055)]];
  loft('Tall fractured guard flanking the foreground plinth',detail?bands:bands.filter((p,k)=>k!==1),
    ['#121b24',['#16252f','#273a40','#34514e','#1b3033'],'#253e44',['#2b414a','#324c4f','#41635b']],
    j<0?'#4c6c61':'#3a5e58','#101b23',8.03+j,r);
  const flake=[[-.067,-.048],[.098,-.011],[.062,.039],[-.015,.024]];
  const o=r([j*.015,y*.835,.201]);
  if(detail)plaque('Embedded mint fracture at the pier shoulder',flake,o,
    [.777,0,.629],[0,1,0],.063,.19,['#27474a','#4a7469','#77b39f','#8adaae'],118+j);
 }
 const backWall=oct(.90,.50,.089);
 loft('Inset gray support on the far rim',[[.865,bits(backWall,.951,1,1.22,.58)],[1.071,bits(backWall,.951,.96,1.236,.56)],[1.172,bits(backWall,.895,.903,1.23,.55)]],
  ['#4f505f','#717583'],'#8f8e9a','#4d4753',14);
 const braces=[
  [-1.407,1.123,.783,-.77,.002], [-.591,1.114,1.287,-.57,.047],
  [-1.199,1.065,.286,-Math.PI/2,.018],[1.235,1.056,.76,.89,-.03],
  [-.970,1.084,-1.04,-2.42,.033],[1.00,1.11,-1.11,2.34,-.023]];
 for(const [x,y,z,yaw,roll] of braces){
  const s0=[[-.190,-.159],[.104,-.184],[.208,-.091],[.184,.139],[.067,.206],[-.154,.191],[-.226,.059]];
  const raw=s0.map(([a,b],i)=>[a+(rand(i*1.76+x*43)-.5)*.052,b+(rand(i+z*62)-.5)*.074]);
  const L=new T.Matrix4().makeRotationFromEuler(new T.Euler(.137+z*.032,yaw,roll)), w=V(),ref=V(x,y-.020,z);
  const mp=p=>w.set(...p).applyMatrix4(L).add(ref).toArray();
  loft('Segmented gold clasp folded around the ice rim',[[0,bits(raw,.851,.929)],[.108,bits(raw,1.007,.964)],
    [.255,bits(raw,.964,.989,-.005,-.006)],[.294,bits(raw,.815,.785,.008,-.023)]],
    ['#725021',['#9a6d24','#bb902c','#cba338','#a77a26'],'#dab23f'],'#e2b745','#69491f',58+x,mp);
 }
 for(const k of [-1,1]){
  block('Solid lilac bearing tower',[k*.668,1.219,.006],.495,.831,.79,.11,plum,{yaw:k*.07,roll:-k*.16,jag:.051,seed:22+k});
  const support=[[-.344,-.226],[.083,-.254],[.311,-.128],[.317,.068],[.184,.228],[.075,.288],[-.257,.237],[-.356,.081]];
  const M=new T.Matrix4().makeRotationFromEuler(new T.Euler(.097,k*.238,k*.081)),v=V(),C=V(k*.708,1.273,.603);
  const trans=p=>v.set(...p).applyMatrix4(M).add(C).toArray();
  loft('Angular gold relief in the shoulder saddle',[[0,bits(support,.915,.997)],[.108,bits(support,1.023,1.00)],
   [.207,bits(support,.954,.968)],[.291,bits(support,.781,.887,.032,-.047)]],
   ['#7d5826',['#ab7c2c','#9a7430','#bd942f','#bb8e2e'],'#d0a838'],'#d7ae43','#74541e',89+k,trans);
  const bracket=oct(.364,.475,.086);
  const bM=new T.Matrix4().makeRotationFromEuler(new T.Euler(.195,k*.110,k*.051)),bv=V();
  const t=p=>bv.set(...p).applyMatrix4(bM).add(V(k*.328,0,.723)).toArray();
  loft('Long pale-lilac head support',[[1.218,bits(bracket,.877,1.028)],[1.448,bits(bracket,1.037,.972)],
   [1.877,bits(bracket,1,.981,.01,.00)],[1.967,bits(bracket,.825,.805,.019,-.023)]],
   ['#49394d','#645870','#97899c'],'#baadbc','#3c3a4b',112+k,t);
 }
 for(const k of [-1,1]){
  const U=[0,-.33,-.944],up=[0,.944,-.33];
  const q=[[-.435,-.372],[.302,-.330],[.508,-.113],[.447,.39],[.177,.443],[-.239,.392],[-.489,.175]];
  plaque('Inclined gold-backed shoulder brace',q,[k*.684,1.935,-.515],U,up,.205,.106,
   ['#725320','#a77d2a','#cfaa3f','#d7ad44'],78+k);
  plaque('Raised pale inside of the shoulder brace',q.map(([x,y])=>[x*.872,y*.934]),[k*.784,1.938,-.508],U,up,.130,.112,
   ['#555465','#868299','#c0b6c7','#e0cfd9'],81+k);
  plaque('Dark violet band on shoulder brace',q.map(([x,y])=>[x*.665,y*.73]),[k*.856,1.945,-.499],U,up,.024,.12,
   ['#5b506d','#847697','#bbaaca','#b2a1bb'],84+k);
  if(detail) plaque('Irregular worn seam in a nested shoulder plate',
   [[-.376,.098],[-.330,.188],[-.212,.297],[-.153,.303],[-.146,.284],
    [-.223,.275],[-.298,.195],[-.356,.099]],[k*.857,1.946,-.500],U,up,.032,.12,
   ['#6d5e78','#867488','#bca9bc','#cec3d2'],87+k);
 }
 loft('Central charcoal body',[[1.23,oct(1.25,1.67,.28)],[1.377,oct(1.381,1.723,.31)],[1.698,bits(oct(1.29,1.64,.32),1,1,.0,-.11)],[1.934,bits(oct(1.06,1.47,.28),1,1,0,-.14)]],
  ['#35444d','#45515a','#5a6674'],'#717986','#313743',13);

 // Swept wing fans. The same rearward sweep projects kept broad on the near side
 // and almost edge-on on the far side in the catalog camera.
 for(const k of [-1,1]){
  const mid=[k*.961,k<0?2.082:1.873,k<0?.384:.171];
  const u=[k*.657,0,-.754],up=[0,1,0];
  const shield=[[-.44,-.34],[-.555,-.11],[-.549,.22],[-.37,.47],[-.124,.567],[.192,.493],[.426,.266],[.477,-.08],[.34,-.312],[.10,-.417]];
  for(let j=0;j<4;j++){
   const length=[1.27,1.17,.963,.736][j]+(k<0?.196:.01),low=.273-.173*j,rise=(k<0?.178:.454)-.068*j;
   const wav=(rand(j*4+k)-.5)*.06;
   const t=[k*(.963+.016*j),(k<0?2.037:1.946)+.010*(j&1),(k<0?.408:.201)+j*(k>0?.113:.006)];
   const feather=[[.076,low-.179],[.093,low+.103],[length-.077,low+rise+.103],[length+.018,low+rise+.072],[length+.032,low+rise-.052],
    [length-.125,low+rise-.137],[.30,low-.126]];
   plaque('Dark sculpted fan feather',feather,t,u,up,.167-.011*j,.11,
    k>0&&j===0?['#5d6272','#878c97','#b4bac1','#bbc2cc']:['#141e28','#283844','#556367','#344245'],8+j*2+k);
   const s=length*.735;
   const edge=[[.13,low+.086],[s,low+rise*.78+.112],[length-.200,low+rise+.103+wav],[length-.193,low+rise+.029],
    [s-.078,low+rise*.77+.009],[.14,low-.006]];
   const tn=[t[0]-.073,t[1]+.019,t[2]+(k<0?.050:-.068)];
   plaque('Silvery bevel line on each feather',edge,tn,u,up,.046,.13,['#535d6e','#969ca7','#c7cbd2','#dddadb'],28+j);
   const tip=[[length-.251,low+rise+.066],[length-.091,low+rise+.125],[length+.023,low+rise+.089],[length+.044,low+rise-.055],[length-.102,low+rise-.129],[length-.249,low+rise-.145]];
   plaque('Faceted gold feather tip',tip,t,u,up,.21-.01*j,.154,gold,93+j+11*k);

  }
  // Bearing discs run parallel to Z/Y. Front of each is the outer X side.
  const U=k<0?[.491,0,.871]:[.186,0,-.983],W=[0,1,0], shell=shield.map(([x,y])=>[x*(k<0?.978:.91),y*(k<0?1:.96)]);
  function rim(poly,x,y,z,d,b,tones,name){
   const nearRim=k<0&&/wing rim|wing hub|carrier/.test(name);
   const seatY=y+(k<0?(nearRim?.055:.074):-.145);
   const seatZ=z+(k<0?.223:.014)+(x-.95)*(k<0?.478:.182)+(nearRim?.105:0);
   plaque(name,poly,[k*(x+(k<0?-.057:.013)),seatY,seatZ],U,W,d,b,tones,11+k);
  }
  rim(shell,.952,mid[1]+(k>0?.145:0),.165,.167,.077,['#76501e','#ba902e','#d8af3b','#ecc653'],'Raised gold bracket along wing rim');
  rim(shell.map(([x,y])=>[x*.895,y*.899]),1.048,mid[1]+(k>0?.145:0),.167,.146,.090,['#2e273c','#3f3651','#766680','#635671'],'Violet inset surrounding wing hub');
  rim(shell.map(([x,y])=>[x*.743,y*.754]),1.119,mid[1]+(k>0?.130:-.014),.158,.112,.13,['#242638','#333849','#565c71','#484959'],'Graphite axle carrier plate');
  const cy=(n,r,ph=.25)=>Array.from({length:n},(_,j)=>[Math.cos(TAU*j/n+ph)*r,Math.sin(TAU*j/n+ph)*r]);
  rim(cy(8,.382),1.229,2.067,.207,.214,.16,['#487db2','#6db3e8','#b2e6ff','#65afe9'],'Ice-blue faceted axle cap');
  rim(cy(7,.224),1.373,2.059,.208,.089,.19,['#101e26','#28343e','#38515a','#233137'],'Inset graphite hub center');
  if(k>0)rim(cy(7,.196),1.449,2.057,.259,.122,.23,['#152129','#25343d','#3b4e56','#26363f'],'Visible far graphite cap face');
  if(detail)for(const [dy,dz] of [[.230,-.130],[-.174,-.199],[.043,.224]]){
   const q=[[.0,.014],[.077,.025],[.052,-.009],[-.026,-.016],[-.033,.000]];
   rim(q,1.280,2.065+dy,.205+dz,.017,.11,['#356285','#5e97bb','#a4daf9','#91c4e8'],'Unequal frost accents at axle cap edge');
  }
  // Frozen conduits are visibly routed into the front stone; no hidden mechanism.
  const route=k<0?[
   [-1.218,1.914,.557,.098],[-1.226,1.728,.595,.101],[-1.231,1.511,.671,.112],
   [-1.214,1.374,.817,.114],[-1.126,1.333,.971,.110],[-1.005,1.303,1.095,.111],
   [-.894,1.312,1.338,.115],[-.996,1.247,1.535,.110],[-1.024,1.098,1.611,.108],[-1.031,1.047,1.614,.092]
  ]:[
   [1.245,1.733,.229,.094],[1.299,1.573,.354,.101],[1.345,1.431,.426,.108],
   [1.493,1.357,.568,.107],[1.613,1.292,.745,.107],[1.653,1.220,.869,.112],
   [1.612,1.094,1.012,.114],[1.554,.984,1.116,.108],[1.526,.942,1.156,.092]
  ];
  tube('Ice conduit seated in both collars',route,ice.map((c,i)=>['#6fb7ea','#9fdbff','#7fc2ee','#7ebbee'][i]),detail?10:7,37+k);
  if(detail){
   for(let i=0;i<route.length-1;i++) for(const z of i%3===0?[.22,.67]:i%3===1?[.32,.76]:[.46]){
    const q=lerp(route[i],route[i+1],z),v=lerp(route[i],route[i+1],Math.min(1,z+.115));
    tube('Narrow varied crystal ribs',[[...q.slice(0,3),q[3]+(.010+rand(i+z)*.011)],[...v.slice(0,3),v[3]+.010]],z>.6?['#83c4f2']:['#b5e1ff'],9,i*1.27+z);
   }
  }else for(const i of [1,4,7]){
   const q=lerp(route[i],route[Math.min(i+1,route.length-1)],.46),v=lerp(route[i],route[Math.min(i+1,route.length-1)],.82);
   tube('Large icy conduit cuffs',[[...q.slice(0,3),q[3]+.017],[...v.slice(0,3),v[3]+.012]],['#80bce5'],7,12+i);
  }
 }

 // Fixed eagle sculpture: closed gray cheeks, lilac brow, split champagne crest
 // and the angled gold beak. Viewed at idle only, with no functional interior.
 const headY=2.226,headZ=.112;
 const hmatrix=new T.Matrix4().makeRotationX(.42),hv=V();
 const h=(p)=>hv.set(...p).applyMatrix4(hmatrix).add(V(0,headY,headZ)).toArray();
 function hblock(name,at,w,height,d,bevel,col,opts={}){
  const loc=h(at);block(name,loc,w,height,d,bevel,col,{...opts,pitch:.42+(opts.pitch??0)});
 }
 const headA=[[-.57,-.57],[-.29,-.77],[.32,-.745],[.61,-.495],[.665,.118],[.514,.55],[.254,.804],[-.245,.825],[-.523,.627],[-.637,.26]];
 loft('Closed tapered steel cheeks and head',[[-.35,bits(headA,.86,.87,0,-.012)],[-.22,bits(headA,1.01,.99,0,-.022)],[.095,bits(headA,1,.99,0,-.03)],[.316,bits(headA,.822,.873,.009,-.077)]],
   ['#233038',['#404e57','#4f5d66','#586670','#43515e','#68757c'],'#687782'],'#83909a','#3b4650',41,h);
 const brow=[[-.535,-.642],[-.336,-.784],[.333,-.779],[.536,-.565],[.579,.190],[.407,.582],[.210,.699],[-.273,.685],[-.49,.483],[-.567,.33]];
 loft('Distinct violet brow armor around face',[[.226,bits(brow,1.003,1.007)],[.377,bits(brow,1.047,1.019)],[.473,bits(brow,.847,.864)]],
   ['#514b69',['#665c83','#796b95','#766790','#615781']],'#877798','#4c435e',13,h);
 const upper=[[-.282,-.198],[-.216,-.262],[.113,-.235],[.275,-.129],[.364,.205],[.311,.524],[.164,.705],[-.064,.748],[-.241,.651],[-.312,.243]];
 loft('Champagne inset face facet',[[.388,bits(upper,1.05,.992)],[.485,bits(upper,1,1)],[.528,bits(upper,.902,.910,.018,-.021)]],
   ['#715f68',['#a88780','#bca08f','#ab9184']],'#d4b39d','#7a6b67',19,h);
 // Sculpted gold cheek-beak. A tapered closed cover, not a working assembly.
 role='Tapered gold beak with dark lower facet';
 const billSections=[
 [.480,[[-.405,-.158],[-.432,.102],[-.285,.342],[.005,.395],[.328,.317],[.398,.106],[.369,-.133],[.00,-.221]]],
 [.733,[[-.386,-.108],[-.364,.165],[-.241,.365],[.020,.445],[.282,.379],[.379,.168],[.355,-.083],[.03,-.168]]],
 [.979,[[-.220,.006],[-.218,.188],[-.132,.326],[.052,.413],[.192,.337],[.259,.203],[.243,.021],[.059,-.077]]],
 [1.216,[[-.053,.091],[-.042,.168],[.004,.242],[.075,.266],[.148,.217],[.163,.161],[.144,.087],[.064,.043]]]
 ];
 const billPalette=['#79612e','#ac873c','#cba24c','#dcb34a','#d9ae45','#b8913b','#87692e','#63492d'];
 const bp=([x,y],z)=>{
  const t=Math.max(0,z-.477),Y=y-.228*t+.182-.39*Math.max(0,y-.100),D=(z-.477)*.833+.566;
  return h([x*(1-.119*t)+.031,Y,D]);
 };
 for(let i=0;i<billSections.length-1;i++){
  const [z,A]=billSections[i],[Z,B]=billSections[i+1];
  for(let j=0;j<A.length;j++){
   const k=(j+1)%A.length;
   quad(bp(A[k],z),bp(A[j],z),bp(B[j],Z),bp(B[k],Z),billPalette[j],.91+.14*rand(i*7+j),undefined,j%3===0);
  }
 }
 cap2(billSections[0][1],p=>bp(p,billSections[0][0]),true,'#52412a');
 cap2(billSections.at(-1)[1],p=>bp(p,billSections.at(-1)[0]),false,'#937437');
 for(const k of [-1,1]){
  // These profiles are art-facing surface masses. They do not describe machinery.
  const backPoly=[[-.168,-.476],[.090,-.529],[.191,-.459],[.173,-.083],[.096,.329],[-.125,.355],[-.163,.218],[-.181,-.137]];
  for(let j=0;j<2;j++){
   const x=k*(j?.371:.152),S=bits(backPoly.map(([a,b],i)=>[
    a+(rand(118*i+21*j+18*k)-.50)*.053,
    b+(rand(93*i+28*j+10*k)-.50)*.075]),j?.736:1.04,j?.915:1.088);
   const at=[x,.436+(j===0?.033:-.063),-.590+(j===0?-.104:-.003)];
   loft('Split rear champagne crown plate',[[at[1]-.112,bits(S,1,1,x,at[2])],[at[1]+.085,bits(S,1.032,.985,x,at[2])],
    [at[1]+.181,bits(S,.851,.853,x+ k*.011,at[2]-.044)]],['#62534d',['#a58c7d','#9a8176','#a78978','#b79888']],
     j===0?'#c7a68d':'#ac907e','#4d4546',77+j*3+k,h);

  }
  const sideBody=[[-.584,-.196],[-.338,-.250],[.221,-.252],[.467,-.153],
   [.573,-.005],[.479,.149],[.148,.226],[-.434,.198],[-.622,.067]];
  plaque('Angled broad steel cheek plate',sideBody,h([k*.547,.095,.064]),
   [0,-.406,.914],[0,.914,.406],.154,.183,['#374753','#556775','#89969d','#697a87'],123+k);
  const sideQuad=[[-.229,-.051],[.273,-.073],[.427,-.031],[.210,.047],[-.191,.060],[-.279,.024]];
  plaque('Dark narrow cheek seam',sideQuad,h([k*.572,.172,.349]),[0,-.406,.914],[0,.914,.406],.042,.125,
     ['#202836','#303b45','#4f5c63','#3f4c56'],105+k);
  const edge=[[-.450,-.065],[.282,-.057],[.453,-.018],[.413,.042],[-.408,.056],[-.558,.008]];
  plaque('Pale sloping outer shoulder edge',edge,h([k*.599,.320,.177]),[0,-.406,.914],[0,.914,.406],.054,.17,
     ['#4c5561','#77808c','#a5a9af','#a9acb1'],114+k);
  if(detail)plaque('Worn ash inset at side of sculpted head',
   [[-.221,-.113],[.244,-.085],[.291,.002],[.051,.092],[-.165,.067]],h([k*.567,.070,.32]),
   [0,-.406,.914],[0,.914,.406],.034,.14,['#35424b','#435160','#626e78','#586875'],112+k);
  if(detail){
   for(let i=0;i<2;i++)hblock('Unequal shallow steel-joint chips',[k*(.536-i*.041),.354-i*.019,.438-i*.213],.072,.043,.118,.019,
    ['#66727a','#879396','#a5a8a8','#969a9e'],{yaw:k*.16,roll:k*.22,jag:.029,seed:110+i});
  }
 }
 // Occluded rear cap and faceted feet are visual continuations only.
 const rearPolygon=oct(1.354,.65,.13);
 loft('Plausible closed rear cover',[[1.249,bits(rearPolygon,1.12,1.03,0,-.924)],[1.373,bits(rearPolygon,.994,.993,0,-.941)],[1.665,bits(rearPolygon,.866,.960,0,-.920)],[1.726,bits(rearPolygon,.801,.842,0,-.91)]],
   ['#252c3b','#40384b','#5c4d68'],'#766982','#303145',88);
 for(const k of [-1,1]){
  const q=oct(.292,.454,.061);
  loft('Closed inferred rear seat buttress',[[1.217,bits(q,.942,1.108,k*.571,-.793)],
   [1.354,bits(q,1.035,1.031,k*.582,-.796)],
   [1.606,bits(q,.798,.871,k*.523,-.817)]],
   ['#342b44','#53445e'],'#73617a','#32303e',173+k);
 }
 if(detail)for(let i=0;i<6;i++){
  const j=i%3,k=i<3?-1:1;
  block('Uneven rear trim fracture',[k*(.22+j*.23),1.390+j*.023,-1.232],.081+.019*rand(i),.041,.031,.014,['#303039','#514957','#716378','#81798b'],{yaw:k*.2,roll:k*(.2-.037*i),jag:.034,seed:101+i});
 }

 const positions=[],normals=[],colors=[],idx=[],lookup=new Map();
 for(let j=0;j<P.length;j+=3){
  const py=P[j+1],u=Math.max(0,Math.min(1,(py-.53)/.99)),f=.854*(.920+.080*u*u*(3-2*u));
  const slope=.854*.080*6*u*(1-u)/.99;
  const p=[P[j]*f,py,P[j+2]*f].map(v=>Math.round(v*1e6)/1e6);
  const x=N[j]/f,z=N[j+2]/f;
  const n=V(x,N[j+1]-slope*(x*P[j]+z*P[j+2]),z).normalize().toArray().map(v=>Math.round(v*32767));
  const k=K.slice(j,j+3).map(v=>Math.round(Math.max(0,Math.min(1,v))*65535));
  const q=[...p,...n,...k].join('/');
  let i=lookup.get(q);
  if(i===undefined){i=positions.length/3;lookup.set(q,i);positions.push(...p);normals.push(...n);colors.push(...k);}
  idx.push(i);
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(positions,3));g.setAttribute('normal',new T.Int16BufferAttribute(normals,3,true));
 g.setAttribute('color',new T.Uint16BufferAttribute(colors,3,true));g.setIndex(idx);
 g.computeBoundingBox();g.computeBoundingSphere();g.userData.triByPart=triBy;return g;
}
function resources(T,detail){
 let x=cache.get(T);
 if(!x){x={material:new T.MeshStandardMaterial({vertexColors:true,roughness:.86,metalness:.045}),g:new Map()};cache.set(T,x);}
 if(!x.g.has(detail))x.g.set(detail,build(T,detail));
 return [x.g.get(detail),x.material];
}
function tag(o,opts){o.castShadow=opts.castShadow??true;o.receiveShadow=opts.receiveShadow??true;}
export function createEagleArtillery4(T,opts={}){
 const detail=opts.detail!==false,g=new T.Group(),[G,M]=resources(T,detail);
 const mesh=new T.Mesh(G,M);mesh.name='Eagle Artillery · composed static model';tag(mesh,opts);
 g.name='Eagle Artillery · Level 4';g.userData={...eagleArtillery4Spec,detail};g.add(mesh);return g;
}
export function instanceEagleArtillery4(T,placements,opts={}){
 if(!Array.isArray(placements)||placements.some(p=>!p?.isMatrix4))throw new TypeError('Expected THREE.Matrix4 tile placements');
 const root=new T.Group(),detail=opts.detail!==false;root.name='Eagle Artillery 4 · instance batch';root.userData={...eagleArtillery4Spec,detail};
 if(!placements.length)return root;
 const [G,M]=resources(T,detail),mesh=new T.InstancedMesh(G,M,placements.length);placements.forEach((M,i)=>mesh.setMatrixAt(i,M));
 mesh.instanceMatrix.needsUpdate=true;mesh.computeBoundingBox();mesh.computeBoundingSphere();tag(mesh,opts);root.add(mesh);return root;
}
export const batchEagleArtillery4=instanceEagleArtillery4;
export function removeEagleArtillery4(group){group?.removeFromParent();group?.traverse(o=>{if(o.isInstancedMesh)o.dispose?.();});}
