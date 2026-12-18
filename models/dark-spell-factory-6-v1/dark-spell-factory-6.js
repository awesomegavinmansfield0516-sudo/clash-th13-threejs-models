// Original model, procedurally constructed by visual observation. No game meshes/textures.
export const darkSpellFactory6Spec=Object.freeze({id:'dark-spell-factory-6',level:6,townHall:13,footprint:Object.freeze([3,3]),origin:Object.freeze([0,0,0]),front:'+Z',unitsPerTile:1,approximateHeight:1.37,state:'idle'});
const shared=new WeakMap();
function getCache(T){
 if(shared.has(T))return shared.get(T);
 const mat=(roughness,metalness=0)=>new T.MeshStandardMaterial({vertexColors:true,roughness,metalness});
 const m={stone:mat(.95),iron:mat(.78,.19),band:mat(.874,.065),gold:mat(.77,.095),wine:mat(.91),inside:mat(.97),brew:mat(.81,.025)};
 for(const [key,v] of Object.entries(m)){
  v.customProgramCacheKey=()=>`darkspell6-${key}-paint`;
  v.onBeforeCompile=p=>{
   p.vertexShader=p.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 finishPoint; varying vec3 finishV;').replace('#include <begin_vertex>','#include <begin_vertex>\nfinishV=finishPoint;');
   p.fragmentShader=p.fragmentShader.replace('#include <common>',`#include <common>
    varying vec3 finishV;
    float dsHash(vec3 p){return fract(sin(dot(p,vec3(45.21,97.12,51.51)))*41275.631);}
    float dsNoise(vec3 a){vec3 i=floor(a), f=fract(a);f=f*f*(3.0-2.0*f);
     return mix(mix(mix(dsHash(i),dsHash(i+vec3(1,0,0)),f.x),mix(dsHash(i+vec3(0,1,0)),dsHash(i+vec3(1,1,0)),f.x),f.y),
       mix(mix(dsHash(i+vec3(0,0,1)),dsHash(i+vec3(1,0,1)),f.x),mix(dsHash(i+vec3(0,1,1)),dsHash(i+vec3(1,1,1)),f.x),f.y),f.z);}`)
    .replace('#include <color_fragment>',`#include <color_fragment>
      vec3 ft=finishV*${key==='brew'?'vec3(20.0,14.0,19.0)':key==='stone'?'vec3(47.0,26.0,48.0)':'vec3(35.0,44.0,35.0)'};
      float roughPaint=(dsNoise(finishV*vec3(9.7,11.8,10.3))-.5);
      float grit=(dsNoise(ft)-.5)*(1.0-clamp(length(fwidth(ft))*.40,0.,.91));
      diffuseColor.rgb*=1.0+roughPaint*${key==='stone'?'.50':key==='gold'?'.26':'.39'}+grit*${key==='stone'?'.30':key==='gold'?'.22':'.21'};`)
    .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
      roughnessFactor=clamp(roughnessFactor+roughPaint*.22,.29,.99);`);
   if(key==='band')p.fragmentShader=p.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
    totalEmissiveRadiance+=diffuseColor.rgb*vec3(.125,.115,.104);
    `);
   if(key==='gold')p.fragmentShader=p.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    diffuseColor.rgb*=vec3(1.275,.899,.273);
    `);
   if(key==='brew')p.fragmentShader=p.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
     vec2 xy=(finishV.xz-vec2(-.145,.018))*vec2(2.47,3.60);
     float flash=exp(-dot(xy,xy));float wave=dsNoise(finishV*vec3(13.,19.,15.));
     vec2 sd=(finishV.xz-vec2(-.103,.021))*vec2(2.75,4.43);
     float softGlass=smoothstep(.12,.88,exp(-dot(sd,sd))+(wave-.51)*.53);
     float glare=smoothstep(.31,.90,softGlass)*(.77+.26*dsNoise(finishV*vec3(27.0,15.0,22.0)));
     float chippedReflection=smoothstep(.52,.86,softGlass+(wave-.48)*.43);
     totalEmissiveRadiance+=vec3(.052,.043,.046)*softGlass+vec3(.015,.026,.029)*glare+vec3(.019,.015,.017)*chippedReflection;
     totalEmissiveRadiance += (vec3(.084,.041,.044)*flash+vec3(.035,.008,.007))*(.49+.67*wave);`);
  };
 }
 const cache={m,templates:new Map()};shared.set(T,cache);return cache;
}
export function createDarkSpellFactory6(T,{detail=true,batch=true}={}){
 const {m,templates}=getCache(T);if(batch&&templates.has(detail))return templates.get(detail).clone();
 const root=new T.Group();root.name='Dark Spell Factory · Level 6';root.userData={...darkSpellFactory6Spec};
 const parts=[],C=h=>new T.Color(h),V=(...x)=>new T.Vector3(...x);
 const rand=x=>{const f=Math.sin(5.17+57.293*x)*45531.98;return f-Math.floor(f);};
 const group=(name,parent=root,x=0,y=0,z=0)=>{const n=new T.Group();n.name=name;n.position.set(x,y,z);parent.add(n);return n;};
 const oct=(w,d,q=Math.min(w,d)*.12)=>[[-w/2+q,-d/2],[w/2-q,-d/2],[w/2,-d/2+q],[w/2,d/2-q],[w/2-q,d/2],[-w/2+q,d/2],[-w/2,d/2-q],[-w/2,-d/2+q]];
 const lift=(shape,mx,mz,dx=0,dz=0)=>shape.map(([x,z,dy])=>dy===undefined?[x*mx+dx,z*mz+dz]:[x*mx+dx,z*mz+dz,dy]);
 function make(name,p,c,key,parent=root,n=null,finish=p){
  const g=new T.BufferGeometry(),a=(k,v)=>g.setAttribute(k,new T.Float32BufferAttribute(v,3));a('position',p);a('color',c);
  a('finishPoint',finish);
  if(n)a('normal',n);else{
   g.computeVertexNormals();
   // Use crease-aware corner normals on cast gold, stone and rounded fittings.
   // Interior planes and sharp cut corners stay angular.
   if(key==='iron'||/ink-black elbow|links/i.test(name)){
    const position=g.attributes.position,normal=g.attributes.normal,keys=[],seen=new Map(),units=[],weights=[];
    for(let i=0;i<position.count;i+=3){
     const a0=V().fromBufferAttribute(position,i),b0=V().fromBufferAttribute(position,i+1),c0=V().fromBufferAttribute(position,i+2);
     const area=b0.clone().sub(a0).cross(c0.clone().sub(a0)).length()*.5;
     for(let j=0;j<3;j++){
      const at=i+j,p0=V().fromBufferAttribute(position,at),name=p0.toArray().map(v=>Math.round(v*1e5)).join('/');
      if(!seen.has(name))seen.set(name,[]);
      keys[at]=name;seen.get(name).push(at);units[at]=V().fromBufferAttribute(normal,at);weights[at]=area;
     }
    }
    const cos=.865;
    for(let i=0;i<position.count;i++){
     const off=V(),u=units[i];
     for(const j of seen.get(keys[i]))if(u.dot(units[j])>=cos)off.addScaledVector(units[j],.26+Math.sqrt(weights[j]));
     if(off.lengthSq()>0){off.normalize();normal.setXYZ(i,off.x,off.y,off.z);}
    }
   }
  }const o=new T.Mesh(g,m[key]);o.name=name;o.castShadow=true;o.receiveShadow=true;parent.add(o);parts.push([o,key]);return o;
 }
 function loft(name,rings,palette,key,parent=root,salt=0){
  const p=[],c=[],count=rings[0][1].length,colors=palette.map(C);
  const v=([x,z,dy=0],y,s,k)=>{p.push(x,y+dy,z);const t=colors[Math.min(k,colors.length-1)];c.push(t.r*s,t.g*s,t.b*s);};
  for(let j=0;j<rings.length-1;j++){
   const [y,a]=rings[j],[Y,b]=rings[j+1];
   for(let i=0;i<count;i++){
    const k=(i+1)%count,s=.842+.184*rand(salt+2.12*i+j*.17);
    v(a[i],y,s*.965,j);v(b[i],Y,s*1.043,j);v(b[k],Y,s*1.017,j);
    v(a[i],y,s*.965,j);v(b[k],Y,s*1.017,j);v(a[k],y,s*.986,j);
   }
  }
  for(const j of [0,rings.length-1]){
   const [y,a]=rings[j];for(const t of T.ShapeUtils.triangulateShape(a.map(([x,z])=>new T.Vector2(x,z)),[])){
     const [i,k,l]=t.map(x=>a[x]),sgn=(k[0]-i[0])*(l[1]-i[1])-(k[1]-i[1])*(l[0]-i[0]);
     if((sgn>0&&j)||(sgn<0&&!j))t.reverse();
     for(const q of t)v(a[q],y,.939+.10*rand(salt+4.67*q),j?colors.length-1:0);
   }
  }
  return make(name,p,c,key,parent);
 }
 function block(name,w,h,d,x,y,z,key,colors,bevel=.04,parent=root,rz=0,rx=0,ry=0){
  const b=Math.min(w*.16,h*.28,d*.16,bevel),A=oct(w,d,Math.max(b,Math.min(w,d)*.045));
  const r=loft(name,[[0,lift(A,(w-b*2)/w,(d-b*2)/d)],[b,A],[h-b,A],[h,lift(A,(w-b*2)/w,(d-b*2)/d)]],colors,key,parent,x*18+z*27+y*83);
  r.position.set(x,y,z);r.rotation.set(rx,ry,rz);return r;
 }
 const XZ=(r,n,rot=0,s=1)=>Array.from({length:n},(_,i)=>[r*Math.cos(i/n*Math.PI*2+rot),r*s*Math.sin(i/n*Math.PI*2+rot)]);
 function puck(name,r,h,x,y,z,key,colors,P=root,n=detail?14:10){
  const a=XZ(r,n,.09);const b=loft(name,[[0,lift(a,.86,.86)],[h*.22,a],[h*.76,lift(a,.98,.98)],[h,lift(a,.86,.86)]],colors,key,P,x*5+y*14+z*33);
  b.position.set(x,y,z);return b;
 }
 function slabXY(name,outline,depth,x,y,z,key,colors,parent,bevel=.025){
  const A=outline.map(([x,y])=>[x,-y]);if(T.ShapeUtils.area(A.map(([x,z])=>new T.Vector2(x,z)))<0)A.reverse();
  const m=loft(name,[[-depth*.5,lift(A,.94,.91)],[-depth*.5+bevel,A],[depth*.5-bevel,A],[depth*.5,lift(A,.93,.92)]],colors,key,parent,14+x*33+z*24);
  m.rotation.x=Math.PI/2;m.position.set(x,y,z);return m;
 }
 function beam(name,a,b,w,d,key,colors,parent=root){
  const v=V(...a),u=V(...b).sub(v),o=block(name,w,u.length(),d,...a,key,colors,Math.min(w*.13,d*.16,.023),parent);
  o.quaternion.setFromUnitVectors(V(0,1,0),u.normalize());return o;
 }
 function round(name,nodes,key,pals,parent=root,n=detail?12:8){
  const rows=nodes.map(([x,y,z,r,s=1],j)=>{
   const dir=V(...nodes[Math.min(j+1,nodes.length-1)].slice(0,3)).sub(V(...nodes[Math.max(j-1,0)].slice(0,3))).normalize();
   const A=(Math.abs(dir.z)<.90?V(0,0,1):V(1,0,0)).cross(dir).normalize(),B=dir.clone().cross(A);
   return Array.from({length:n},(_,i)=>{
    const u=i/n*2*Math.PI;return V(x,y,z).addScaledVector(A,r*Math.cos(u)).addScaledVector(B,r*s*Math.sin(u));
   });
  });
  const P=[],colors=[],c=pals.map(C);
  const put=(p,i,j,s=1)=>{p.toArray(P,P.length);const a=c[Math.min(c.length-1,i)];colors.push(a.r*s,a.g*s,a.b*s);};
  for(let i=0;i<rows.length-1;i++)for(let j=0;j<n;j++){
   const k=(j+1)%n,a=rows[i][j],b=rows[i][k],c=rows[i+1][j],d=rows[i+1][k],s=.91+.09*rand(i*.39+j*.82);
   put(a,i,j,s);put(b,i,k,s);put(c,i+1,j,s);
   put(b,i,k,s);put(d,i+1,k,s);put(c,i+1,j,s);
  }
  for(const i of [0,rows.length-1])for(let j=0;j<n;j++){
   const [a,b]=[rows[i][j],rows[i][(j+1)%n]];
   put(V(...nodes[i].slice(0,3)),i,j,.91);put(i?a:b,i,j,.91);put(i?b:a,i,j,.91);
  }
  return make(name,P,colors,key,parent);
 }
 function ann(name,r0,r1,thick,height,key,colors,parent,n=detail?16:12){
  const rings=[[r0*.98,0],[r0,thick*.29],[r0*.94,thick],[r1,thick*.92],[r1*.96,thick*.24],[r1*1.02,0]],p=[],c=[],C0=colors.map(C);
  const age=/(valve|flange)/i.test(name);
  const vs=rings.map(([r,y],j)=>XZ(r,n,.02).map(([x,z],i)=>{
   const q=age?1+.011*Math.cos(5*i/n*2*Math.PI-.7)+.009*Math.sin(7*i/n*2*Math.PI+.24):1;
   return [x*q,y+height+(age?.005*Math.sin(i/n*4*Math.PI+j*.16):0),z*q];
  }));
  const point=(j,i,v)=>{p.push(...vs[j][i]);const q=C0[Math.min(C0.length-1,j)];const u=name.includes('ring on target')?v*(.9+.17*rand(i*.78+j*.8)):v;c.push(q.r*u,q.g*u,q.b*u);};
  for(let j=0;j<vs.length;j++)for(let i=0;i<n;i++){
   const J=(j+1)%vs.length,I=(i+1)%n,k=.89+.14*rand(i*5.7+j*.43);
   point(j,i,k);point(J,i,k);point(J,I,k);
   point(j,i,k);point(J,I,k);point(j,I,k);
  }
  return make(name,p,c,key,parent);
 }

 const charcoal=['#23211D','#302D27','#423E36','#565147'];
 const basalt=['#24241D','#33322A','#454239','#595549'];
 const iron=['#292823','#3B3934','#5C5850','#777268'];
 const steel=['#292A27','#42443F','#5B5D56','#8A8980'];
 const gold=['#72400B','#AE6B13','#D4911B','#FFC83D','#FFD653'];
 const yellow=['#8C4D0C','#B86F10','#DF991A','#FFCF46','#FFDA60'];
 const red=['#230C0C','#3A1018','#541A2A','#742B3B'];
 const wine=['#170707','#271015','#380F15','#581528'];
 const clay=['#3D392D','#534C3D','#6A6150','#837963','#938970'];
 const A=[
  [.825,-.084],[.825,.084],[.769,.200],[.653,.365],[.464,.523],[.299,.684],[.209,.777],[.128,.832],
  [-.128,.832],[-.209,.779],[-.303,.690],[-.471,.518],[-.647,.365],[-.766,.196],[-.823,.085],[-.823,-.085],
  [-.768,-.209],[-.646,-.365],[-.468,-.523],[-.292,-.679],[-.201,-.779],[-.126,-.836],[.126,-.836],[.202,-.782],
  [.300,-.671],[.470,-.519],[.648,-.370],[.773,-.198]
 ];
 const bowl=group('Faceted furnace and sunken crimson vessel',root,0,0,-.030);
 bowl.scale.set(.958,1,1.020);
 const profile=[
  [.485,.425],[.523,.641],[.583,.834],[.658,.962],[.734,1.021],
  [.810,1.044],[.885,1.043],[.999,1.052],[1.078,1.051],[1.117,1.039],
  [1.151,1.012],[1.151,.847],[1.121,.772],[1.063,.755],[.996,.729],
  [.885,.695],[.786,.647],[.711,.582],[.672,.480],[.651,.385],[.632,.235],[.628,.106]
 ];
 // One closed shell across the bottom, outside lip, inner wall and vessel floor.
 // Vertex-painted metal bands, with a wider glazed crown and hand-varied facets.
 const shapes=profile.map(([h,r],j)=>A.map(([x,z],i)=>{
   const k=r*(1.+.008*Math.cos(i*2.17+j*.48));
   const tipSide=Math.pow(Math.abs(x)/.827,3);
   const tipFront=Math.pow(Math.max(z,0)/.841,3);
   const stroke=(.007*Math.sin(i*.91+j*2.14))+(.008*(j>=8&&j<=12))*Math.sin(i*10.4+j*.34);
   const bleed=T.MathUtils.smoothstep(.835-h,0,.383)*.712;
   const bearing=Math.atan2(z,x),radius=Math.hypot(x,z);
   const sc=1.+bleed*(.820/radius-1.);
   if(j===17){const a=Math.atan2(z,x);return [.467*Math.cos(a), h-.052*tipSide-.029*tipFront+stroke, .478*Math.sin(a)];}
   return [x*k*sc,h-.073*tipSide-.034*tipFront+stroke,z*k*sc];
 }));
 const mats={
  iron:['#222321','#2C2D29','#363632','#41403B','#575651','#33342F','#44423D','#423A31','#4A4238'],
  gold:['#8F5411','#B67417','#DC9115','#FFC32B','#FFCD3B','#FFD345','#FFDB57','#EBA42A'],
  inside:['#8B4219','#7B3417','#6B2B1D','#572323','#421B1A','#562223'],
  brew:['#7B141D','#901822','#A92532','#B83542','#B23A4A']
 };
 const surface={iron:{p:[],c:[]},gold:{p:[],c:[]},inside:{p:[],c:[]},brew:{p:[],c:[]}};
 function pick(k,index,p){
   if(k==='iron'){
   const [x,y,z]=p,s=.75+.17*Math.sin(7*x-4*z+y*16)+.17*Math.sin(8*z+4*x-.45);
   const A=C(mats.iron[Math.min(mats.iron.length-1,index)]);
   return A.multiplyScalar(.91+.19*s);
  }
  if(k==='brew'){
    const [X,Y,Z]=p;
    const low=C('#641410'),hi=C('#B83A32');
    const t=.29+.27*Math.sin(5.2*X+2.7*Z+.7)*Math.sin(4.2*Z-2.8*X+.28)+.26*Math.exp(-1.6*(X+.20)**2-3.81*(Z-.12)**2);
    const u=low.lerp(hi,T.MathUtils.clamp(t,0,1));
    return u;
   }
   const j={iron:0,gold:7,inside:12}[k],palette=mats[k];
   return C(palette[Math.max(0,Math.min(palette.length-1,index-j))]);
 }
 function face(k,verts,j,sector,id){
   const D=surface[k],w=(k==='brew'?.79:.896)+(k==='brew'?.40:.205)*rand(j*147.6+sector*7.137+id*1.5);
   for(const [p,i] of verts){
    D.p.push(...p);
    const c=pick(k,i,p).multiplyScalar(w*(1+.035*Math.sin(p[0]*51+p[2]*33+j)));
    D.c.push(c.r,c.g,c.b);
   }
 }
 for(let j=0;j<17;j++)for(let i=0;i<A.length;i++){
   const e=(i+1)%A.length,k=j<7?'iron':j<12?'gold':j<15?'inside':'brew';
   const a=[shapes[j][i],j],b=[shapes[j][e],j],c=[shapes[j+1][i],j+1],d=[shapes[j+1][e],j+1];
   if(k==='brew'&&(i+j)%2){face(k,[a,c,b],j,i,0);face(k,[b,c,d],j,i,1);}
   else{face(k,[a,c,d],j,i,0);face(k,[a,d,b],j,i,1);}
 }
 for(let i=0;i<A.length;i++){
   face('iron',[[[0,profile[0][0],0],0],[shapes[0][i],0],[shapes[0][(i+1)%A.length],0]],0,i,0);
 }
 // Irregular triangular substrate under the visible red brew.
 // Match the convex collar ring exactly, then triangulate the interior without radial spokes.
 {
  const points=shapes[17].map(v=>[v,17]),n=detail?46:28;
  for(let i=0;i<n;i++){
   const a=i*2.399963+(rand(13.+i*2.29)-.5)*.27;
   const t=.924*Math.sqrt((i+.52)/n)*(.967+.05*rand(i*17.8));
   const x=.461*t*Math.cos(a),z=.472*t*Math.sin(a);
   const bend=.009*Math.sin(19*x+18*z)*Math.cos(21*z-9*x);
   points.push([[x,.632+.097*Math.pow(t,1.84)+bend+.021*(rand(i*7.87)-.5),z],17.0+(1-t)*4.]);
  }
  const len=points.length;
  points.push([[-8,0,-5],0],[[8,0,-5],0],[[0,0,10],0]);
  const at=i=>points[i][0],orient=([a,b,c])=>{
   const A=at(a),B=at(b),C=at(c);return (B[0]-A[0])*(C[2]-A[2])-(C[0]-A[0])*(B[2]-A[2]);
  };
  let cells=[[len,len+1,len+2]];
  for(let k=0;k<len;k++){
   const P=at(k),edges=new Map(),keep=[];
   for(const tri of cells){
    const [a,b,c]=tri.map(at);
    const u=a[0]-P[0],v=a[2]-P[2],w=b[0]-P[0],x=b[2]-P[2],y=c[0]-P[0],z=c[2]-P[2];
    const det=(u*u+v*v)*(w*z-y*x)-(w*w+x*x)*(u*z-y*v)+(y*y+z*z)*(u*x-w*v);
    if(det>1e-10){
     for(let i=0;i<3;i++){
      const m=tri[i],j=tri[(i+1)%3],key=[Math.min(m,j),Math.max(m,j)].join(':');
      if(edges.has(key))edges.delete(key);else edges.set(key,[m,j]);
     }
    }else keep.push(tri);
   }
   for(const [m,j] of edges.values()){
    const tri=[m,j,k],w=orient(tri);
    if(Math.abs(w)>1e-10)keep.push(w>0?tri:[j,m,k]);
   }
   cells=keep;
  }
  let f=0;
  for(const [i,j,k] of cells.filter(a=>a.every(i=>i<len)))face('brew',[points[k],points[j],points[i]],17,f++,0);
 }
 for(const [k,f] of Object.entries(surface))make({
  iron:'Deep polygonal cast cauldron with black lower belt',
  gold:'Four connected heavy beveled gold lip quadrants',inside:'Dark umber sides below lip',brew:'Subdued red faceted concavity'}[k],f.p,f.c,k,bowl);
 // Dark cast belt carries eight interrupted, faceted grey pads following the bowl profile.
 const beltSections=[[1,3],[4,6],[9,11],[12,13],[15,17],[18,20],[22,24],[25,27]];
 for(const [q,[a,b]] of beltSections.entries()){
  const seg=Array.from({length:b-a+1},(_,i)=>i+a);
  function bandLoop(r,sn){
   const v=seg.map(i=>shapes[r][i]);
   return [...v.map(([x,y,z],i)=>[x*(1.036+sn),z*(1.041+sn),-.046*Math.pow(Math.abs(x)/.84,3)-.049*Math.pow(Math.max(z,0)/.845,3)+.008*Math.sin(i*2+q)]),
    ...v.toReversed().map(([x,y,z],i)=>[x*(.955+sn),z*(.960+sn),-.046*Math.pow(Math.abs(x)/.84,3)-.049*Math.pow(Math.max(z,0)/.845,3)+.008*Math.sin((v.length-1-i)*2+q)])];
  }
  loft('Cast shoulder pad follows the casing instead of jutting out',[[.656,bandLoop(4,-.033)],[.691,bandLoop(4,0)],
   [.753,bandLoop(5,.002)],[.779,bandLoop(5,-.023)]],
   ['#47403B','#5B534D','#766B63','#857A70'],'band',bowl,q*3.8+10);
 }
 // Socket heads on the four cardinal corners. The short gold studs are faceted cast wedges.
 for(let k=0;k<4;k++){
  const summit=group(['Front','Right','Rear','Left'][k]+' cardinal clasp',bowl);
  summit.rotation.y=k*Math.PI*.5;
  summit.position.y=[-.030,-.069,-.011,-.069][k];
  if(k===1||k===3)summit.position.x=k===1?-.093:.091;
  const K=k===0?1.129:k===1?1.036:k===3?1.012:1.025;
  const cuff=[[-.165*K,.652],[.166*K,.655],[.177*K,.758],[.168*K,.947],[-.169*K,.949],[-.184*K,.754]];
  const bottom=k===0?.922:.864, shoulder=k===0?.950:.914;
  loft('Deep slate clasp over the gold lip',[[bottom,lift(cuff,.900,.961,0,.018)],[shoulder,lift(cuff,1.00,.995)],[1.162,cuff],[1.204,lift(cuff,.917,.980)]],
       ['#33312D','#51514D','#696A63','#88867E'],'iron',summit,4+k*17);
  
  const C0=oct(k===0?.175:k===3?.174:.166,k===2?.171:.184,k===3?.036:.031);
  loft('Cut yellow pin on the rim clasp',[[1.126,lift(C0,.96,.94,0,.821)],[1.181,lift(C0,1,1,0,.821)],
    [1.280,lift(C0,.84,.870,.005,.806)],
    [1.370,lift(C0,.61,.70,k===0?.012:.006,.790)],
    [1.390,lift(C0,.53,.54,k===0?.009:.004,.789)]],
    ['#99530C','#CE8414','#EAA624','#FFC83F','#FFD557'],'gold',summit,k+27);
 }
 // Quiet underbody. Mostly obscured in both references; fully solid for low angles.
 const base=oct(.841,.905,.229);
 loft('Soot-black supporting hearth with closed base',[[.024,lift(base,.78,.79)],[.079,base],[.218,lift(base,.884,.902)],[.414,lift(base,.771,.737)],[.477,lift(base,.61,.61)]],
       charcoal,'stone',root,41);
 // Relief sockets laid over dark maroon pillars. Left, right and front show in the reference.
 for(let k=0;k<4;k++){
  const front=k===0,back=k===2;
  const pier=group(['Forward','Right','Rear','Left'][k]+' tower on daisy chain');pier.rotation.y=[0,1.371,Math.PI,-1.377][k];
  if(k===1||k===3)pier.position.z=k===1?-.180:-.161;
  const z=front?1.125:back?1.047:k===1?1.151:1.156;
  const h=front?.724:back?.698:.782, w=front?.682:.467;
  const stem=oct(w,.409,.082);
  loft('Foot of slate with weighting below the tall pillar',[
    [.012,lift(stem,.966,.896,0,z)],[.066,lift(stem,1.09,.998,0,z)],
    [front?.163:.111,lift(stem,1.03,1.15,0,z)],[front?.277:.246,lift(stem,.845,.956,0,z-.016)],
    [front?.336:.303,lift(stem,.788,.889,0,z-.025)]],
    charcoal,'stone',pier,k+127);
  const wineBody=oct(front?.279:.282,front?.314:.348,.034);
  const pull=front?.075:.118;
  loft('Burgundy upright extending to the chain seat',[
     [.194,lift(wineBody,.943,.97,0,z-pull)],[.265,lift(wineBody,1,1,0,z-pull)],
     [h-.092,lift(wineBody,1.003,.990,0,z-pull)],[h,lift(wineBody,.916,.940,0,z-pull-.006)]],
     wine,'wine',pier,k*4+17);
  block('Dark crimson swollen cap of the pillar',front?.241:.245,.058,.248,0,h-.073,z-.074,'wine',red,.023,pier,0,.021,0);
  const armour=group('Slate casing with cut outer recesses',pier,0,0,z);
  const edge=oct(front?.593:.408,front?.266:.256,.099).map(([X,Z],i)=>{
    const g=1.0+(rand(k*17+i*2.413)-.5)*.087;
    return [X*g,Z*g];
  });
  loft('Chunked charcoal boot climbs toward the exposed neck',[
    [.016,lift(edge,1.04,1.37,0,.061)],[.070,lift(edge,1.08,1.44,0,.069)],
    [.190,lift(edge,.907,1.20,0,.079)],[.313,lift(edge,.87,1.050,0,.056)],
    [.440,lift(edge,.74,.699,0,.022)],[.469,lift(edge,.68,.58,0,.010)]],
    charcoal,'stone',armour,100+k*5);
  // Hard-edged outer yellow downspout-like buttress: wider toward the bottom.
  const b=oct(front?.241:.242,front?.206:.209,.033);
  loft('Yellow-gold shield slants outward down the pillar',[
    [.020,lift(b,1.004,1.03,0,front?.263:.231)],[.047,lift(b,1.052,1.02,0,front?.248:.221)],
    [front?.161:.172,lift(b,.966,1.02,.003,front?.211:.195)],
    [front?.461:.556,lift(b,.911,.973,0,front?.117:.166)],
    [front?.604:.755,lift(b,.909,.951,0,front?.053:.144)],
    [front?.642:.796,lift(b,.854,.88,.003,front?.043:.141)]],
    front?['#785010','#8C5E14','#A07119','#BB861C','#E9AF34','#FFD554']:yellow,'gold',armour,k*13);
  if(k===1||k===3)block('Squared warm-gold cap on the outer piers',.232,.049,.199,.002,.771,.142,
     'gold',['#AB6311','#E4A627','#FFD447','#FFDA59'],.018,armour,.029*Math.sin(k*3),-.018,.014);
  for(const x of (front?[-.322,.315]:[])){
   const o=group('Tan-gold wedge embedded in the charcoal boot',armour,x,.128,.113);
   o.rotation.y=x>0?.493:-.507;o.rotation.z=x>0?.16:-.12;
   const sh=[[-.111,-.004],[.066,-.013],[.125,.101],[.067,.213],[-.055,.225],[-.113,.130]];
   slabXY('Faceted gold inset',sh,.141,0,0,0,'gold',gold,o,.028);
  }
  if(k===1||k===3){
   const badge=group('Gold plaque set into the front-visible shoulder of the side boot',armour,k===1?-.226:.217,.164,.128);
   badge.rotation.y=k===1?-.967:1.027;badge.rotation.z=k===1?.13:-.12;badge.scale.set(1.13,1.08,1.00);
   slabXY('Rough pentagonal golden face over the black inset',[
      [-.112,.184],[.106,.175],[.111,.101],[.031,.014],[-.083,.024]
    ],.122,0,0,0,'gold',yellow,badge,.024);
  }
  if(!front){
   const tab=group('Angled slate cheek plate seen by rim of the pier',armour,k===1?.116:-.121,.235,.132);
   tab.rotation.z=k===1?-.17:.15;tab.rotation.y=k===1?.21:-.23;
   const sh=[[-.110,-.020],[.135,.023],[.133,.129],[.039,.171],[-.019,.247],[-.117,.197]];
   slabXY('Angular soot-dark cheek with a cut corner',sh,.115,0,0,0,'stone',basalt,tab,.017);
  }else{
   for(const j of [-1,1]){
    const sh=[
     [j*.143,.281,1.017,.026],[j*.167,.303,1.091,.026],[j*.156,.353,1.194,.027],
     [j*.130,.480,1.231,.028],[j*.126,.568,1.216,.026]
    ];
    round('Visible twisted iron brace alongside the ruby upright',sh,'iron',steel,pier,detail?9:7);
   }
  }
  // Closed sweep chain links. Axes alternate, with a seated iron eyelet at each tower head.
  function chainLink(n,x,y,z,rx,ry,rz){
   const o=group(n,pier,x,y,z);o.rotation.set(rx,ry,rz,'YXZ');
   const G=new T.TorusGeometry(front?.063:.074,front?.024:.026,detail?7:5,detail?16:11).toNonIndexed();
   const P=G.attributes.position,N=G.attributes.normal,a=[],b=[],C0=[];
   for(let i=0;i<P.count;i++){
    a.push(P.getX(i)*1.18,P.getY(i)*.93,P.getZ(i));b.push(N.getX(i),N.getY(i),N.getZ(i));
    const c=C(i%3===1?'#565752':'#74746A').multiplyScalar(.82+.24*rand(i*6.92));
    C0.push(c.r,c.g,c.b);
   }
   make('Thick soot-gray links cut in real 3D',a,C0,'iron',o,b);
   G.dispose();return o;
  }
  const eZ=z-(front?.082:.112);
  if(front){
   chainLink('Lowest dangling link in front of bowl',0,.774,eZ-.033,.60,-.82,.17);
   chainLink('Universal center link at face of cardinal clasp',0,.866,eZ-.075,.72,.16,-.10);
   chainLink('Thick oval neck connecting to bowl staple',0,.910,eZ-.134,.48,1.19,.04);
   puck('Small worn brass center stud',.067,.049,0,.922,eZ-.063,'gold',yellow,pier,detail?13:9);
   const hook=[
     [-.098,.923,eZ-.043,.034],[-.099,.878,eZ-.031,.039],[-.069,.833,eZ-.024,.044],[-.012,.817,eZ-.010,.045],
     [.052,.828,eZ-.017,.046],[.090,.858,eZ-.028,.039],[.092,.904,eZ-.049,.032]
   ];
   round('Heavy cut gunmetal U-link wrapping the center pin',hook,'iron',['#44413E','#57534F','#656058','#5F5A50','#514C47','#55514B','#6A655B'],pier,detail?11:8);
  }else{
   chainLink('Lower pulled chain link between collar and body',0,h+.029,eZ,.62,-.59,.02);
   chainLink('Higher pulled link behind collar',.012,h+.069,eZ-.075,1.10,.45,-.12);
   chainLink('Upper link seated in the cardinal housing',-.005,h+.078,eZ-.143,.68,1.18,.09);
   round('Black iron upper eyelet is a real continuous mounting stub',[
    [0,h+.043,eZ-.193,.047],[0,h+.072,eZ-.170,.054],[0,h+.079,eZ-.151,.048]
   ],'iron',iron,pier,detail?9:7);
  }
 }
 // Front-right elbow and golden ferrule. The stone below is an irregular ash-gray pad, not a bright puddle.
 const valve=group('Dark elbow and brass collar emerge through the lower right of the furnace',root,.509,.662,.486);
 valve.rotation.y=.708;
 round('Cast brass pipe collar',[[0,.004,-.137,.099],[0,0,-.093,.119],[0,-.013,-.003,.120],[0,-.037,.053,.103]],
       'gold',['#8B5013','#A96A19','#D68C26','#F2B144'],valve,detail?16:11);
 round('Ink-black elbow turns down into shadow',[[0,-.012,.017,.079],[.002,-.054,.072,.083],[.021,-.091,.117,.081],[.045,-.147,.157,.074],[.082,-.199,.176,.066],[.112,-.220,.179,.053]],
       'iron',['#32312D','#4D4A44','#5C5850','#4C4842','#403E37','#312E27'],valve,detail?14:10);
 const stones=[
   [ .595, .662,.298,.242,.43,13],[-.454,.444,.175,.157,-.3,29],[-.358,.389,.149,.115,.5,61],
   [-.235,.579,.113,.089,.7,46],[-.927,.278,.055,.024,.3,49],[-.812,.225,.044,.021,.43,38],[-.402,.444,.035,.018,.3,51],
   [.272,.413,.126,.083,-.5,24],[.261,-.404,.145,.069,.1,37]
 ];
 for(let i=0;i<stones.length;i++){
  if(!detail&&[4,5,6].includes(i))continue;
  const [x,z,r,h,angle,salt]=stones[i],n=i===0?(detail?10:8):(detail?8:6);
  const outline=Array.from({length:n},(_,j)=>{
   const A=angle+j/n*Math.PI*2+.041*Math.sin(j*1.9+salt),k=.83+.34*rand(j*.25+salt);
   return [r*k*Math.cos(A),r*.747*k*Math.sin(A),.054*h*Math.sin(j*2.+salt)];
  });
  loft(i===0?'Uneven ash-gray stone pad below the exposed elbow':'Irregular grounded furnace stone',[
   [.012,lift(outline,.872,.91,x,z).map(([u,v])=>[u,v,0])],[.043,lift(outline,.981,.977,x,z)],
   [h*.57+.015,lift(outline,1.011,1.018,x,z)],[h+.017,lift(outline,i===0?.656:.862,i===0?.747:.874,x+.009,z-.023)]
  ],i===0?clay:basalt,'stone',root,salt);
 }

 const assembly=new T.Group();assembly.name='Ground centered tile-fit geometry';
 for(const o of [...root.children])assembly.add(o);
 root.add(assembly);assembly.position.y=-.0076;
 if(batch){
  root.updateMatrixWorld(true);
  const inv=root.matrixWorld.clone().invert(),matrix=new T.Matrix4(),nm=new T.Matrix3(),w=V(),N=V(),store=new Map();
  for(const [o,key] of parts){
   if(!store.has(key))store.set(key,{p:[],n:[],c:[],f:[],parts:[]});
   const d=store.get(key),p=o.geometry.attributes.position,n=o.geometry.attributes.normal,c=o.geometry.attributes.color,f=o.geometry.attributes.finishPoint;
   matrix.multiplyMatrices(inv,o.matrixWorld);nm.getNormalMatrix(matrix);
   for(let i=0;i<p.count;i++){
    w.fromBufferAttribute(f,i).toArray(d.f,d.f.length);w.fromBufferAttribute(p,i).applyMatrix4(matrix).toArray(d.p,d.p.length);
    N.fromBufferAttribute(n,i).applyNormalMatrix(nm).toArray(d.n,d.n.length);d.c.push(c.getX(i),c.getY(i),c.getZ(i));
   }
   d.parts.push(o.name);o.geometry.dispose();
  }
  root.clear();
  for(const [key,d] of store)make(key+' · Dark Spell Factory 6 material batch',d.p,d.c,key,root,d.n,d.f).userData.partNames=d.parts;
  templates.set(detail,root);
 }
 return batch?root.clone():root;
}
export function instanceDarkSpellFactory6(T,placements,{detail=true}={}){
 if(!Array.isArray(placements)||placements.some(x=>!x?.isMatrix4))throw new TypeError('Expected THREE.Matrix4 tile placements');
 const g=new T.Group();g.name='Dark Spell Factory 6 · instanced tile placements';if(!placements.length)return g;
 const template=createDarkSpellFactory6(T,{detail}),M=new T.Matrix4();template.updateMatrixWorld(true);
 for(const src of template.children){
  const o=new T.InstancedMesh(src.geometry,src.material,placements.length);o.name=src.name;o.castShadow=src.castShadow;o.receiveShadow=src.receiveShadow;
  placements.forEach((m,i)=>o.setMatrixAt(i,M.multiplyMatrices(m,src.matrixWorld)));o.instanceMatrix.needsUpdate=true;
  o.computeBoundingSphere();o.computeBoundingBox();g.add(o);
 }
 return g;
}
