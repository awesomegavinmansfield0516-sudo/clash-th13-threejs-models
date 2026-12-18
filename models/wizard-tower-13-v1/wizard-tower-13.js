// Original static Wizard Tower Level 13, exact catalog unoccupied pose. No game assets.
export const wizardTower13Spec=Object.freeze({id:'wizard-tower-13',level:13,townHall:13,placements:5,footprint:Object.freeze([3,3]),
 origin:Object.freeze([0,0,0]),front:'+Z',mode:'standard',catalogPose:'unoccupied',defaultPose:'occupied',poses:Object.freeze(['occupied','unoccupied'])});
const cached=new WeakMap(),PI=Math.PI;
function geometry(T,F,occupied){
 const V=(x,y,z)=>new T.Vector3(x,y,z),C=(s)=>new T.Color(s),U=V(0,1,0),D=V(0,-1,0),Z=V(0,0,1);
 const pos=[],nor=[],rgb=[],indices=[],vertices=new Map(),normalMatrix=new T.Matrix3(),I=new T.Matrix4();
 let tower=false;
 const M=(x=0,y=0,z=0,rx=0,ry=0,rz=0)=>new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,ry,rz,'YXZ')).setPosition(x,y,z);
 const mm=(A,B)=>A.clone().multiply(B);
 const shade=(s,a=1)=>C(s).multiplyScalar(a);
 const oct=(r,d=r,c=r*.15,x=0,z=0)=>[[-r+c,-d],[r-c,-d],[r,-d+c],[r,d-c],[r-c,d],[-r+c,d],[-r,d-c],[-r,-d+c]].map(([a,b])=>[a+x,b+z]);
 const rect=(r,d=r,x=0,z=0)=>[[-r,-d],[r,-d],[r,d],[-r,d]].map(([a,b])=>[a+x,b+z]);
 const points=poly=>poly.map(a=>new T.Vector2(...a));
 const vec=(p,y)=>V(p[0],y,p[1]);
 const sceneWind=(p,expect)=>p.dot(expect)<0;
 const silhouette=(y)=>1;
 function add(p,n,c,A){
  const v=p.clone().applyMatrix4(A),t=n.clone().applyNormalMatrix(normalMatrix);
  const sc=silhouette(v.y),dy=(silhouette(v.y+.0002)-silhouette(v.y-.0002))/.0004;
  t.set(t.x/sc,t.y-dy*(t.x*v.x+t.z*v.z)/sc,t.z/sc).normalize();
  v.x*=sc;v.z*=sc;
  const rad=Math.hypot(v.x,v.z);if(rad>1.570){v.x*=1.570/rad;v.z*=1.570/rad;}
  if(tower){
   const y=v.y, uplift=.114*Math.exp(-(y-1.38)*(y-1.38)/.272);
   v.x*=.936;v.z*=.944;v.y=.51+(y-.51)*1.190+.093+uplift;
   t.set(t.x/.936,t.y/(1.190-2*(y-1.38)*uplift/.272),t.z/.944).normalize();
  }
  v.multiplyScalar(.942);
  const q=[...v.toArray(),...t.toArray(),c.r,c.g,c.b].map(Math.fround);
  const k=q.map((x,i)=>Math.round(x*(i<3?1e7:1e6))).join(',');
  let x=vertices.get(k);
  if(x===undefined){x=pos.length/3;vertices.set(k,x);pos.push(...q.slice(0,3));nor.push(...q.slice(3,6));rgb.push(...q.slice(6,9));}
  indices.push(x);
 }
 function tri(a,b,c,h,i,j,A=I,e=U,n=null){
  const N=b.clone().sub(a).cross(c.clone().sub(a));
  if(N.lengthSq()<1e-15)return;
  N.normalize();const flip=sceneWind(N,e);if(flip)N.negate();
  const nums=n?.every(v=>v.dot(N)>.62)?n:[N,N,N];normalMatrix.getNormalMatrix(A);
  add(a,nums[0],h,A);
  if(flip){add(c,nums[2],j,A);add(b,nums[1],i,A);}else{add(b,nums[1],i,A);add(c,nums[2],j,A);}
 }
 function quad(a,b,c,d,ca,cb,cc,cd,A,e,n=null){
  tri(a,b,c,ca,cb,cc,A,e,n?[n[0],n[1],n[2]]:null);tri(a,c,d,ca,cc,cd,A,e,n?[n[0],n[2],n[3]]:null);
 }
 function loft(rows,A=I,{top=true,bottom=true,mat=null,variance=.08,height=(y)=>y,finish=null}={}){
  for(let k=0;k<rows.length-1;k++){
   const [y,a,c]=rows[k],[h,b,d]=rows[k+1];
   for(let i=0;i<a.length;i++){
    const j=(i+1)%a.length;
    const wind=V(a[j][1]-a[i][1],0,a[i][0]-a[j][0]);
    const tone=mat?mat(i,k):1+variance*Math.sin(i*1.87+k*.62);
    const ca=shade(c,tone),cb=shade(d,tone);
    const p0=vec(a[i],height(y,a[i],k,i)),p1=vec(a[j],height(y,a[j],k,j)),p2=vec(b[j],height(h,b[j],k+1,j)),p3=vec(b[i],height(h,b[i],k+1,i));
    const f=finish?.(i,k);
    if(F&&f!==undefined&&f!==null){
     // A weathered tonal island is part of the face triangulation, never a coplanar decal.
     const cv=p0.clone().lerp(p1,.38).lerp(p3.clone().lerp(p2,.55),.37);
     const cc=ca.clone().lerp(cb,.37).multiplyScalar(f);
     const ps=[p0,p1,p2,p3],colors=[ca,ca.clone().multiplyScalar(.95),cb,cb.clone().multiplyScalar(1.04)];
     for(let l=0;l<4;l++){const n=(l+1)%4;tri(ps[l],ps[n],cv,colors[l],colors[n],cc,A,wind);}
    }else quad(p0,p1,p2,p3,ca,ca.clone().multiplyScalar(.95+variance*.48),cb,cb.clone().multiplyScalar(1.041),A,wind);
   }
  }
  for(const [k,up]of [[0,false],[rows.length-1,true]]){
   if(up?!top:!bottom)continue;
   const [y,P,c]=rows[k],xyz=P.map((p,i)=>vec(p,height(y,p,k,i)));
   for(const [a,b,e]of T.ShapeUtils.triangulateShape(points(P),[])){
    tri(xyz[a],xyz[b],xyz[e],shade(c,1.012),shade(c,1.04),shade(c,1.0),A,up?U:D);
   }
  }
 }
 function plate(w,d,h,b,colors,A=I,cut=null){
   const co=cut??Math.min(w,d)*.13, bevel=x=>oct(w-x,d-x,Math.max(.003,co-x*.44));
   if(F)loft([[-h/2,bevel(b),colors[0]],[-h/2+b,bevel(0),colors[1]],[h/2-b,bevel(0),colors[1]],[h/2,bevel(b*.67),colors[2]]],A);
   else loft([[-h/2,bevel(b*.55),colors[0]],[h/2-b,bevel(0),colors[1]],[h/2,bevel(b*.55),colors[2]]],A);
 }
 function edge3(poly,front,back,A,cl,side,paint=null){
  const p=poly.map(([x,y],i)=>V(x,y,front(x,y,i))),q=poly.map(([x,y],i)=>V(x,y,back(x,y,i)));
  const sign=Math.sign(poly.reduce((sum,[x,y],i)=>sum+x*poly[(i+1)%poly.length][1]-y*poly[(i+1)%poly.length][0],0));
  for(const [i,j,k]of T.ShapeUtils.triangulateShape(points(poly),[])){
   const colors=[i,j,k].map(k=>paint?paint(p[k],k):C(cl));
   tri(p[i],p[j],p[k],...colors,A,Z);
   tri(q[i],q[k],q[j],shade(side,.91),shade(side,.96),shade(side,.88),A,V(0,0,-1));
  }
  for(let i=0;i<p.length;i++){
   const j=(i+1)%p.length,e=V(poly[j][1]-poly[i][1],poly[i][0]-poly[j][0],0).multiplyScalar(sign);
   const c=shade(side,1+.12*Math.sin(i*1.43));
   quad(p[i],q[i],q[j],p[j],c,c,c,c,A,e);
  }
 }
 const P=(y,r,d,c,s,x=0,z=0)=>[y,oct(r,d,c,x,z),s];
 const paint=(s,i,k=.12)=>shade(s,1+k*Math.sin(i));
 const rockColors=['#211538','#341246','#272450','#372653','#611d6a','#36184e','#51276f','#222449','#691c6c'];
 const rails=[[0,1.240],[.054,1.403],[.221,1.424],[.404,1.363],[.681,1.183],[.945,1.004],[1.145,.847]];
 const spikes=[0,.035,.027,-.015,.008,.048,-.018,.058,.044,-.029,.023,-.036,.060,-.020,.013,.015,-.045,-.003,.028,-.010,.024,.052,-.013,.024];
 const idx=F?Array.from({length:24},(_,i)=>i):Array.from({length:12},(_,i)=>i*2);
 const rockPoly=(y,r,row)=>idx.map(i=>{
   const a=i*2*PI/24+.032*Math.sin(1.9*i+row*.7);
   const dr=spikes[i]+.036*Math.sin(i*.79+row*.41)+.027*Math.cos(i*2.82+row*1.20);
   const rr=Math.min(1.465,r+dr);
   return [Math.cos(a)*rr*(1+.019*Math.sin(row+i*.8)),Math.sin(a)*rr];
 });
 const bed=rails.map(([y,r],k)=>[y,rockPoly(y,r,k),rockColors[[0,2,5,1,2,3,0][k]]]);
 loft(F?bed:bed.filter((_,i)=>![1,4].includes(i)),I,{
  mat:(i,k)=>{
   const a=idx[i]*2*PI/24;
   return 1+.23*Math.sin(i*1.61+k*.39)+.22*Math.max(0,Math.cos(a+.91))-.18*Math.sin(a*k+.46);
  }, finish:(i,k)=>k>0&&k<5?1+.19*Math.sin(2.61*i+k):null,
  height:(y,[x,z],k,i)=>y+(y===0?0:(.042+.064*(y>.4))*Math.sin(idx[i]*1.63+k*.76))-.34*Math.max(0,Math.min(1,(y-.50)/.55))*Math.max(0,z-.25)
 });
 // Broken shale ridges lie tangent to the slope. Their varied rises and directions are intentional;
 // not a ring of evenly spaced spikes. The rear is a plausible continuation of the visible geology.
 const blades=[
  [-166,.93,1.31,.32,.50, .31,.19,0],[-148,1.29,1.23,.40,.59,-.05,.17,3],
  [-131,1.10,1.26,.40,.56,-.24,.14,4],[-108,.91,1.24,.38,.51,.32,.15,5],
  [-87,1.13,1.22,.38,.50,-.12,.15,2],[-70,.86,1.29,.31,.55,.36,.13,7],
  [-49,1.20,1.23,.36,.56,.29,.19,3],[-25,1.54,1.15,.35,.47,.39,.19,4],
  [-6,1.64,1.13,.39,.55,.28,.21,6],[14,1.34,1.21,.34,.58,.55,.19,5],
  [36,1.15,1.25,.51,.70,.55,.19,2],[58,.91,1.24,.49,.67,.59,.22,7],
  [79,.76,1.242,.55,.74,.68,.17,3],[104,.72,1.258,.56,.69,.64,.15,2],
  [127,.94,1.236,.48,.66,.68,.18,7],[146,1.18,1.22,.42,.57,.34,.18,6],
  [164,1.36,1.19,.37,.52,.29,.16,4],[179,1.29,1.19,.40,.56,-.03,.14,5],
 ];
 function splinter(m,extra=false){
  const [deg,h,r,w,d,lean,leanIn,c]=m,a=deg*PI/180;
  // The local width runs across the slope; the tip sweeps along it and leans into the column.
  const extraScale=extra?.85:1;
  const f=mm(M(0,0,0,0,PI/2-a),M(0,0,r-.023));
  const outline=(w,d,dx,dz)=>[
   [-w*.87+dx,-d*.70+dz],[w*.35+dx,-d*.75+dz],[w*.77+dx,-d*.12+dz],
   [w*.72+dx,d*.47+dz],[w*.25+dx,d*.74+dz],[-w*.67+dx,d*.56+dz]
  ];
  const points=[
   [Math.max(.006,.014+(extra?.06:0)),outline(w*.48,d*.46,-.02,-.108),rockColors[2]],
   [h*.16,outline(w*.70,d*.54,-.045,-.060),rockColors[(c+5)%9]],
   [h*.52,outline(w*.62,d*.53,lean*.24,-.051-leanIn*.19),rockColors[c]],
   [h*.79,outline(w*.42,d*.43,lean*.53,-.014-leanIn*.28),rockColors[(c+2)%9]],
   [h,outline(.044*extraScale,.062,lean*.79,-.005-leanIn*.36),rockColors[(c+4)%9]]
  ];
  loft(F?points:points.filter((_,i)=>i!==1),f,{bottom:false,variance:.24,mat:(i,k)=>[.94,1.17,.83,.66,.89,1.19][i]*(1+.12*Math.sin(a*4+k*.72)),
   finish:(i,k)=>k>0&&i%2===0?1+.39*Math.sin(a*7+i+k*2):null});
 }
 for(let i=0;i<blades.length;i++)if(F||![1,3,5,10,14,17].includes(i))splinter(blades[i]);
 // Long front slabs cut diagonally across the exposed bedrock. They follow the rake seen in
 // the catalog, with buried low ends and fractured sharp crests rather than decorative spikes.
 for(const j of [0,1,2,3]){
  const [a,h,r,w,d,l,ss]=[[31,.92,1.081,.52,.59,.52,3],[59,.74,1.108,.58,.78,.66,7],
  [92,.49,1.172,.56,.66,.55,2],[129,.65,1.126,.60,.64,.59,5]][j];
  splinter([a,h,r,w,d,l,.19,ss],true);
 }
 if(F)for(const i of [0,1,2,3,4,5,6,7,8]){
  const a=19+i*18.4, h=.35+(i%3)*.072;
  splinter([a,h,1.180+(i%2)*.018,.21+(i%3)*.022,.31,.38+.04*Math.sin(i),.092,[2,4,0,3,7,6,2,4,1][i]],true);
 }
  // Faulted broad slate sheets across the fore slope. Tail edges disappear into the bedrock;
  // the face colors bend along the crease rather than over it in a uniform paint wash.
  const ramps=[
   {xy:[[-.909,.11,1.043],[-.529,.101,1.265],[-.183,.425,1.350],[.198,.701,1.081],[.072,.734,.962],[-.407,.477,1.188]],c:['#252750','#2f2d5c','#403167','#2a244c']},
   {xy:[[-.518,.09,1.337],[-.173,.088,1.441],[.176,.387,1.414],[.637,.730,.997],[.548,.809,.899],[.030,.486,1.266]],c:['#26234f','#3b2c69','#312960','#211e49']},
   {xy:[[.378,.102,1.301],[.648,.109,1.220],[.910,.439,1.078],[1.079,.869,.736],[.935,.922,.681],[.710,.526,.932]],c:['#2c234c','#472965','#5b3071','#352249']},
   {xy:[[-1.271,.064,.530],[-1.169,.089,.805],[-.887,.426,1.061],[-.655,.721,.962],[-.657,.803,.822],[-.983,.519,.905]],c:['#381447','#4f2463','#4e235f','#2e153f']},
  ];
  for(let j=0;j<ramps.length;j++){
   const o=ramps[j],p=o.xy.map(v=>V(...v)),a=V(0,1,.53),T0=p[0],T1=p[1],P0=p[2],P1=p[3],T2=p[4],T3=p[5];
   const mid=P0.clone().lerp(T3,.57).lerp(P1,.20);mid.y+=.028+.016*Math.sin(j*1.8);
   const [c0,c1,c2,c3]=o.c.map(C);
   if(F){
    tri(T0,T1,mid,c0,c0,c1,I,a);tri(T1,P0,mid,c0,c0,c2,I,a);
    const rip=P0.clone().lerp(P1,.27+.07*Math.cos(j));const deep=mid.clone().lerp(P1,.53);deep.y+=.005;
    const lowColor=c0.clone().lerp(c3,.51),glint=c2.clone().lerp(C(j===2?'#632c76':'#434278'),.19).multiplyScalar(1.16+.08*Math.sin(j*2.3));
    tri(P0,rip,mid,c0,c1,c2,I,a);tri(rip,deep,mid,c1,glint,c2,I,a);tri(rip,P1,deep,c1,lowColor,glint,I,a);
    tri(P1,T2,deep,lowColor,c3,glint,I,a);tri(T2,mid,deep,c3,c2,glint,I,a);
    tri(T2,T3,mid,c3,c1,c2,I,a);tri(T3,T0,mid,c1,c0,c2,I,a);
   }else{
    quad(T0,T1,P0,T3,c0,c0,c2,c1,I,a);quad(T3,P0,P1,T2,c0,c1,c2,c3,I,a);
   }
   for(let k=0;k<p.length;k++){
    const a=p[k],b=p[(k+1)%p.length],an=a.clone().multiply(V(.964,.72,.964)),bn=b.clone().multiply(V(.964,.72,.964));
    const trend=a.clone().add(b).setY(.16).normalize();
    quad(a,b,bn,an,c1,c2,c0,c0,I,trend);
   }
  }
 if(F){
  // Short, irregular skirt chips at selected rock seams. They are solid rock edges, never grass.
  const toes=[
    [-1.27,.31,.484,.127,.137,1],[-1.10,.237,.831,.116,.136,3],[-.868,.20,1.119,.131,.123,7],
    [-.571,.246,1.287,.097,.140,4],[.646,.246,1.248,.119,.142,2],[1.138,.255,.713,.139,.130,5],
  ];
  for(const [x,h,z,w,d,j] of toes){
   const A=M(x,0,z,0,j*1.57),B=oct(w,d,.038);
   const edges=[[.013,B.map(([x,z])=>[x*.8,z*.8]),rockColors[5]],[.069,B,rockColors[(j+5)%9]],
    [h*.59,B.map(([x,z])=>[x*.73+.023,z*.74-.023]),rockColors[j]],[h,B.map(([x,z])=>[x*.22+.052,z*.32-.034]),rockColors[(j+1)%9]]];
   loft(edges,A,{bottom:false,variance:.24,finish:(i,k)=>k===1?1+.24*Math.sin(i*2+j):null});
  }
 }
 tower=true;
 // The low navy skirt and lilac bevel are structural layers, not painted lines around the rock.
 const bodyRing=(r,c,d=1)=>{
  const edge=oct(r*.937,r*d*.943,c*r*1.48);
  return edge.flatMap(([x,z],i)=>{const [a,b]=edge[(i+1)%8];return i%2===0?[[x,z],[(x+a)*.5+(z===b?0:Math.sign(x)*.062),(z+b)*.5+(z===b?Math.sign(z)*.083:0)]]:[[x,z]];});
 };
 const B=(y,r,c,s,d=1)=>[y,bodyRing(r,c,d),s];
 const plinth=[
  B(.536,.837,.29,'#1b2240'),B(.730,.903,.28,'#262949'),B(.844,.871,.27,'#393857'),
  B(.919,.901,.24,'#585476'),B(.960,.935,.24,'#75608b'),B(1.007,.907,.23,'#4f3e68'),
  B(1.090,.874,.25,'#232633'),B(1.171,.899,.25,'#2d2a3e'),B(1.252,.886,.23,'#363144')
 ];
 loft(F?plinth:plinth.filter((_,i)=>![1,3,5].includes(i)),I,{variance:.13,finish:(i,k)=>k<6&&k>1?1+.20*Math.sin(i*2.35+k):null});
 // Tapered blue turret rises between the four dark corner clamps. Surface hues vary by stone course.
 const wall=[
  B(1.188,.884,.28,'#352a47'),B(1.311,.871,.28,'#493254'),
  B(1.541,.858,.29,'#395576'),B(1.746,.861,.28,'#304461'),B(2.058,.890,.28,'#365d81'),
  B(2.309,.853,.27,'#406f9e'),B(2.428,.857,.28,'#527fba'),B(2.462,.811,.29,'#5f8dc8')
 ];
 loft(F?wall:wall.filter((_,i)=>![1,3,6].includes(i)),I,{variance:.15,mat:(i,k)=>[1.02,.86,.94,.97,1.08,1.03,.95,.88][i%8]*(1+.09*Math.sin(i*2.18+k*.68)),
 finish:(i,k)=>[2,3,4,5].includes(k)?1+.30*Math.sin(i*2.6+k*1.44):null});
 for(let j=0;j<4;j++){
  const A=M(0,0,0,0,j*PI/2);
  // Front downturned gold U; rails follow the real armor shape, with angular returns and a shallower side.
  const t=[[-.643,1.686],[-.421,1.648],[-.282,1.624],[-.202,1.556],[-.123,1.375],[-.072,1.326],
           [.070,1.330],[.124,1.381],[.215,1.566],[.296,1.629],[.433,1.653],[.650,1.690]];
  const s=t.map(([x,y],i)=>[x+(j%2?.009:0)*Math.sin(i*.92),y+(j===0?0:.014*Math.sin(i*1.43+j))]);
  const base=s.map(([x],i)=>[x*.982,1.117+.025*Math.sin(i*.61+j)]);
  const field=[...s,...base.reverse()]; 
  const z=(x,y)=>.912+.026*(y-1.30)-.117*Math.pow(Math.abs(x)/.67,1.37);
  edge3(field,z,(x,y)=>z(x,y)-.080,A,'#4c305d','#25273c',(p,i)=>paint(i%5===0?'#61386f':'#4b2d60',i*1.31+j*2,.21));
  const path=F?s:s.filter((_,i)=>![1,4,7,10].includes(i));
  function trim(rows,R,low){
   const a=V(0,0,1),colors=['#4e3617','#684a20','#8c6428','#b78d3a','#ddae53','#795422'];
   for(let i=0;i<rows.length-1;i++){
    const [x,y]=rows[i],[u,v]=rows[i+1];
    const dot=(k,n)=>{
     const w=(.136+.026*Math.sin(k*1.81+j)+.016*Math.cos(k*.81+j)+.029*Math.exp(-17*Math.pow(rows[k][0],2)));
     const xx=rows[k][0],yy=rows[k][1];
     return V(xx,yy+w*[-.44,-.30,.135,.334,.453][n],z(xx,yy)+[.013,.059,.081,.074,.021][n]+(low?.003:0));
    };
    for(let p=0;p<4;p++){
     const a0=dot(i,p),b0=dot(i+1,p),c0=dot(i+1,p+1),d0=dot(i,p+1);
     const c=colors[p],f=.98+.22*Math.sin(i*1.36+p*.40+j*.94);
     if(F&&(i+j+p)%4===0){
      const t=a0.clone().lerp(b0,.35).lerp(d0.clone().lerp(c0,.58),.54);
      const h=shade(c,.91*f),k=shade(colors[p+2],1.01*f),m=shade(i%2===0?'#cba95b':'#69471d',f);
      tri(a0,b0,t,h,h,m,A,a);tri(b0,c0,t,h,k,m,A,a);tri(c0,d0,t,k,k,m,A,a);tri(d0,a0,t,k,h,m,A,a);
     }else quad(a0,b0,c0,d0,shade(c,f*.94),shade(c,f),shade(colors[p+2],f*1.03),shade(colors[p+2],f*.97),A,a);
    }
   }
  }
  trim(path,A,true);
  // The under-ice apron is a set of deep blue stone facets sharing a broken ridge.
  // The high central face catches light and slopes into the true low point above the gold channel.
  const crest=[[-.572,2.313],[-.301,2.411],[-.026,2.438],[.204,2.419],[.463,2.377],[.573,2.313],
               [.563,2.132],[.425,1.935],[.250,1.746],[.131,1.572],[.016,1.534],[-.155,1.579],
               [-.253,1.768],[-.490,1.943],[-.568,2.098]];
  const facet=F?crest:crest.filter((_,i)=>![1,4,7,12].includes(i));
  const faceZ=(x,y)=>.929+.041*(y-2.13)-.184*Math.pow(Math.abs(x)/.632,1.32);
  function on([x,y]){return V(x,y,faceZ(x,y)+.012*Math.sin(4*x+3*y+j));}
  const a0=facet.map(on), peak=on([-.125,2.266]),k0=on([.086,1.981]);peak.z+=.025;k0.z+=.010;
  const decide=(a,b)=>(a.y+b.y)*.5>2.122;
  for(let i=0;i<a0.length;i++){
   const n=(i+1)%a0.length,l=(i+a0.length-1)%a0.length;
   if(decide(a0[l],a0[i])!==decide(a0[i],a0[n]))tri(a0[i],peak,k0,shade('#375778',.96),shade('#537aa2',.96),shade('#3c6282',.96),A,Z);
  }
  const faceColors=['#263f61','#4d77a2','#6195c4','#4979a7','#335977','#2b4868','#2b4668','#314d67','#385978','#3f6483','#2c4e72','#253e60','#294462','#2c4663','#233a5a'];
  for(let i=0;i<a0.length;i++){
   const k=(i+1)%a0.length,q=a0[i],r=a0[k],spine=decide(q,r)?peak:k0;
   const c=paint(faceColors[i],i*1.23+j*.73,.19),u=paint(faceColors[(i+1)%a0.length],i*.7+j,.13);
   const h=shade(i>4&&i<11?'#355b80':'#4b759f',1+.11*Math.cos(i*1.17+j*.8));
   if(F&&(i%4===1||i%4===2)){
    const d=q.clone().lerp(r,.43).lerp(spine,.58);
    const b0=paint(i%2===0?'#5083ae':'#314e70',i*1.31+j*.4,.14);
    tri(q,r,d,c,u,b0,A,Z);tri(r,spine,d,u,h,b0,A,Z);tri(spine,q,d,h,c,b0,A,Z);
   }else tri(q,r,spine,c,u,h,A,Z);
  }
  const ties=mm(A,M(0,0,.023));
  loft([P(1.087,.566,.097,.048,'#252532',0,.765),P(1.149,.576,.093,.055,'#39364a',0,.757)],
     ties,{variance:.12,bottom:false});

 }
 // Corner profiles: broad toe, deep navy shaft, flared angular dark cap, and a wrapped golden tie.
 for(let j=0;j<4;j++){
  const theta=PI/4+j*PI/2,cx=.957*Math.sin(theta),cz=.952*Math.cos(theta)-(Math.cos(theta)>0?.055:0);
  const A=M(cx,0,cz,0,theta+(j%2?.049:-.047));
  const near=Math.cos(theta)>0;const d=j%2===0?.013:-.014,tw=(v)=>v*(1+.043*Math.sin(j*2.52));
  const rows=[
   P(.362,.111,.159,.033,'#171f31',.017,.132),P(.522,.159,.175,.037,'#212938',.010,.126),
   P(.824,.185,.196,.041,'#282e3c',0,.077),P(1.081,.194,.190,.045,'#2d3443',-.014,.023),
   P(1.159,.178,.162,.040,'#242932',-.015,.020),P(1.423,.130,.150,.036,'#262c37',-.018,.018),
   P(1.893,.141,.139,.032,'#232732',-.016,.004),P(2.116,.151,.160,.040,'#252a35',-.016,.005),
   P(2.224,.181,.186,.041,'#262a35',-.017,.008),P(2.333,.208,.232,.044,'#303642',-.015,.020),
   P(2.502+d+(near?0:.012),tw(.216),near?.208:.228,.036,'#434956',-.019,.029),P(2.542+d+(near?0:.014),tw(.182),near?.190:.208,.038,near?'#4c505a':'#535963',-.018,.031)
  ];
  const capPlane=(y,[x,z],k,i)=>y+(y>2.49?((near?.065:.22)*z+.032*x+.012*Math.sin(i*1.4+j)):0);
  loft(F?rows:rows.filter((_,i)=>![1,2,4,6,8,10].includes(i)),A,{
   top:false,bottom:false,variance:.13,mat:(i,k)=>[.87,.78,.83,.93,1.07,.94,.78,.87][i]*(1+.084*Math.sin(i*1.82+j*.97+k*.57)),
   height:capPlane, finish:(i,k)=>k>=4&&[1,4,7].includes(i)?1+.18*Math.sin(j*2.61+i+k):null});
  const [cy,discs]=rows.at(-1);
  const outline=discs.map(([x,z],i)=>V(x,capPlane(cy,[x,z],0,i),z));
  const crown=V(-.025,cy+.007,.020);
  for(let i=0;i<outline.length;i++){
   const q=outline[i],r=outline[(i+1)%outline.length],a=paint(i%3===2?'#3f454f':'#4e525d',i*1.34+j,.16), b=paint('#565a65',i*.94+j*.64,.12);
   if(F&&[1,3,5,7].includes(i)){
    const flake=q.clone().lerp(r,.43+.12*Math.sin(j+i)).lerp(crown,.19+.17*Math.sin(i*1.2));
    const c=paint(i===3?'#656c78':i===7&&j%2===0?'#676b79':'#4b515e',j*2+i,.22);
    tri(q,r,flake,a,b,c,A,U);tri(r,crown,flake,b,shade('#515765'),c,A,U);tri(crown,q,flake,shade('#515765'),a,c,A,U);
   }else tri(q,r,crown,a,b,shade('#4e535d'),A,U);
  }
  // Tapered slate heel connects each column to the masonry rather than leaving a light slot.
  const H=mm(A,M(-.012,0,-.130,0,.028));
  loft([P(.740,.175,.124,.036,'#25334b'),P(1.075,.180,.143,.041,'#30394d',-.010,.009),
        P(1.665,.174,.126,.036,'#2c4059',-.011,.006),P(2.253,.185,.129,.043,'#375171',-.007,-.019)],
        H,{top:false,bottom:false,variance:.18});
  const cuff=[
   P(.835,.178,.184,.047,'#4a3517',-.014,.067),P(.877,.214,.204,.036,'#71501f',-.014,.058),
   P(.977,.225,.204,.044,'#805b21',-.012,.049),P(1.080,.217,.198,.042,'#a17328',-.009,.030),
   P(1.111,.192,.172,.034,'#cc9c42',-.009,.023)
  ];
  loft(F?cuff:cuff.filter((_,i)=>i!==1&&i!==2),A,{variance:.21,
   height:(y,[x,z],k,i)=>y+.12*z+.050*x+.008*Math.sin(i*2.1+j),
   finish:(i,k)=>k>0?1+.21*Math.sin(i*1.11+j*1.35+k):null});
  if(F){
   // Two small scuffs sit within the turned cuff face. They follow its own irregular edge.
   const O=mm(A,M(0,0,.008));
   const lower=[[-.068,.932],[-.011,.940],[.032,.950],[.016,.972],[-.046,.958]];
   edge3(lower,(x,y)=>.222+.036*(y-.930),()=>.209,O,'#85602a','#6a4b28',(p,i)=>paint(i%2?'#bd943f':'#9b7934',i*1.61+j,.19));
   if(j%2===0){
    const t=[[-.097,1.940],[-.082,2.020],[-.053,2.066],[-.052,1.997],[-.080,1.947]];
    edge3(t,(x,y)=>.151+.019*(y-1.97),()=>.143,A,'#475161','#343c4d',(p,i)=>paint('#464d5e',i+j*.87,.19));
   }
  }
 }
 // Seven individually chipped platform plates laid into the slate gallery. The catalog platform is unoccupied.
 const deck=[[-.257,-.850],[.318,-.861],[.662,-.702],[.855,-.324],[.901,-.040],[.843,.248],[.619,.642],
             [.275,.820],[.007,.894],[-.282,.818],[-.669,.634],[-.852,.304],[-.898,-.047],[-.852,-.355],[-.620,-.727]];
 loft([[2.239,deck.map(([x,z])=>[x*.952,z*.948]),'#375f87'],[2.395,deck.map(([x,z])=>[x*1.024,z*1.022]),'#5799cf'],
        [2.449,deck.map(([x,z])=>[x*.988,z*.985]),'#74b9ea'],[2.463,deck,'#213c5a']],I,{variance:.12});
 const tileSites=[[.036,-.034],[-.146,-.683],[-.575,-.241],[.558,-.354],[-.589,.361],[.548,.237],[.014,.657]];
 function clip(poly,px,pz,nx,nz){
  const o=[];
  for(let k=0;k<poly.length;k++){
   const a=poly[k],b=poly[(k+1)%poly.length],s=(a[0]-px)*nx+(a[1]-pz)*nz,t=(b[0]-px)*nx+(b[1]-pz)*nz;
   if(s<=0)o.push(a);
   if((s<=0)!==(t<=0)){const q=s/(s-t);o.push([a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*q]);}
  }
  return o;
 }
 for(let j=0;j<tileSites.length;j++){
  const [x,z]=tileSites[j];let pol=deck;
  for(let k=0;k<tileSites.length;k++)if(k!==j){const [u,v]=tileSites[k];pol=clip(pol,(x+u)/2,(z+v)/2,u-x,v-z);}
  // Earthquake-shaped cracks run through the cold deck. Shared edge nudges use world position,
  // so the same fracture bends on adjacent slabs instead of opening an overlap.
  const bend=([u,v],s=1)=>[u+s*(.022*Math.sin(9.8*v+1.9*u)+.010*Math.sin(16.2*u-5.7*v)),
      v+s*(.021*Math.sin(9.4*u-3.1*v)+.009*Math.cos(18.7*v+4*u))];
  pol=pol.flatMap((a,k)=>{
   const b=pol[(k+1)%pol.length];
   const mid=[(a[0]+b[0])*.50,(a[1]+b[1])*.50];
   return F&&Math.hypot(a[0]-b[0],a[1]-b[1])>.24?[bend(a),bend(mid,1.36)]:[bend(a)];
  });
  const cx=pol.reduce((a,[b])=>a+b,0)/pol.length,cz=pol.reduce((a,[_,b])=>a+b,0)/pol.length;
  const contract=(f)=>pol.map(([a,b])=>[cx+(a-cx)*f,cz+(b-cz)*f]);
  const low=contract(.984+(F?.006*Math.sin(j*2.9):0)),high=contract(.971+(F?.012*Math.cos(j*2.47):0));
  const y=2.493+.006*Math.sin(j*2.52),c=['#a8edff','#8ad1ff','#83cafe','#92d1ff','#83befa','#96d8ff','#8dd1fc'][j];
  // Each top uses its own plane plus faint in-face color breaks. No shader texture or painted image.
  const off=(a,b)=>.045*(a-cx)*Math.sin(j+.9)+.042*(b-cz)*Math.cos(j*.91);
  loft([[2.440,low,'#3a6890'],[y-.016,low,'#5c9bd1'],[y,high,c]],I,{top:false,bottom:false,variance:.1,
       height:(h,[x,z],k)=>h+(k>=1?off(x,z):0)});
  const M0=V(cx+.026*Math.sin(j*4.4),y,cz-.030*Math.cos(j*1.77));
  M0.y+=off(M0.x,M0.z);
  const a=high.map(([x,z])=>V(x,y+off(x,z),z));
  function frost(p,k){
   const center=Math.max(0,1-Math.hypot(p.x+.06,p.z-.05)*1.07), swirling=.092*Math.sin(7*p.x+4*p.z)+.055*Math.cos(k*1.43+j*2.5)+.038*Math.cos(p.x*21-12*p.z+j*2);
   return shade(c,.87+.25*center+swirling);
  }
  for(let i=0;i<a.length;i++){
   const b=a[(i+1)%a.length],A=a[i],q=frost(A,i),r=frost(b,i+1),u=frost(M0,i+2);
   if(F&&(i+j)%3!==1){
    const s=A.clone().lerp(b,.34+.15*Math.sin(i+j)).lerp(M0,.29+.12*Math.cos(j*1.26));
    const cs=frost(s,2*i).lerp(shade(j===0?'#c3f0ff':'#a3d9f6',1.07),.24+.21*Math.sin(i*1.21+j));
    // A cold thin vein tapers away as a facet in the face, not an alpha line.
    if((i+2*j)%5===1){
     const n=A.clone().lerp(b,.21+.09*Math.sin(j)),m=A.clone().lerp(b,.45+.05*Math.cos(i));
     const ti=n.clone().lerp(s,.60).lerp(M0,.19);
     ti.y+=.004; const cx=frost(n,i).lerp(shade('#d9f6ff',1.16),.34);
     const old=q.clone().lerp(r,.44);
     tri(A,n,s,q,cx,cs,I,U);tri(n,ti,s,cx,old,cs,I,U);tri(n,m,ti,cx,old,old,I,U);tri(m,b,ti,old,r,old,I,U);
     tri(b,M0,ti,r,u,old,I,U);tri(M0,s,ti,u,cs,old,I,U);tri(M0,A,s,u,q,cs,I,U);
    }else{tri(A,b,s,q,r,cs,I,U);tri(b,M0,s,r,u,cs,I,U);tri(M0,A,s,u,q,cs,I,U);}
   }else tri(A,b,M0,q,r,u,I,U);
  }
 }
 // Static figure in the separate 2020 occupied launch view. The primary catalog deck is empty.
 if(occupied){
  const A=mm(M(.032,2.494,.046,0,1.156),new T.Matrix4().makeScale(1.18,1.22,1.16));
  const Q=(y,w,d,c,s,x=0,z=0)=>[y,oct(w,d,c,x,z).filter((_,i)=>F||(i!==2&&i!==6)),s];
  const gear='#72378a',gearLit='#a259b0',deep='#402551',warm='#c38d43',bright='#e2b45e';
  const skins=['#9d6238','#bc8051','#d89e64','#e4ae72'];
  const colorFace=(c,i)=>paint(c,i*1.72,.16);
  const boot=([x,z],j)=>{
   const R=mm(A,M(x,0,z,0,j===0?.16:-.068));
   loft([Q(0,.054,.086,.019,'#2a2329',0,.009),Q(.025,.059,.092,.022,'#343035',0,.010),
    Q(.081,.050,.064,.017,'#4d3a36',0,-.009),Q(.118,.042,.051,.015,'#5a3e4a')],R,{variance:.16});
  };
  boot([-.054,.034],0);boot([.052,.021],1);
  const robes=[
   Q(.086,.114,.090,.037,deep,.002,.004),Q(.120,.138,.110,.040,'#65406e',.003,.008),
   Q(.165,.136,.112,.042,gear,.004,.009),Q(.234,.122,.101,.038,'#703884',.006,.003),
   Q(.294,.100,.087,.030,'#673580',.008,-.002),Q(.362,.132,.106,.039,gearLit,.008,-.005),
   Q(.427,.140,.109,.042,gear,.009,-.008),Q(.474,.102,.089,.032,deep,.006,-.008)];
  loft(F?robes:robes.filter((_,i)=>![2,4].includes(i)),A,{variance:.22,finish:(i,k)=>k>1?1+.19*Math.sin(i*2.7+k):null});
  loft([Q(.112,.134,.112,.038,'#704c25',.002,.011),Q(.128,.146,.117,.041,warm,.003,.012),
   Q(.149,.138,.111,.038,bright,.003,.010)],A,{top:false,bottom:false,variance:.18});
  loft([Q(.269,.105,.093,.037,'#684929',.008,.005),Q(.285,.116,.095,.038,'#b5843b',.008,.005),
   Q(.303,.107,.092,.032,bright,.008,.005)],A,{top:false,bottom:false,variance:.14});
  if(F){
   const sash=[[-.020,.269],[.028,.273],[.042,.171],[.015,.151],[-.018,.170]];
   edge3(sash,(x,y)=>.110+.016*(.27-y),()=>.089,A,'#a56b38','#7a5635',(p,j)=>colorFace(j===1?'#cca156':'#a66b30',j));
  }
  const hood=(x,y,z)=>M(x,y,z);
  const topR=[
   Q(.431,.098,.092,.036,'#52296b',.002,-.015),
   Q(.492,.143,.131,.050,'#6e387e',0,-.027),
   Q(.555,.149,.142,.053,'#82429a',-.006,-.046),
   Q(.627,.161,.137,.065,'#9d54aa',-.007,-.065),
   Q(.693,.145,.121,.068,'#a15eb3',-.010,-.064),
   Q(.731,.093,.084,.038,'#a25ab0',.008,-.070),
   Q(.747,.041,.054,.020,'#773d89',.025,-.087)
  ];
  loft(F?topR:topR.filter((_,i)=>![2,4].includes(i)),A,{
   variance:.18,finish:(i,k)=>k>=2?1+.19*Math.sin(i*2.67+k*1.9):null
  });
  // The opening is hood fabric with thick returned edges; the face is a separate inset skin form.
  const hd=[[-.115,.491],[-.145,.548],[-.135,.640],[-.090,.698],[-.033,.716],[.042,.714],[.103,.668],[.132,.590],[.115,.510],[.072,.467],[-.054,.468]];
  const inner=hd.map(([x,y],i)=>[x*.74+.005,(y-.579)*.84+.580]);
  const hum=(x,y)=>.088+.041*Math.max(0,1-Math.hypot(x*3.6,(y-.584)*3.2));
  for(let i=0;i<hd.length;i++){
   const k=(i+1)%hd.length,v=(a,d)=>V(a[0],a[1],hum(...a)+d);
   quad(v(hd[i],0),v(hd[k],0),v(inner[k],.022),v(inner[i],.022),colorFace('#763d8f',i),colorFace(gearLit,k),
       colorFace(i<7?bright:warm,k),colorFace(i<7?warm:deep,i),A,Z);
  }
  const face=[[-.065,.526],[-.087,.578],[-.068,.624],[-.029,.651],[.031,.648],[.079,.624],
   [.089,.568],[.061,.518],[.026,.491],[-.034,.500]];
  edge3(face,(x,y)=>hum(x,y)+.005+.036*Math.max(0,1-Math.hypot(7*x,7*(y-.57))),()=>.084,A,skins[2],skins[0],
    (p,j)=>colorFace(skins[j%4],j));
  // Gold around the visible forehead and a compact warm beard. Back/obscured forms are inferred.
  const beard=[[-.048,.551],[-.050,.521],[-.018,.484],[.024,.474],[.063,.514],[.056,.554],[.021,.540],[-.008,.544]];
  edge3(beard,(x,y)=>hum(x,y)+.048+.019*(.57-y),()=>.092,A,'#a5682e','#6e4424',(p,i)=>colorFace(i%3===0?'#bd8040':'#9b5b2a',i));
  const nose=[[-.021,.585],[.018,.599],[.036,.562],[.018,.543],[-.019,.550]];
  edge3(nose,(x,y)=>.163+(y-.579)*.16,()=>.119,A,'#dc9c60','#97613b',(p,i)=>colorFace(skins[(i+2)%4],i));
  for(const s of [-1,1]){
   const eye=[[-.016,-.004],[.016,-.002],[.015,.008],[-.009,.010]].map(([x,y])=>[x+s*.045,y+.598+(s>0?.002:0)]);
   edge3(eye,()=>.152,()=>.140,A,'#2b2530','#423143');
  }
  const sleeve=[
   [[-.111,.415,-.002],[-.153,.376,.054],[-.105,.406,.150],[-.069,.434,.190]],
   [[ .121,.408,-.015],[ .166,.353,.060],[ .114,.387,.150],[ .078,.417,.192]]
  ];
  function limb(A0,B0,width,clr,isHand=false){
   const a=V(...A0),b=V(...B0),v=b.clone().sub(a),L=v.length();
   const R=mm(A,new T.Matrix4().makeRotationFromQuaternion(new T.Quaternion().setFromUnitVectors(U,v.normalize())).setPosition(a.x,a.y,a.z));
   const c=clr===gear?gearLit:skins[2];
   const a0=[Q(0,width*.90,width*.85,width*.29,clr),Q(L*.25,width,width*.91,width*.30,c),
     Q(L*.80,width*(isHand?.77:.82),width*(isHand?.73:.78),width*.24,clr),Q(L,width*.65,width*.67,width*.23,isHand?skins[1]:deep)];
   loft(F?a0:a0.filter((_,i)=>i!==2),R,{variance:.18,bottom:false,top:isHand});
  }
  for(const points of sleeve){
   limb(points[0],points[1],.064,gear);
   limb(points[1],points[2],.061,gear);
   const hand=points[2],end=points[3];
   limb(hand,end,.043,skins[2],true);
  }
 }
 const g=new T.BufferGeometry();g.name='Wizard Tower 13 / merged vertex colors';
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));
 g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));g.setIndex(indices);g.computeBoundingBox();g.computeBoundingSphere();
 return g;
}
function get(T,detail,pose){
 let c=cached.get(T);
 if(!c){c={g:new Map(),m:new T.MeshStandardMaterial({name:'Wizard Tower 13 / shared vertex colors',vertexColors:true,roughness:.745,metalness:.025})};cached.set(T,c);}
 const k=detail+':'+pose;if(!c.g.has(k))c.g.set(k,geometry(T,detail,pose==='occupied'));
 return {g:c.g.get(k),m:c.m};
}
function takePose(p){if(p==='occupied'||p==='unoccupied')return p;throw new RangeError('Wizard Tower 13 offers the static occupied launch pose and the empty catalog pose.');}
function group(T,detail,batched,pose){
 const g=new T.Group();g.name='Wizard Tower · Level 13 '+(batched?'(instances)':'(catalog pose)');
 g.userData={...wizardTower13Spec,detail,batched,pose};return g;
}
function draw(o,shadows){o.name='Wizard Tower 13 / merged vertex colors';o.castShadow=!!shadows;o.receiveShadow=!!shadows;return o;}
export function createWizardTower13(T,{detail=true,shadows=true,pose='occupied'}={}){
 pose=takePose(pose);const root=group(T,!!detail,false,pose),{g,m}=get(T,!!detail,pose);root.add(draw(new T.Mesh(g,m),shadows));
 const anchor=new T.Object3D();anchor.name='Unused catalog platform anchor';anchor.position.set(0,(.51+(2.493-.51)*1.190+.093+.114*Math.exp(-((2.493-1.38)**2)/.272))*.942,0);root.wizardAnchor=anchor;root.add(anchor);return root;
}
export function instanceWizardTower13(T,matrices,{detail=true,shadows=true,pose='occupied'}={}){
 pose=takePose(pose);const root=group(T,!!detail,true,pose);if(!matrices.length)return root;
 const {g,m}=get(T,!!detail,pose),o=draw(new T.InstancedMesh(g,m,matrices.length),shadows);
 matrices.forEach((t,i)=>o.setMatrixAt(i,t));o.instanceMatrix.needsUpdate=true;o.computeBoundingBox();o.computeBoundingSphere();root.add(o);return root;
}
export function batchWizardTower13(T,placements,options={}){
 return instanceWizardTower13(T,placements.map(p=>{
  if(p?.isMatrix4)return p;if(p?.matrix?.isMatrix4)return p.matrix;
  if(!p||![p.x??0,p.y??0,p.z??0,p.rotation??0].every(Number.isFinite))throw new TypeError('Use a Matrix4, {matrix}, or {x,y,z,rotation} in radians.');
  return new T.Matrix4().makeRotationY(p.rotation??0).setPosition(p.x??0,p.y??0,p.z??0);
 }),options);
}
export function removeWizardTower13(g){g.removeFromParent();g.traverse(o=>{if(o.isInstancedMesh)o.dispose();});g.clear();}
