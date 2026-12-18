// Original geometry, constructed from observation. No game meshes or textures.
export const spellFactory7Spec=Object.freeze({id:'spell-factory-7',level:7,townHall:13,footprint:Object.freeze([3,3]),origin:Object.freeze([0,0,0]),front:'+Z',unitsPerTile:1,approximateHeight:1.725,state:'idle'});
const shared=new WeakMap();
function getCache(T){
 if(shared.has(T))return shared.get(T);
 const mat=(roughness,metalness=0)=>new T.MeshStandardMaterial({vertexColors:true,roughness,metalness});
 const m={stone:mat(.94),teal:mat(.78,.035),ice:mat(.60,.01),gold:mat(.66,.22),cup:mat(.81,.035),wood:mat(.94),plum:mat(.86)};
 for(const [key,v] of Object.entries(m)){
  if(!v.isMeshStandardMaterial)continue;
  v.customProgramCacheKey=()=>`spell-factory7-wear-${key}`;
  v.onBeforeCompile=p=>{
   p.vertexShader=p.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 finishPoint; varying vec3 finishV;').replace('#include <begin_vertex>','#include <begin_vertex>\nfinishV=finishPoint;');
   p.fragmentShader=p.fragmentShader.replace('#include <common>',`#include <common>
    varying vec3 finishV;
    float sfh(vec3 p){return fract(sin(dot(p,vec3(45.21,97.12,51.51)))*41275.631);}
    float sfn(vec3 a){vec3 i=floor(a), f=fract(a);f=f*f*(3.0-2.0*f);
     return mix(mix(mix(sfh(i),sfh(i+vec3(1,0,0)),f.x),mix(sfh(i+vec3(0,1,0)),sfh(i+vec3(1,1,0)),f.x),f.y),
       mix(mix(sfh(i+vec3(0,0,1)),sfh(i+vec3(1,0,1)),f.x),mix(sfh(i+vec3(0,1,1)),sfh(i+vec3(1,1,1)),f.x),f.y),f.z);}`)
    .replace('#include <color_fragment>',`#include <color_fragment>
      vec3 ft=finishV*${key==='wood'?'vec3(62.0,7.0,61.0)':key==='ice'?'vec3(22.0,13.0,23.0)':key==='cup'?'vec3(24.0,17.0,21.0)':'vec3(36.0,32.0,39.0)'};
      float aa=1.0-clamp(length(fwidth(ft))*.39,0.0,.87);
      float pat=sfn(finishV*vec3(9.0,7.0,8.0))-.5;
      float micro=(sfn(ft)-.5)*aa;
      float grain=(sfn(finishV*vec3(58.,13.,57.))-.5)*aa;
      diffuseColor.rgb*=1.0+pat*${key==='wood'?'.69':key==='cup'?'.57':key==='gold'?'.30':'.40'}+micro*${key==='wood'?'.80':key==='cup'?'.38':'.26'}+grain*${key==='wood'?'.49':key==='ice'?'.21':'.15'};`)
    .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
      roughnessFactor=clamp(roughnessFactor+pat*.29,.28,.99);`);
   if(key==='teal')p.fragmentShader=p.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
     float longRidge=sin(finishV.x*42.0+finishV.y*13.0+sfn(finishV*vec3(5.,7.,12.))*1.5);
     float thinGroove=smoothstep(.63,.91,longRidge);
     float fading=smoothstep(.39,.51,finishV.y)*(1.-smoothstep(.61,.71,finishV.y));
     diffuseColor.rgb*=1.0-.137*thinGroove*fading;
     `);
   if(key==='gold')p.fragmentShader=p.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
     float band=smoothstep(.46,.73,finishV.y)*(1.-smoothstep(.88,1.02,finishV.y));
     float wear=sfn(finishV*vec3(20.,5.,21.));
     float matte=smoothstep(.47,.80,wear)*band;
     diffuseColor.rgb*=mix(vec3(1.0),vec3(.78,.59,.44),matte*.36);
     `);
   if(key==='ice')p.fragmentShader=p.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
      float glaze=smoothstep(.589,.725,-finishV.z)*(1.-smoothstep(.121,.20,abs(finishV.y)));
      totalEmissiveRadiance += glaze*(vec3(.004,.052,.230)+diffuseColor.rgb*vec3(.048,.11,.19))*(sfn(finishV*vec3(10.0,22.0,16.0))*.39+.69);`);
   if(key==='cup')p.fragmentShader=p.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
      float patchNoise=sfn(finishV*vec3(23.0,10.0,11.0));
      float cupGrain=sfn(finishV*vec3(54.0,21.0,23.0));
      float bright=exp(-dot((finishV.xz-vec2(-.330,-.507))*vec2(2.53,5.95),(finishV.xz-vec2(-.330,-.507))*vec2(2.53,5.95)));
      totalEmissiveRadiance += vec3(1.04,.885,.011)*smoothstep(.20,.81,bright+(patchNoise-.50)*.33)*(.61+cupGrain*.44);`);
  };
 }
 const cache={m,templates:new Map()};shared.set(T,cache);return cache;
}
export function createSpellFactory7(T,{detail=true,batch=true}={}){
 const {m,templates}=getCache(T);if(batch&&templates.has(detail))return templates.get(detail).clone();
 const root=new T.Group();root.name='Spell Factory · Level 7';root.userData={...spellFactory7Spec};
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
   if(key==='gold'||/Timber fork/i.test(name)){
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
    const cos=name.startsWith('Cast gold exterior')?.908:key==='gold'?.83:.871;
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

 const slate=['#18262A','#24343D','#313948','#525063'];
 const ocean=['#042A38','#093D54','#0D5878','#247595'];
 const ice=['#3D87C7','#5BA8E6','#80BEFD','#ADDFFF'];
 const plum=['#422147','#5C2E60','#6D3F70','#7F4C7D'];
 const gold=['#70501C','#93682B','#BF903B','#E8B44A','#F1D17A'];
 const amber=['#6B4919','#9E7025','#C68F36','#DCAF46','#F5C96A','#FFF0A4'];
 const wood=['#281D17','#483327','#6B5036','#89664B','#A98663'];
 const rock=['#414359','#4B4C66','#5B5B77','#6B6A83'];
 // All structures are freestanding solids placed in tile coordinates.
 const n=detail?40:24, phase=.028;
 const ellipse=(rx,rz,cx=0,cz=0)=>{
  return Array.from({length:n},(_,i)=>{
   const a=i*2*Math.PI/n+phase,k=1+.009*Math.sin(5*a+.21)+.009*Math.cos(7*a-.1);
   return [cx+k*rx*Math.cos(a),cz+k*rz*Math.sin(a)];
  });
 };
 const under=oct(1.105,1.13,.26);
 loft('Dark octagonal underside and gold load-bearing footing',[[.015,lift(under,.94,.92)],[.092,under],[.363,lift(under,.86,.92)],[.387,lift(under,.80,.90)]],
 ['#171C24','#20242C','#433528','#74522B'],'stone',root,11);
 // A closed cast shell with an entire concave interior. The lip and bottom share seams.
 const rings=[
  [.359,.430,.423],[.392,.595,.578],[.522,.735,.714],[.737,.824,.797],
  [.882,.877,.851],[.986,.865,.840],[1.023,.848,.826],[1.043,.808,.791],
  [1.035,.770,.748],[1.010,.751,.732],[.956,.744,.722],
  [.887,.720,.698],[.799,.665,.648],[.710,.598,.581],[.619,.521,.506],
  [.539,.413,.410],[.486,.292,.286],[.468,.184,.176],[.459,.091,.088],[.451,.032,.035]
 ];
 const bowl=group('Cauldron and recessed hammered basin',root,.002,-.025,-.022);
 bowl.scale.set(.887,1.015,.951);
 const vs=rings.map(([h,rx,rz],j)=>ellipse(rx,rz,0,.008).map(([X,Z],i)=>{
  const A=i/n*6.283185+.028;
  const twist=j>11?(j%2===0?.012:-.013):.002;
  const k=j>11?.023:.009;
  const wear=j>0&&j<10?1.0+.010*Math.sin(4*A+.75)+.006*Math.cos(11*A-.44):1;
  const rip=(j>10?.061:.014)*(rand(j*91.9+i*7.11)-.51)+.002*Math.sin(A*5);
  if(j===12)return [rx*Math.cos(A),h+rip,rz*Math.sin(A)+.008];
  return [wear*X+twist*Z+k*Math.sin(i*11.5+j*7.7)*rx, h+rip+(.004+.007*(j>=4&&j<10))*Math.cos(A*7-1.1), wear*Z-twist*X+k*Math.cos(i*19.1+j*3.21)*rz];
 }));
 const goldColors=['#573814','#79511B','#A36B21','#BD8831','#D39434','#E8AA42','#F8C15B','#FECB5A','#F3B74A','#C98930','#864217'].map(C);
 const faceData={gold:{p:[],c:[]},cup:{p:[],c:[]}};
 const cupD=C('#6B481C'),cupMid=C('#BE9A4E'),peak=C('#FFD053'),sun=C('#FFFC61');
 function strike(p,j){
  const [x,h,z]=p;
  const dx=x+.278,dz=z+.481;
  const region=1.0-(dx+.30*dz)**2/.272-(dz-.26*dx)**2/.048;
  const teeth=.111*Math.sin(x*39+z*33)+.068*Math.cos(x*53-z*38)+.026*Math.sin(x*77+z*51);
  const stripe=T.MathUtils.smoothstep(region+teeth,.124,.616);
  const nearRim=T.MathUtils.smoothstep(j,10.4,13.2);
  const color=cupD.clone().lerp(cupMid,.27+nearRim*.60+(.15+.26*rand(x*17+z*28))*(1-nearRim));
  color.lerp(peak,stripe*.89*nearRim);
  color.lerp(sun,T.MathUtils.smoothstep(region+teeth,.50,.75)*.98*nearRim);
  color.multiplyScalar(.665+(1-x)*.19+stripe*.84+(z>.2?.061:0));
  return color;
 }
 function bowlFace(key,tri,rIndex,sector){
  const D=faceData[key],sh=.845+(key==='cup'?.32:.22)*rand(rIndex*24+sector*9.4);
  const average=tri.map(([[x,y,z]])=>V(x,y,z)).reduce((a,b)=>a.add(b),V()).multiplyScalar(1/3);
  const bulk=strike(average.toArray(),rIndex+.25);
  for(const [v,index] of tri){
   const h=key==='cup'?strike(v,index).lerp(bulk,.34):goldColors[Math.min(index,goldColors.length-1)].clone();
   if(key==='gold'){
    const [x,y,z]=v,t=Math.atan2(z,x);
    const stain=.072*Math.sin(8*t+1.4)+.054*Math.sin(17*t-.5)+.047*Math.cos(3*t+.8);
    h.multiplyScalar(1.0+stain+(x<-.12?.083:0)+(index===7?.030:0));
   }
   h.multiplyScalar(sh); D.p.push(...v);D.c.push(h.r,h.g,h.b);
  }
 }
 for(let j=0;j<12;j++)for(let i=0;i<n;i++){
  const k=(i+1)%n,q=j>=10?'cup':'gold';
  const a=[vs[j][i],j],b=[vs[j][k],j],c=[vs[j+1][i],j+1],d=[vs[j+1][k],j+1];
  if((j+i)%2){bowlFace(q,[a,c,b],j,2*i);bowlFace(q,[b,c,d],j,2*i+1);}
  else{bowlFace(q,[a,c,d],j,2*i);bowlFace(q,[a,d,b],j,2*i+1);}
 }
 for(let i=0;i<n;i++)bowlFace('gold',[[[0,rings[0][0],.008],0],[vs[0][i],0],[vs[0][(i+1)%n],0]],0,i);
 // Triangulate the hammered bed without radial spokes. The outer loop is exactly the
 // interior ring of the cast shell, and interior vertices ripple instead of copying the art.
 {
  const points=vs[12].map(v=>[v,12]);
  for(let i=0;i<(detail?91:49);i++){
   const phi=i*2.3999632297+.55*(rand(i*63.3)-.5);
   const t=.919*Math.sqrt((i+.63)/(detail?91:49))*(.95+.048*rand(i*1.89));
   const x=.665*t*Math.cos(phi),z=.648*t*Math.sin(phi)+.008;
   const pit=.482+.317*Math.pow(t,1.90),fold=.029*Math.sin(19*x+21*z+.9)*Math.sin(10*z-17*x)+(rand(i*42.5)-.5)*.061;
   points.push([[x,pit+fold,z],19-7*t+(rand(i*24)-.5)*.19]);
  }
  // Deterministic Bowyer-Watson on the XZ footprint, then face normals up toward the opening.
  const len=points.length;
  points.push([[-9,0,-5],0],[[9,0,-5],0],[[0,0,11],0]);
  const coord=i=>points[i][0],orient=([a,b,c])=>{
   const A=coord(a),B=coord(b),C=coord(c);return (B[0]-A[0])*(C[2]-A[2])-(C[0]-A[0])*(B[2]-A[2]);
  };
  let cells=[[len,len+1,len+2]];
  for(let k=0;k<len;k++){
   const P=coord(k),edges=new Map(),keep=[];
   for(const tri of cells){
    const [a,b,c]=tri.map(i=>coord(i));
    const u=a[0]-P[0],v=a[2]-P[2],w=b[0]-P[0],x=b[2]-P[2],y=c[0]-P[0],z=c[2]-P[2];
    const det=(u*u+v*v)*(w*z-y*x)-(w*w+x*x)*(u*z-y*v)+(y*y+z*z)*(u*x-w*v);
    if(det>1e-10){
     for(let i=0;i<3;i++){
      const m=tri[i],j=tri[(i+1)%3],str=[Math.min(m,j),Math.max(m,j)].join(':');
      if(edges.has(str))edges.delete(str);else edges.set(str,[m,j]);
     }
    }else keep.push(tri);
   }
   for(const [m,j] of edges.values()){
    const tri=[m,j,k],w=orient(tri);
    if(Math.abs(w)>1e-10)keep.push(w>0?tri:[j,m,k]);
   }
   cells=keep;
  }
   // Use the visible lip loop, not the point-cloud hull, for the terminal seam.
  // The reference bowl loop is convex at this ring.
  let F=0;
  for(const [i,j,k] of cells.filter(a=>a.every(i=>i<len))){
   const tri=[points[k],points[j],points[i]],v=tri.reduce((A,[v,j])=>A+j,0)/3;
   bowlFace('cup',tri,v,F++);
  }
 }
 make('Cast gold exterior turns over a true open rim',faceData.gold.p,faceData.gold.c,'gold',bowl);
 make('Closed faceted concavity breathing painted gold and olive tones',faceData.cup.p,faceData.cup.c,'cup',bowl);
 const keeper=group('Near lip flattened brass keeper',bowl,-.021,.919,.855);
 keeper.rotation.y=.032;keeper.rotation.z=-.018;
 block('Short flat keeper along front bowl rim',.320,.054,.087,0,0,0,'gold',
  ['#A87229','#CB9437','#E7AE48','#F5C864'],.016,keeper);
 const keeperRear=group('Rear lip keeper tucked behind the bowl',bowl,.026,1.006,-.791);
 block('Smaller rear keep visible above the basin',.089,.052,.083,0,0,0,'gold',amber,.013,keeperRear);
 // Eight timber studs, with two gold strap courses and fitted collars in the cage.
 const sites=Array.from({length:8},(_,i)=>{
  const a=(i+.5)*Math.PI*.25+.009,r=.965+(.013*Math.sin(i*3.1));
  return [r*Math.cos(a),r*.982*Math.sin(a)-.038,.988+.028*Math.sin(i*2.34)-[.044,.113,.086,.116,.114,.067,.088,.033][i]];
 });
 for(let i=0;i<8;i++){
  const [xx,z,y]=sites[i], [XX,Z,Y]=sites[(i+1)%8],x=xx*.889,X=XX*.889;
  const post=group('Cage timber post '+(i+1),root,x,0,z);
  post.rotation.y=.291+i*.66;
  const pin=oct(.111,.117,.027), lean=(i===1||i===2)?-.076:0;
  loft('Solid rough-grained post',[[.027,lift(pin,1.13,1.19,0,lean)],[.065,lift(pin,1.16,1.09,0,lean)],[.125,lift(pin,.99,.97,0,lean)],
   [.70,lift(pin,.98,1.01,.018,lean*.35)],[y-.023,lift(pin,1.08,1.04,.006,.004)],[y+.034,lift(pin,.94,.93,.012,0)]],
   wood,'wood',post,i*6.3);
  puck('Cage foot collar',.079,.057,0,.033,lean,'wood',['#37291E','#583F2D','#74513B','#7D5B42'],post,detail?9:7);
  if(detail)puck('Rough end grain on the exposed timber top',.056,.015,.007,y+.027,0,'wood',['#69523B','#8B6749','#AF8565','#BB9773'],post,9);
  for(const [h,w,d,c] of [[.284,.073,.083,0],[.535,.069,.080,1],[.878,.072,.086,2]]){
   const nearLift=c===2&&i===1?.013:0;
   const hh=c===2?y-.043+nearLift:h+(y-.92)*.28,HH=c===2?Y-.043+nearLift:h+(Y-.92)*.28;
   if(c===0&&i%4===0)continue;
   const outside=c===2?(i===1?1.038:1.027):1.002;
   beam('Gold cross strap', [x*outside,hh,z*outside],[X*outside,HH,Z*outside], w,d,'gold',c===2?amber:gold);
   const center=[outside*(x+X)/2,(hh+HH)*.5-(i===1?.044:.031),outside*(z+Z)/2];
   if(i===1&&c!==2)continue;
   block('Fitted clamp tying the strap course to the cage',.127,.097,.110,...center,'gold',c===2?amber:gold,.015,root,0,0,-Math.atan2(Z-z,X-x));
  }
 }
 // Four Ice-faced TH13 buttresses. Symmetry of rear inferred from the visible repeat.
 for(let k=0;k<4;k++){
  const wing=group(['Front','Right','Back','Left'][k]+' slate and ice buttress');wing.rotation.y=[0,1.397,Math.PI,-1.414][k];
  wing.scale.set(k===0?1.026:(k===2?1.00:.803),k===2?1.255:(k===0?.876:.982),k===2?.972:(k===0?.752:.922));
  if(k===1||k===3)wing.position.z=k===1?-.342:-.330;
  const feed=oct(.430,.572,.055);
  loft('Low inset foundation tongue joining the main chassis to the foot',[[.018,lift(feed,.86,.90,0,.663)],[.049,lift(feed,1,1,0,.668)],[.141,lift(feed,.92,.96,.014,.662)],[.167,lift(feed,.84,.88,.014,.658)]],
       ['#1C262C','#2D3B42','#3D474F','#434049'],'stone',wing,57+k);
  const profile=[
   [.015,[[-.428,.876],[.422,.856],[.457,1.229],[.365,1.383],[.284,1.432],[-.269,1.438],[-.374,1.382],[-.462,1.218]]],
   [.080,[[-.437,.872],[.426,.861],[.472,1.214],[.357,1.359],[.280,1.402],[-.293,1.417],[-.396,1.362],[-.469,1.188]]],
   [.316,[[-.424,.881],[.429,.872],[.438,1.214],[.394,1.360],[.298,1.381],[-.296,1.390],[-.396,1.346],[-.444,1.183]]],
   [.454,[[-.339,.911],[.343,.907],[.375,1.160],[.335,1.273],[.226,1.311],[-.227,1.313],[-.346,1.241],[-.392,1.124]]]
  ];
  const chipped=profile.map(([Y,loop],r)=>[Y,loop.map(([x,z],i)=>{
   const d=(rand(11.7+i*18.9+5.79*k)-.5)*(r<2?.041:.028);
   return [x+Math.sign(x)*d*.66,z+d+(k===3&&i===5?.018:0),r===0?0:.009*Math.sin(i*3.21+k*2.2)];
  })]);
  loft('Chipped slate buttress base and closed foot',chipped,slate,'stone',wing,67+k*6.1);
  const p=oct(.765,k===0?.407:.465,.096), blockShift=k===0?.102:0;
  loft('Thin dark-magenta seam under the dark-turquoise head',
   [[.348,lift(p,.973,.985,0,1.076)],[.377,lift(p,1.03,1.025,0,1.081)],[.415,lift(p,1.015,1.015,.005,1.074)],[.438,lift(p,.95,.96,0,1.070)]],
   plum,'plum',wing,98+k*.8).position.z+=blockShift;
  const u=oct(.735,k===0?.345:.409,.092);
  loft('Beveled teal upper housing',[[.395,lift(u,.984,.973,0,1.061)],[.425,lift(u,1.005,1.009,0,1.059)],
   [.553,lift(u,.956,.858,0,1.055)],[.683,lift(u,.917,.893,-.012,1.043)],[.720,lift(u,.891,.851,-.013,1.037)]],ocean,'teal',wing,k*4+23).position.z+=blockShift;
  // Upright arched ice cap: x span and crown ridge change with depth.
  const arch=[[-.389,.579],[-.350,.711],[-.267,.738],[-.149,.761],[-.043,.762],[.057,.777],[.195,.752],[.281,.738],[.350,.713],[.371,.583],
    [.278,.596],[.238,.661],[.122,.683],[-.019,.698],[-.097,.697],[-.157,.681],[-.245,.673],[-.298,.599]];
  const crest=x=>k===2?Math.max(0,1-Math.abs(x)/.33)*.151:k===0?Math.max(0,1-Math.abs(x)/.37)*.025:0;
  const curve=arch.map(([x,h])=>[x,h+crest(x)]);
  const collar=group('Sloped crown seat on upper turret',wing,0,.662,1.03+blockShift);
  if(k===1||k===3){collar.rotation.x=.48;collar.position.z+=.049;collar.position.y+=.019;}
  if(k===2)collar.position.x=-.034;
  if(k===0){collar.position.x=.019;collar.position.y+=.020;}
  const shell=slabXY('Faceted frost-blue crown worn to an irregular inner sweep',curve,.171,0,0,0,'ice',ice,collar,.031);
  shell.position.y=-.662+(k===0?.074:k===2?.028:.056);
  shell.rotation.y=k===0?.018:k===2?-.031:.008;
  const pick=arch.slice(1,9).map(([x,y],i)=>[x,y-.025+Math.sin(i*2.7)*.007]);
  const face=group('Irregular highlight following the cut edge of the frost cap',collar,0,shell.position.y+.022,.073);
  const topDetail=(x,h)=>h+crest(x);
  const icyTop=pick.map(([x,h])=>[x,topDetail(x,h)]);
  const icyLower=[...pick].reverse().map(([x,h],i)=>[x,topDetail(x,h)-.020-.011*Math.sin(i*1.6)]);
  slabXY('Narrow glassy turn on selected faces, not a painted decal',
     [...icyTop,...icyLower],.018,0,0,0,'ice',['#589CCE','#84C6EE','#9BD7FB','#B3E5FA'],face,.003);
  if(k===2){
   // Source shows a dark throat immediately below the exposed rear chevron;
   // carry the dark teal shoulder backward without adding unseen ornament.
   const throat=[[-.228,.648],[-.160,.715],[-.042,.778],[.032,.784],[.153,.719],[.219,.657]];
   slabXY('Recess under the back-facing ice chevron',throat,.037,0,-.002,1.104,'teal',
    ['#07303D','#103744','#164753','#205563'],wing,.006);
  }
  for(let j of [-1,1]){
   const x=j*(k===0?(j<0?.245:.242):.247)+(k===2?.006:0);
   const splay=k===0?.052:.030;
   const nodes=[
    [[x-.104+j*splay,1.396],[x+.087+j*splay,1.405],[x+.096+j*splay,1.476],[x-.111+j*splay,1.482]],
    [[x-.098+j*.024,1.356],[x+.083+j*.024,1.338],[x+.089+j*.024,1.445],[x-.096+j*.024,1.456]],
    [[x-.084-j*.066,1.265],[x+.084-j*.066,1.267],[x+.074-j*.066,1.405],[x-.086-j*.066,1.411]]
   ];
   loft('Arched bevel on heavy slate outer boot',[[.022,nodes[0]],[.089,lift(nodes[1],1,1,0,.014)],[.438,nodes[2]],[.476,lift(nodes[2],1,1,0,-.016)]],
     rock,'stone',wing,1+2*k+j*4);
   const studH=k===0?.304:.273,frac=(studH-.089)/(.438-.089);
   const studZ=T.MathUtils.lerp(1.469,1.408,frac);
   const gem=group('Recessed blue diamond stud',wing,x+j*(.024-.09*frac),studH,studZ);
   gem.rotation.x=-.19;gem.rotation.z=-j*.12;gem.scale.setScalar(k===0?1.17:1.09);
   slabXY('Dark inset around the ice stud',[[-.062,-.044],[.054,-.065],[.065,.047],[-.049,.071]],.028,0,0,0,'stone',slate,gem,.006);
   slabXY('Small pale cyan cut gem reflection',[[-.045,.042],[.048,.039],[.014,-.031]],.022,0,.007,.019,'ice',
     ['#347A87','#5193A0','#7AAEBB','#A4D5DC'],gem,.005);
  }
 }
 // Visible warm cast round fitting and inset valve spokes. Full reverse cap and pipe seat.
 round('Obscured cast junction neck between cauldron and valve seat',[[.366,.441,.267,.136],[.431,.466,.354,.129],
  [.488,.497,.425,.140],[.569,.507,.506,.142],[.656,.506,.552,.150]],'gold',
  ['#4C3520','#674B28','#88642C','#A37A35','#BD8F42'],root,detail?13:9);
 const valve=group('Front right cast gold valve housing',root,.628,.469,.532);
 valve.rotation.set(Math.PI*.5-.59,.428,-.102,'YXZ');
 valve.scale.set(.994,.971,1.003);
 const v=detail?24:14;
 puck('Rear pressure fitting seat',.251,.188,0,-.08,0,'gold',gold,valve,v);
 ann('First cast ridge around valve flange',.224,.184,.073,.082,'gold',['#785221','#A77A32','#E0B351','#F0BE58','#AD8037','#64421B'],valve,v);
 puck('Rounded exposed front valve flange',.205,.107,0,.112,0,'gold',gold,valve,v);
 ann('Raised gold front lip with recessed socket',.149,.106,.067,.200,'gold',['#684719','#967130','#E8B955','#F8CC70','#B28437','#734E20'],valve,v);
 puck('Shadowed socket recessed behind valve spokes',.112,.017,0,.210,0,'gold',['#332812','#5D461C','#765C25'],valve,v);
 puck('Slotted spindle center',.040,.047,0,.218,0,'gold',amber,valve,10);
 for(let i=0;i<4;i++){
  const t=.79+Math.PI*.5*i;
  beam('Small cast vane within the socket',[0,.250,0],[Math.cos(t)*.103,.245,Math.sin(t)*.103],.042,.033,'gold',amber,valve);
 }
 // Crooked rear-left split wooden grip, bark turn and clipped grain facets.
 const fork=group('Crooked split wooden lifting grip',root,-.645,-.019,-.689);
 const trunk=[
  [-.04,.68,.012,.106],[.006,.83,.019,.104],[-.035,.962,.006,.109],[-.010,1.08,0,.129],
  [-.027,1.24,.014,.129],[-.038,1.355,.008,.096]];
 const high=[
  [-.02,1.263,.012,.111],[.071,1.368,.008,.098],[.119,1.48,.009,.082],[.123,1.605,.014,.070],[.107,1.728,.009,.066],[.109,1.749,.009,.054]];
 const low=[
  [-.064,1.261,.025,.115],[-.152,1.332,.036,.090],[-.235,1.444,.041,.072],[-.271,1.509,.045,.064],[-.277,1.538,.047,.040]];
 for(const [name,nodes,pals] of [['Root',trunk,wood],['Long tine',high,['#5A412B','#8E6439','#AC7746','#AC7B4C','#C39261','#DAB284']],
  ['Bent outer tine',low,['#654725','#8E6439','#9D6F49','#B28256','#CAA077']]]){
  round('Timber fork '+name,nodes,'wood',pals,fork,detail?11:8);
 }
 const wrap=group('Warm olive binding at fork seat',fork,-.024,.978,.005);wrap.rotation.z=-.25;
 for(let i=0;i<3;i++)ann('Irregular coiled binding strip',.117-i*.003,.104-i*.001,.030,.030*i,'wood',
 ['#534623','#735D31','#A88D50','#9B8051','#6B552A','#574526'],wrap,detail?11:8);

 const assembly=new T.Group();assembly.name='Ground centered tile-fit geometry';
 for(const o of [...root.children])assembly.add(o);
 root.add(assembly);assembly.position.y=-.0105;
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
  for(const [key,d] of store)make(key+' · Spell Factory 7 material batch',d.p,d.c,key,root,d.n,d.f).userData.partNames=d.parts;
  templates.set(detail,root);
 }
 return batch?root.clone():root;
}
export function instanceSpellFactory7(T,placements,{detail=true}={}){
 if(!Array.isArray(placements)||placements.some(x=>!x?.isMatrix4))throw new TypeError('Expected THREE.Matrix4 tile placements');
 const g=new T.Group();g.name='Spell Factory 7 · instanced tile placements';if(!placements.length)return g;
 const template=createSpellFactory7(T,{detail}),M=new T.Matrix4();template.updateMatrixWorld(true);
 for(const src of template.children){
  const o=new T.InstancedMesh(src.geometry,src.material,placements.length);o.name=src.name;o.castShadow=src.castShadow;o.receiveShadow=src.receiveShadow;
  placements.forEach((m,i)=>o.setMatrixAt(i,M.multiplyMatrices(m,src.matrixWorld)));o.instanceMatrix.needsUpdate=true;
  o.computeBoundingSphere();o.computeBoundingBox();g.add(o);
 }
 return g;
}
