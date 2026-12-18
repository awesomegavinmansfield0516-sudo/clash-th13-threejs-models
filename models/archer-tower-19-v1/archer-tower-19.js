// Original procedural, intact TH13 Archer Tower 19. No meshes, images or textures from the game.
// The fighting deck is open and deliberately unoccupied, as in the standard catalog still.
export const archerTower19Spec=Object.freeze({id:'archer-tower-19',level:19,townHall:13,placements:8,
 footprint:Object.freeze([3,3]),origin:Object.freeze([0,0,0]),front:'+Z',mode:'standard',
 states:Object.freeze(['standard']),archerAnchor:Object.freeze([0,2.141,0])});
const cached=new WeakMap(),PI=Math.PI;
function geometry(T,F){
 const V=(x,y,z)=>new T.Vector3(x,y,z),C=(s)=>new T.Color(s),U=V(0,1,0),D=V(0,-1,0),Z=V(0,0,1);
 const pos=[],nor=[],rgb=[],indices=[],vertices=new Map(),normalMatrix=new T.Matrix3(),I=new T.Matrix4();
 const M=(x=0,y=0,z=0,rx=0,ry=0,rz=0)=>new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,ry,rz,'YXZ')).setPosition(x,y,z);
 const mm=(A,B)=>A.clone().multiply(B);
 const shade=(s,a=1)=>C(s).multiplyScalar(a);
 const oct=(r,d=r,c=r*.15,x=0,z=0)=>[[-r+c,-d],[r-c,-d],[r,-d+c],[r,d-c],[r-c,d],[-r+c,d],[-r,d-c],[-r,-d+c]].map(([a,b])=>[a+x,b+z]);
 const rect=(r,d=r,x=0,z=0)=>[[-r,-d],[r,-d],[r,d],[-r,d]].map(([a,b])=>[a+x,b+z]);
 const points=poly=>poly.map(a=>new T.Vector2(...a));
 const vec=(p,y)=>V(p[0],y,p[1]);
 const sceneWind=(p,expect)=>p.dot(expect)<0;
 const silhouette=(y)=>.86*(1+.056*Math.max(0,1-y/.91)-.058*Math.max(0,Math.min(1,(y-1.34)/.59)));
 function add(p,n,c,A){
  const v=p.clone().applyMatrix4(A),t=n.clone().applyNormalMatrix(normalMatrix);
  const sc=silhouette(v.y),dy=(silhouette(v.y+.0002)-silhouette(v.y-.0002))/.0004;
  t.set(t.x/sc,t.y-dy*(t.x*v.x+t.z*v.z)/sc,t.z/sc).normalize();
  v.x*=sc;v.z*=sc;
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
  const nums=n??[N,N,N];normalMatrix.getNormalMatrix(A);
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
 const planeColor=(s,seed=0)=>shade(s,1+.14*Math.sin(seed*1.36));
 // Low, closed central chassis. Corners' splayed toes, not a square pedestal, touch the grass.
 loft([
  [0,oct(.706,.719,.149),'#202b35'],[.055,oct(.777,.770,.170),'#302e41'],
  [.173,oct(.752,.739,.166),'#3a324d'],[.349,oct(.694,.704,.154),'#353440'],
  [.498,oct(.635,.637,.119),'#272a34'],[1.732,oct(.626,.628,.133),'#272a34'],
  [2.039,oct(.848,.838,.151),'#222e3e'],
 ],I,{variance:.10});
 for(let j=0;j<4;j++){
  const side=M(0,0,0,0,j*PI/2),foot=mm(side,M(.846,0,.847));
  const P=(y,r,d,c,s,x=0,z=0)=>[y,oct(r,d,c,x,z),s];
  const armor=(y,r,d,c,col)=>{
   const b=-.097+(y-2.25)*.08;
   return [y,[[b,-d],[r-c,-d],[r,-d+c],[r,d-c],[r-c,d],[-r+c,d],[-r,d-c],[-r,b],[b,b]],col];
  };
  const boot=[
   P(0,.349,.331,.119,'#1b242c',.016,.024),P(.036,.368,.350,.132,'#2a2b39',.017,.019),
   P(.122,.355,.344,.128,'#493f55'),P(.758,.303,.288,.130,'#403d53',-.009,-.017),
   P(.889,.277,.267,.125,'#4b435b',-.013,-.020),P(1.049,.239,.238,.096,'#69607d',-.006,-.013),
   P(1.114,.214,.213,.077,'#786983',-.014,-.011),
  ];
  loft(F?boot:boot.filter((_,i)=>[0,2,3,5,6].includes(i)),foot,{
   variance:.17,mat:(i,k)=>[.88,.93,.91,.52,1.04,1.11,.92,.84][i]*(1+.06*Math.sin(j*1.62+k*.59)),
   finish:(i,k)=>k===2||k===3?1+.19*Math.sin(i*2.76+j*1.43+k):null
  });
  // Separate dark chamfered toe plate around the real outward corner. Its heel is embedded.
  const diagonal=mm(foot,M(0,0,0,0,PI/4));
  const shoe=[
   [-.141,.080],[-.103,.044],[.103,.046],[.149,.083],[.118,.652],
   [.075,.854],[.043,.905],[-.050,.903],[-.095,.856],[-.119,.641],
  ];
  const toeZ=(x,y)=>.464-.151*y-.063*x*x;
  edge3(F?shoe:shoe.filter((_,i)=>![1,3,6,7].includes(i)),toeZ,(x,y)=>toeZ(x,y)-.073,diagonal,'#263742','#42394e',
   (p,i)=>shade(i===1||i===4?'#314653':'#21323d',1.02+.14*Math.sin(i*1.2+j*.73)));
  if(F){
   // A fine bevel catches light around the inset toe casting. It terminates before the adjacent mint wedges.
   const long=[[.102,.124],[.089,.606],[.064,.795],[.051,.835]];
   for(const side of [-1,1])for(let b=0;b<long.length-1;b++){
    const [x0,y0]=long[b],[x1,y1]=long[b+1];
    const vv=(x,y,d)=>V(side*x,y,toeZ(x,y)+d);
    quad(vv(x0-.011,y0,.003),vv(x1-.011,y1,.003),vv(x1+.004,y1,.0008),vv(x0+.004,y0,.0008),
      shade(side<0?'#374b58':'#455766',.85),shade('#455765',.94),shade('#2c3b4a',.88),shade('#2a3746',.85),diagonal,Z);
   }
  }
  // Purple socket at the top of the slate foot, distinct from the gold overhead.
  loft([P(1.027,.219,.223,.089,'#42304d'),P(1.106,.243,.246,.098,'#6b4465'),
        P(1.178,.236,.235,.081,'#774969'),P(1.223,.207,.212,.075,'#4e3050')],foot);
  for(let sideI=0;sideI<2;sideI++){
   const R=mm(foot,M(0,0,0,0,sideI*PI/2));
   const outer=(sideI===0?j%2===0:j%2!==0),sx=sideI?.050:-.065;
   const levels=F?[.297,.584]:[.353,.593];
   for(let k=0;k<2;k++){
    const y=levels[k],z=.36-(y-.05)*.135;
    const shape=[[-.107,-.072],[.128,-.077],[.119,.098],[-.105,.082]].map(([x,a])=>[x+sx,y+a]);
    edge3(shape,(x,y)=>.347-(y-.05)*.133+.008,(x,y)=>.347-(y-.05)*.133-.019,R,'#24313a','#171d26');
    const A=V(sx-.099,y+.078,z-.005),B=V(sx+.124,y+.090,z+.008),G=V(sx+.105,y-.112,z+.028),P=V(sx-.058,y-.031,z+.108);
    const a=shade(outer?'#6db0aa':'#8db2aa',outer?.64:1.19),b=shade(outer?'#477f77':'#a7efdd',outer?.70:1.29),c=C(outer?'#1b363c':'#466d6c');
    tri(A,B,P,a,b,b,R,Z);tri(B,G,P,b,c,b,R,Z);tri(G,A,P,c,a,c,R,Z);
    if(F)tri(A,G,B,c,c,c,R,V(0,0,-1));
   }
  }
  // Saturated patinated turquoise timber, built as a structural post rather than a stack of decoration.
  loft([
   P(1.158,.201,.206,.058,'#145975'),P(1.251,.218,.224,.065,'#266b84'),
   P(1.704,.222,.220,.066,'#2b7690'),P(2.004,.233,.237,.067,'#154760'),
  ],foot,{variance:.18,top:F,bottom:F,mat:(i,k)=>[1.12,.97,1.05,.77,.93,.91,.75,.98][i]});
  if(F)for(let k=0;k<2;k++){
   const R=mm(foot,M(0,0,0,0,k*PI/2));
   for(let n=0;n<4;n++){
    const x=-.136+.078*n,y=1.231+(n%2)*.027;
    const A=V(x-.013,y,.225),B=V(x+.002,y+.407+(n%2)*.051,.226),C0=V(x+.022,y+.394,.227),D0=V(x+.017,y+.018,.226);
    quad(A,B,C0,D0,shade(n===1?'#337b96':'#16546d'),shade('#287994'),shade('#1c5f77'),shade('#205d77'),R,Z);
   }
  }
  // Three separate structural zones: lower gold shoe, almost-black block, top gold trim.
  const lowerGold=[
   armor(1.609,.263,.269,.092,'#6e4e1c'),armor(1.683,.307,.313,.096,'#996f25'),
   armor(1.793,.361,.365,.110,'#c59732'),armor(1.871,.380,.384,.116,'#d6a73b'),
   armor(1.902,.375,.378,.119,'#9e7433'),
  ];
  loft(F?lowerGold:lowerGold.filter((v,i)=>i!==1&&i!==3),foot,{variance:.16,
   finish:(i,k)=>k===2&&i!==8?1+.12*Math.sin(i*2.02+j*1.04):null});
  const darkShield=[
   armor(1.861,.353,.350,.115,'#2b283d'),armor(1.921,.378,.377,.132,'#332e47'),
   armor(2.248,.383,.385,.129,'#38334d'),armor(2.309,.366,.373,.116,'#4d465d'),
  ];
  loft(F?darkShield:darkShield.filter((v,i)=>i!==1),foot,{variance:.13,
   finish:(i,k)=>i!==8&&k===1?1+.086*Math.sin(i*3.13+j*.88):null});
  const upperGold=[
   armor(2.257,.373,.375,.122,'#846226'),armor(2.286,.394,.394,.133,'#c89c34'),
   armor(2.345,.394,.394,.133,'#e3b846'),armor(2.418,.376,.379,.119,'#f1ca63')
  ];
  loft(F?upperGold:upperGold.filter((v,i)=>i!==1),foot,{variance:.14,
   finish:(i,k)=>k===1&&i!==8?1.05+.12*Math.sin(i*1.7+j*.8):null});
  if(F){
    // Uneven lower bevel, not sprite grass or a texture. Low rim shapes remain inside the tile.
    const wob=(r,d,c,k)=>{
     const p=oct(r,d,c);
     return p.flatMap(([x,z],i)=>{
      const [y,w]=p[(i+1)%p.length],v=.009*Math.sin(i*2.4+j*.61+k*.25);
      return [[x,z],[(x+y)*.5+Math.sign(x+y)*v*(k===1?1.26:1),(z+w)*.5+Math.sign(z+w)*v]];
     });
    };
    loft([[.006,wob(.346,.326,.118,0),'#1b252d'],[.022,wob(.367,.346,.130,1),'#323d4c'],[.066,wob(.357,.339,.132,2),'#443a4d']],foot,{top:false,bottom:false,
      height:(y,p,k,i)=>y+Math.sin(j*2.1+i*1.9)*Math.min(y,.019)});
  }
 }
 // Floor joists and the recessed four-board deck. The slits are modeled; no paint texture or characters.
 loft([[1.999,oct(.749,.737,.076),'#132d3e'],[2.073,oct(.786,.758,.060),'#174d62'],
       [2.109,oct(.748,.719,.053),'#245d73']],I);
 const deckM=M(0,0,0,0,PI/2);
 for(let i=0;i<4;i++){
  const x=-.514+i*.344;
  const d=.709+(i%2)*.008,w=.158-(i===1?.008:0);
  const low=rect(w,d,x),high=oct(w-.010,d-.007,.012,x);
  const deckC=['#2d809b','#328ba5','#2b8098','#215f79'][i];
  loft([
   [2.111,oct(w,d,.016,x),'#153a50'],[2.129,oct(w,d,.015,x),'#276883'],
   [2.141,high,deckC],
  ],deckM,{variance:.23,top:false,bottom:F});
  const paint=(p)=>C(deckC).multiplyScalar(.72+.29*Math.exp(-Math.pow(p.z+.111*(i-1),2)*2.2)+.21*Math.max(0,1-Math.hypot((p.x-x)*1.3,p.z-.26+.12*i)*1.6)+.078*Math.sin((p.x+p.z)*5.5+i));
  const middle=V(x+.039*Math.sin(i*1.9),2.141,.115*Math.cos(i+.32));
  for(let k=0;k<high.length;k++){
   const a=vec(high[k],2.141),b=vec(high[(k+1)%high.length],2.141);
   tri(a,b,middle,paint(a),paint(b),paint(middle),deckM,U,[U,U,U]);
  }
  if(F)for(let j=0;j<3;j++){
   const p0=x-.10+j*.093,z=-.56+.22*Math.sin(i*2.07+j),b=.008+.005*Math.sin(i+j),run=.24+.069*(j+1);
   const a=V(p0,2.1413,z),b0=V(p0+b,2.1413,z+.11),c=V(p0+b+.005,2.1413,z+run),d=V(p0+.002,2.1413,z+run+.067);
   const col=['#3986a1','#276d8b','#367b98'][(i+j)%3];
   quad(a,b0,c,d,shade(col,.92),C(col),shade(col,.94),shade(col,.91),deckM,U);
  }
 }
 // Actual open lilac-metal parapet. Exterior and interior are separately shaded, joined by the bevel.
 const rim=[
  [2.041,oct(.957,.958,.083),oct(.697,.693,.048),'#3b384c','#24384e'],
  [2.101,oct(1.019,1.021,.066),oct(.667,.668,.047),'#49475d','#60718a'],
  [2.211,oct(1.110,1.114,.083),oct(.632,.636,.043),'#565469','#9fadce'],
  [2.390,oct(1.087,1.089,.083),oct(.677,.677,.046),'#656378','#c6d0ea'],
  [2.468,oct(1.007,1.014,.077),oct(.722,.721,.050),'#8189a0','#d3e0fd'],
  [2.506,oct(.954,.963,.068),oct(.756,.752,.048),'#8490a6','#d8e6ff'],
 ];
 for(let i=0;i<rim.length-1;i++){
  const [y,P,Q,a,b]=rim[i],[h,R,S,c,d]=rim[i+1];
  for(let j=0;j<8;j++){
   const k=(j+1)%8,dir=V(P[k][1]-P[j][1],0,P[j][0]-P[k][0]);
   const s=[.96,1.02,.91,1.01,.97,.92,1.06,1.03][j];
   quad(vec(P[j],y),vec(P[k],y),vec(R[k],h),vec(R[j],h),shade(a,s*.89),shade(a,s),shade(c,s*1.09),shade(c,s*1.02),I,dir);
   const reflected=[1.16,1.06,.77,.995,1.065,1.045,1.23,1.14][j];
   quad(vec(Q[j],y),vec(Q[k],y),vec(S[k],h),vec(S[j],h),shade(b,s*.81*reflected),shade(b,s*.86*reflected),shade(d,s*1.01*reflected),shade(d,s*1.06*reflected),I,dir.clone().negate());
  }
 }
 for(const i of [0,rim.length-1]){
  const [y,A,B,c,d]=rim[i],v=i===0?D:U;
  for(let j=0;j<8;j++){const k=(j+1)%8;
   if(i===0)quad(vec(A[j],y),vec(A[k],y),vec(B[k],y),vec(B[j],y),shade(c,.99),shade(c,.94),C(d),shade(d,1.03),I,v);
   else {
    const V0=vec(A[j],y),V1=vec(A[k],y),V2=vec(B[k],y),V3=vec(B[j],y);
    const Y0=V3.clone().lerp(V0,.236).add(V(0,.004,0)),Y1=V2.clone().lerp(V1,.236).add(V(0,.004,0));
    quad(V0,V1,Y1,Y0,shade(c,.88),shade(c,.94),shade('#a0aec8'),shade('#9aa8c0'),I,v);
    quad(Y0,Y1,V2,V3,shade('#bfd1eb'),shade('#adc2df'),shade('#e0ebff'),shade(d,1.02),I,v);
   }
  }
 }
 // Oversized Level 19 ice corner pieces. Each is an irregular L, not a dome or a roof.
 const iceOutline=[
  [.379,1.005],[.430,.947],[.510,.906],[.672,.903],[.827,.901],[.900,.897],[.903,.809],[.893,.579],
  [.897,.475],[.941,.417],[1.048,.428],[1.121,.542],[1.193,.706],[1.232,.894],[1.251,1.142],
  [1.173,1.226],[1.075,1.247],[.821,1.228],[.592,1.217],[.439,1.181],[.379,1.109],
 ];
 const icemid=[.949,.956];
 for(let j=0;j<4;j++){
  const A=M(0,0,0,0,j*PI/2),o=F?iceOutline:iceOutline.filter((_,i)=>![1,3,4,8,11,13,16,19].includes(i));
  const plateQ=(a,b)=>o.map(([x,z],i)=>[
   icemid[0]+(x-icemid[0])*a+(F?(.010+.005*Math.cos(i*.7))*Math.sin(j*2.1+i*1.1)*b:0),
   icemid[1]+(z-icemid[1])*a+(F?(.012+.004*Math.sin(i*1.1))*Math.cos(i*1.53+j*2.4)*b:0)
  ]);
  const sk=[ [2.396,plateQ(.928,0),'#598fc3'],[2.430,plateQ(1,1),'#76b7e6'],
     ...(F?[[2.503,plateQ(.992,1),'#8ecaf1']]:[]),[2.591,plateQ(.952,1),'#a3d9fc']];
  loft(sk,A,{top:false,mat:(i,k)=>1+.095*Math.sin(i*1.3+k*.71)+.075*Math.sin(i*3.04+j),height:(y,p,k,i)=>y+(k===sk.length-1?(Math.sin(i*1.26+j*2)*.002+.009*Math.max(0,p[0]+p[1]-1.52)):0),variance:.14});
  const [y,P]=sk.at(-1);
  const cen=V(.986,y+.021,.988);
  const top=P.map(([x,z],i)=>V(x,y+Math.sin(i*1.26+j*2)*.002+.009*Math.max(0,x+z-1.52),z));
  const paint=(p,i)=>{
   const tone=1.04+.062*Math.sin(i*1.76+j*3.1)+.228*Math.max(0,1-Math.hypot(p.x-.65,p.z-1.13)*2.4);
   const fr=C(i%7===1?'#87bfed':i%6===0?'#beedff':'#a8dfff').lerp(C('#cdf6ff'),.16*Math.max(0,1-Math.hypot(p.x-1.15,p.z-.65)*2.1));
   return fr.multiplyScalar(tone);
  };
  // Triangulate the concave top first; subdivide only the full detail's readable facets.
  for(const [i,k,l]of T.ShapeUtils.triangulateShape(points(P),[])){
   if(F){
    const cv=top[i].clone().add(top[k]).add(top[l]).divideScalar(3);cv.y+=.0020*Math.sin(i*1.53+j*.76);
    const tip=Math.max(0,1-Math.hypot(cv.x-.95,cv.z-1.02)*5.9);
    const p=paint(cv,i+2).lerp(C(j%2===0?'#b7e3fc':'#bddcec').multiplyScalar(1.25),tip*.37);
    for(const [u,v]of [[i,k],[k,l],[l,i]])tri(top[u],top[v],cv,paint(top[u],u),paint(top[v],v),p,A,U);
   }else tri(top[i],top[k],top[l],paint(top[i],i),paint(top[k],k),paint(top[l],l),A,U);
  }
 }
 for(let sideI=0;sideI<4;sideI++){
  const R=M(0,0,0,0,sideI*PI/2);
  // The reference has paired stout gold clips on each visible edge, not a continuous gold rail.
  for(const [x,i]of [[-.435,0],[.461,1]]){
   const clip=mm(R,M(x,2.242+(i?.019:0),1.150,.221,0,i?.030:-.045));
   plate(.103,.104,.381,.021,['#775017','#c49a39','#f6d465'],clip,.025);
   if(F){
    plate(.067,.039,.191,.012,['#966620','#dcaa3b','#edd05f'],mm(clip,M(i?.009:-.009,-.025,.105,0,0,.035)),.013);
    const scratch=[[-.063,.093],[-.037,.094],[-.037,.042],[-.050,.028]];
    edge3(scratch,()=>.101,()=>.090,clip,'#e7bb53','#a77b31');
    const low=[[.057,-.122],[.082,-.112],[.079,-.090],[.058,-.090]];
    edge3(low,()=>.101,()=>.075,clip,'#a47a33','#996629');
   }
  }
  // Green torn hanging panel, tucked under the metal sill and faceted in relief.
  const hanging=F?[
   [-.354,2.199],[-.212,2.212],[.003,2.201],[.181,2.195],[.354,2.184],
   [.352,1.865],[.326,1.362],[.277,1.354],[.236,1.143],[.174,1.154],[.140,1.421],
   [.088,1.382],[.050,1.062],[-.033,1.099],[-.058,1.359],[-.127,1.371],[-.140,1.152],
   [-.191,1.182],[-.210,1.399],[-.270,1.300],[-.312,1.432],[-.330,1.633],
  ]:[
   [-.351,2.195],[.351,2.187],[.337,1.405],[.241,1.150],[.135,1.392],[.051,1.091],[-.046,1.106],
   [-.129,1.388],[-.217,1.168],[-.302,1.484],
  ];
  const clothFront=(x,y)=>(.827+(y-1.36)*.165)+.029*Math.sin((x+.060)*17+.09*sideI)+.010*Math.sin(y*6.9+sideI);
  edge3(hanging,clothFront,(x,y)=>clothFront(x,y)-.043,R,'#427c20','#26471d',(p,i)=>{
   const sc=1.19+.19*Math.sin(p.x*9+.48)+.088*Math.sin((i+sideI*4)*1.48);
   return shade(i%4===2?'#508c27':'#448122',sc*(.91+.11*Math.cos(p.y*4.6)));
  });
  if(F){
   for(let j=0;j<3;j++){
    const p=-.234+j*.203;
    const a=V(p,1.64,clothFront(p,1.64)+.007),b=V(p+.027,2.116,clothFront(p+.027,2.116)+.007),
     c=V(p+.054,2.125,clothFront(p+.054,2.125)+.007),d=V(p+.028,1.663,clothFront(p+.028,1.663)+.007);
    quad(a,b,c,d,shade('#3e6320'),shade('#51772a'),shade('#466c23'),shade('#33511b'),R,Z);
   }
  }
  // Low layered side landing and gold split latch geometry seen under each green drop.
  const tray=mm(R,M(0,0,.709));
  loft([
   [.050,oct(.356,.249,.083),'#2b303d'],[.102,oct(.392,.266,.091),'#554f60'],
   [.142,oct(.386,.254,.091),'#5f5666'],[.233,oct(.356,.232,.092),'#413b54'],
   [.360,oct(.333,.217,.083),'#5b5871'],[.401,oct(.304,.198,.080),'#77809a'],[.432,oct(.286,.185,.073),'#958d80'],
  ],tray,{variance:.17,finish:(i,k)=>k===1||k===5?1+.19*Math.sin(i*1.42+sideI*2.4+k):null});
  const socket=[[-.192,.401],[-.161,.686],[-.143,.855],[-.070,.950],[.103,.935],[.171,.783],[.162,.579],[.164,.417]];
  edge3(socket,(x,y)=>.857+(y-.45)*.054,()=>.804,R,'#151d2b','#2e2b42');
  const fins=F?[-1,0,1]:[-1,1];
  for(const i of fins){
   const spread=i*.085,tilt=i*.035;
   const fin=[[-.154+spread,.474],[-.107+spread,.463],[-.074+spread+tilt,.891+(i%2)*.028],[-.113+spread+tilt,.932+(i%2)*.027]];
   const color=i===0?'#f5c654':i<0?'#c29134':'#e9b843';
   edge3(fin,(x,y)=>.916+(y-.50)*.041+(i%2)*.014,()=>.839,R,color,'#856127',
     (p,k)=>shade(k===1?'#977123':color,k===2?1.17:k===3?1.08:.90));
  }
  if(F){
   // Closed bearing/underside detail, confined under the deck. No added banner pole, rope or canopy.
   for(const [x,k]of [[-.37,0],[.38,1]]){
    const brace=mm(R,M(x,1.720,.701,.33,0,k?.42:-.42));
    plate(.101,.087,.651,.018,['#132635','#244657','#3e6173'],brace,.018);
   }
   const lip=mm(R,M(0,1.915,.753));
   plate(.702,.089,.183,.021,['#182b3a','#26485b','#385c70'],lip,.044);
  }
 }
 const g=new T.BufferGeometry();g.name='Archer Tower 19 / merged vertex finish';
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));
 g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));g.setIndex(indices);g.computeBoundingBox();g.computeBoundingSphere();
 return g;
}
function get(T,detail){
 let c=cached.get(T);
 if(!c){c={g:new Map(),m:new T.MeshStandardMaterial({name:'Archer Tower 19 / shared vertex finish',vertexColors:true,roughness:.74,metalness:.035})};cached.set(T,c);}
 if(!c.g.has(detail))c.g.set(detail,geometry(T,detail));
 return {g:c.g.get(detail),m:c.m};
}
function allowed(mode){
 if(mode!==undefined&&!['standard','normal','idle'].includes(mode))throw new RangeError('Archer Tower 19 v1 supplies the intact standard form only.');
}
function group(T,detail,batched){
 const g=new T.Group();g.name='Archer Tower · Level 19 '+(batched?'(instances)':'(standard)');
 g.userData={...archerTower19Spec,detail,batched};
 return g;
}
function decorate(o,shadows){o.name='Archer Tower 19 / merged vertex finish';o.castShadow=!!shadows;o.receiveShadow=!!shadows;return o;}
export function createArcherTower19(T,{detail=true,shadows=true,mode}={}){
 allowed(mode);const root=group(T,!!detail,false),{g,m}=get(T,!!detail);
 root.add(decorate(new T.Mesh(g,m),shadows));
 const anchor=new T.Object3D();anchor.name='Archer anchor (unoccupied)';anchor.position.fromArray(archerTower19Spec.archerAnchor);
 root.archerAnchor=anchor;root.add(anchor);return root;
}
export function instanceArcherTower19(T,matrices,{detail=true,shadows=true,mode}={}){
 allowed(mode);const root=group(T,!!detail,true);
 if(!matrices.length)return root;
 const {g,m}=get(T,!!detail),object=decorate(new T.InstancedMesh(g,m,matrices.length),shadows);
 matrices.forEach((t,i)=>object.setMatrixAt(i,t));object.instanceMatrix.needsUpdate=true;object.computeBoundingBox();object.computeBoundingSphere();root.add(object);
 return root;
}
export function batchArcherTower19(T,placements,options={}){
 const transforms=placements.map(p=>{
  if(p?.isMatrix4)return p;if(p?.matrix?.isMatrix4)return p.matrix;
  if(!p||![p.x??0,p.y??0,p.z??0,p.rotation??0].every(Number.isFinite))throw new TypeError('Archer Tower placements use a Matrix4, {matrix}, or {x,y,z,rotation} (radians).');
  return new T.Matrix4().makeRotationY(p.rotation??0).setPosition(p.x??0,p.y??0,p.z??0);
 });
 return instanceArcherTower19(T,transforms,options);
}
export function removeArcherTower19(o){o.removeFromParent();o.traverse(m=>{if(m.isInstancedMesh)m.dispose();});o.clear();}
