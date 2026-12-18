// Original, reference-observed procedural Dark Barracks 10 model. No game assets.
export const darkBarracks10Spec=Object.freeze({id:'dark-barracks-10',level:10,townHall:13,footprint:Object.freeze([3,3]),origin:Object.freeze([0,0,0]),front:'+Z',unitsPerTile:1,approximateDisplayHeight:2.97,frontDecorativeOverhang:.15,state:'idle'});
const shared=new WeakMap();
function getCache(T){
 if(shared.has(T))return shared.get(T);
 const mat=(roughness,metalness=0)=>new T.MeshStandardMaterial({vertexColors:true,roughness,metalness});
 const m={stone:mat(.92),leather:mat(.92),wood:mat(.93),red:mat(.84),iron:mat(.73,.12),gold:mat(.685,.13),paper:mat(.93),
 eye:new T.MeshBasicMaterial({vertexColors:true,toneMapped:false})};
 for(const [key,v] of Object.entries(m)){
  if(!v.isMeshStandardMaterial)continue;
  v.customProgramCacheKey=()=>`darkBarracks10-patina-${key}`;
  v.onBeforeCompile=p=>{
   p.vertexShader=p.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 finishPoint; varying vec3 finishV;').replace('#include <begin_vertex>','#include <begin_vertex>\nfinishV=finishPoint;');
   p.fragmentShader=p.fragmentShader.replace('#include <common>',`#include <common>
      varying vec3 finishV;
      float dbH(vec3 p){return fract(sin(dot(p,vec3(81.17,37.31,57.57)))*23421.631);}
      float dbN(vec3 a){vec3 i=floor(a),f=fract(a);f=f*f*(3.0-2.0*f);
       return mix(mix(mix(dbH(i),dbH(i+vec3(1,0,0)),f.x),mix(dbH(i+vec3(0,1,0)),dbH(i+vec3(1,1,0)),f.x),f.y),
         mix(mix(dbH(i+vec3(0,0,1)),dbH(i+vec3(1,0,1)),f.x),mix(dbH(i+vec3(0,1,1)),dbH(i+vec3(1,1,1)),f.x),f.y),f.z);}`)
    .replace('#include <color_fragment>',`#include <color_fragment>
     vec3 pf=finishV*${key==='wood'?'vec3(139.0,10.0,30.0)':key==='red'?'vec3(111.0,49.0,15.0)':'vec3(48.0,38.0,46.0)'};
     float aa=1.0-clamp(length(fwidth(pf))*.39,0.0,.90);
     float pat=dbN(finishV*vec3(8.0,7.0,7.0))-.50;
     float paint=pat*${key==='iron'?'.34':key==='stone'?'.35':'.31'} + (dbN(pf)-.50)*aa*${key==='wood'?'.39':key==='red'?'.29':'.24'};
     float band=dbN(finishV*${key==='wood'?'vec3(171.0,3.0,12.0)':key==='leather'?'vec3(23.0,11.0,7.0)':key==='gold'?'vec3(5.0,17.0,7.0)':'vec3(10.0,31.0,8.0)'})-.50;
     paint+=band*${key==='wood'?'.25':key==='gold'?'.31':key==='stone'?'.235':'.16'};
     float marker=dbN(finishV*vec3(11.0,3.75,12.5));
     float handwear=smoothstep(.51,.78,marker)*${key==='gold'?'.14':key==='stone'?'.085':key==='wood'?'.067':'.035'};
     diffuseColor.rgb*=1.0+paint+handwear;
     diffuseColor.rgb+=vec3(${key==='gold'?'.027,.012,.004':key==='stone'?'.007,.010,.015':'.002,.002,.002'})*handwear;`)
    .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
     roughnessFactor=clamp(roughnessFactor+pat*${key==='iron'?'.29':key==='gold'?'.24':'.155'},.35,.99);`);
  };
 }
 const cache={m,templates:new Map()};shared.set(T,cache);return cache;
}
export function createDarkBarracks10(T,{detail=true,batch=true}={}){
 const {m,templates}=getCache(T);if(batch&&templates.has(detail))return templates.get(detail).clone();
 const root=new T.Group();root.name='Dark Barracks · Level 10';root.userData={...darkBarracks10Spec};
 const parts=[],C=h=>new T.Color(h),V=(...x)=>new T.Vector3(...x);
 const rand=x=>{const f=Math.sin(5.17+57.293*x)*45531.98;return f-Math.floor(f);};
 const group=(name,parent=root,x=0,y=0,z=0)=>{const n=new T.Group();n.name=name;n.position.set(x,y,z);parent.add(n);return n;};
 const oct=(w,d,q=Math.min(w,d)*.12)=>[[-w/2+q,-d/2],[w/2-q,-d/2],[w/2,-d/2+q],[w/2,d/2-q],[w/2-q,d/2],[-w/2+q,d/2],[-w/2,d/2-q],[-w/2,-d/2+q]];
 const lift=(shape,mx,mz,dx=0,dz=0)=>shape.map(([x,z,dy])=>dy===undefined?[x*mx+dx,z*mz+dz]:[x*mx+dx,z*mz+dz,dy]);
 function make(name,p,c,key,parent=root,n=null,finish=p){
  const g=new T.BufferGeometry(),a=(k,v)=>g.setAttribute(k,new T.Float32BufferAttribute(v,3));a('position',p);a('color',c);
  if(finish===p&&key==='wood'&&/tread|timber under/.test(name)){
   finish=[];const lengthwise=0;
   for(let i=0;i<p.length;i+=3)finish.push(p[i+(lengthwise===0?2:0)],p[i+lengthwise],p[i+1]);
  }
  a('finishPoint',finish);
  if(n)a('normal',n);else{
   g.computeVertexNormals();
   // Use crease-aware corner normals on cast gold, stone and rounded fittings.
   // Interior planes and sharp cut corners stay angular.
   if(key==='gold'||/cleaved basalt|pedestal|slate console|paper block|tapered blue-black|upper leather cover/i.test(name)){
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
    const cos=key==='gold'?.83:key==='stone'?.878:.871;
    for(let i=0;i<position.count;i++){
     const off=V(),u=units[i];
     for(const j of seen.get(keys[i]))if(u.dot(units[j])>=cos)off.addScaledVector(units[j],.26+Math.sqrt(weights[j]));
     if(off.lengthSq()>0){off.normalize();normal.setXYZ(i,off.x,off.y,off.z);}
    }
   }
  }const o=new T.Mesh(g,m[key]);o.name=name;o.castShadow=key!=='eye';o.receiveShadow=key!=='eye';parent.add(o);parts.push([o,key]);return o;
 }
 function loft(name,rings,palette,key,parent=root,salt=0){
  const p=[],c=[],count=rings[0][1].length,colors=palette.map(C);
  const v=([x,z,dy=0],y,s,k)=>{p.push(x,y+dy,z);const t=colors[Math.min(k,colors.length-1)];c.push(t.r*s,t.g*s,t.b*s);};
  for(let j=0;j<rings.length-1;j++){
   const [y,a]=rings[j],[Y,b]=rings[j+1];
   for(let i=0;i<count;i++){
    const k=(i+1)%count,s=.865+.151*rand(salt+2.12*i+j*.17);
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
 function beam(name,a,b,w,d,key,palette,parent=root){
  const av=V(...a),bv=V(...b),dir=bv.clone().sub(av),h=dir.length();
  const o=block(name,w,h,d,...av.toArray(),key,palette,Math.min(.029,w*.145),parent);o.quaternion.setFromUnitVectors(V(0,1,0),dir.normalize());return o;
 }
 function polyBar(name,nodes,key,colors,parent=root,sides=detail?10:7,hollow=false){
  const vv=[],cc=[],clr=colors.map(C),frames=[];
  for(let i=0;i<nodes.length;i++){
   const [x,y,z,r,s=1,roll=0]=nodes[i],loc=V(x,y,z);
   const prev=V(...nodes[Math.max(0,i-1)].slice(0,3)),next=V(...nodes[Math.min(nodes.length-1,i+1)].slice(0,3));
   const axis=next.sub(prev).normalize();
   const first=V(...nodes[0].slice(0,3)),last=V(...nodes.at(-1).slice(0,3)),overall=last.sub(first).normalize();
   const normal=(Math.abs(overall.z)<.83?V(0,0,1):V(1,0,0)).cross(axis).normalize(),plane=axis.clone().cross(normal);
   frames.push(Array.from({length:sides},(_,j)=>{const a=roll+j*Math.PI*2/sides;return loc.clone().addScaledVector(normal,r*Math.cos(a)).addScaledVector(plane,r*s*Math.sin(a));}));
  }
  const tri=(vs,idx,shade=1)=>{const p=clr[Math.min(clr.length-1,idx)];for(const q of vs){q.toArray(vv,vv.length);cc.push(p.r*shade,p.g*shade,p.b*shade);}};
  for(let i=0;i<frames.length-1;i++)for(let j=0;j<sides;j++){
    const t=(j+1)%sides,a=frames[i][j],b=frames[i][t],c=frames[i+1][j],d=frames[i+1][t],sh=.87+.16*rand(i*.4+j*2.1);
    tri([a,b,c],i,sh);tri([b,d,c],i,sh*1.018);
  }
  const inner=hollow?frames.map((row,i)=>{
   const mid=V(...nodes[i].slice(0,3));
   return row.map(v=>v.clone().lerp(mid,.24));
  }):null;
  if(inner)for(let i=0;i<inner.length-1;i++)for(let j=0;j<sides;j++){
   const t=(j+1)%sides,a=inner[i][j],b=inner[i][t],c=inner[i+1][j],d=inner[i+1][t];
   tri([a,c,b],i,.562);tri([b,c,d],i,.592);
  }
  for(const [k,F] of [[0,frames[0]],[frames.length-1,frames.at(-1)]]){
   const p=V(...nodes[k].slice(0,3));
   if(!hollow){for(let j=0;j<sides;j++){const J=(j+1)%sides;tri(k?[p,F[j],F[J]]:[p,F[J],F[j]],k,.89);}}
   else {
    const layer=inner[k];
    for(let j=0;j<sides;j++){const J=(j+1)%sides;
     for(const t of [[F[j],F[J],layer[j]],[F[J],layer[J],layer[j]]])tri(k?t:t.reverse(),k,.75);
    }
   }
  }
  const o=make(name,vv,cc,key,parent);
  // Cloth turns continuously through its seams. The double thickness remains actual mesh.
  if(name.includes('Curved leather spine')||name.includes('Turned charcoal')){
   const p=o.geometry.attributes.position,n=o.geometry.attributes.normal,h=new Map();
   const keyOf=i=>[p.getX(i),p.getY(i),p.getZ(i)].map(v=>Math.round(v*1e6)).join('/');
   for(let i=0;i<p.count;i++){const k=keyOf(i);if(!h.has(k))h.set(k,V());h.get(k).add(V().fromBufferAttribute(n,i));}
   for(let i=0;i<p.count;i++){const v=h.get(keyOf(i)).clone().normalize();n.setXYZ(i,v.x,v.y,v.z);}
  }
  return o;
 }
 const slate=['#2C2839','#42394F','#605970','#6C6581'], iron=['#29262C','#383642','#423F49','#4D4751'];
 const gold=['#775021','#AA782B','#D49B3C','#E8AB46'], goldLight=['#88521D','#C28127','#E0A042','#F4B74F'];
 const footGold=['#67431D','#926128','#B37B34','#CD8D38','#D69C42'];
 const footPlate=['#704821','#9B692D','#B88737','#D29A46'];
 const red=['#68242E','#AC393C','#CB4C4A','#DF5E56'], redDark=['#4B2029','#702835','#943A3D','#AC4244'];
 const paper=['#665044','#997B5D','#C0A17D','#D1B494'];
 const leather=['#4A3429','#6A4938','#815542','#895F4C'];
 const wood=['#493022','#61432C','#765438','#8A643F'];
 function colorP(g,pal,salt=0){
  const p=g.getAttribute('position'),col=[],a=pal.map(C),lo=new T.Box3().setFromBufferAttribute(p).min.y,
    hi=new T.Box3().setFromBufferAttribute(p).max.y;
  for(let i=0;i<p.count;i++){
   let u=Math.max(0,Math.min(a.length-1,(p.getY(i)-lo)/(hi-lo||1)*(a.length-1))),k=Math.floor(u);
   const t=a[k].clone().lerp(a[Math.min(a.length-1,k+1)],u-k).multiplyScalar(.88+.14*rand(p.getX(i)*62+p.getZ(i)*29+salt));
   col.push(t.r,t.g,t.b);
  }
  return col;
 }
 function adapt(name,g,key,pal,par,x,y,z,salt=0){
  const color=colorP(g,pal,salt),p=g.getAttribute('position'),n=g.getAttribute('normal');
  const o=make(name,p.array,color,key,par,n?.array);o.position.set(x,y,z);g.dispose();return o;
 }
 function sphere(name,x,y,z,rx,ry,rz,key,pal,parent=root){
  const g=new T.SphereGeometry(1,detail?12:8,detail?8:5).scale(rx,ry,rz).toNonIndexed();
  return adapt(name,g,key,pal,parent,x,y,z,x*5+y*9+z*14);
 }
 function disk(name,r,d,sz,key,pal,parent,x,y,z,angle=0){
  const g=new T.CylinderGeometry(r,r,d,sz,1,false,angle).toNonIndexed();
  return adapt(name,g,key,pal,parent,x,y,z,x*7+z*8);
 }
 function trimPlate(name,P,dep,key,pal,par,x,y,z,ry=0){
  const shape=P.map(([a,b])=>[a,-b]).reverse();
  const o=loft(name,[[-dep/2,lift(shape,.93,.91)],[-dep/2+.017,shape],[dep/2-.019,shape],[dep/2,lift(shape,.91,.89)]],pal,key,par,x+z*5);
  o.rotation.set(Math.PI/2,ry,0,'YXZ');o.position.set(x,y,z);return o;
 }
 function splits(name,len,n,x,z,rot,foot){
   const G=group(name,foot,x,0,z);G.rotation.y=rot;
   for(let i=0;i<n;i++){
    const P=i%2?slate:['#2E293E','#453D54','#615871','#6E647C'];
    const u=(i-(n-1)/2)*len/n,seed=i*7.15+x*7+z*4.9;
    const wid=len/n-(.014+i*.0028),deep=.338+.014*(rand(seed+.5)-.5),height=.325+(rand(seed+.9)-.5)*.036;
    const raw=oct(wid,deep,.034+.039*rand(seed+2.8)).map(([a,b],j)=>[a+(rand(seed+j*5)-.5)*.025,b+(rand(seed+j*6.8)-.5)*.025]);
    const o=loft('Individual cleaved basalt foundation block '+i,[[.002,lift(raw,.941,.907,0,-.006)],[.043,raw],[height-.058,lift(raw,1.01,.994,0,-.002)],[height,lift(raw,.934,.900,.002,-.012)]],P,'stone',G,seed);
    o.position.set(u,.001,0);o.rotation.y=.017*(i%3-1);
  }
 }
 const pl=group('Solid square ash-purple stone foundation');
 block('Fully closed masonry core',2.625,.312,2.541,0,.003,-.067,'stone',slate,.045,pl);
 splits('Four visible stone courses with deep joints',2.60,4,0,1.16,0,pl);
 splits('Right basal stone line',2.384,4,1.245,-.105,Math.PI/2,pl);
 splits('Rear stone line (height continues around building)',2.62,4,0,-1.304,0,pl);
 splits('Left basal stone line',2.38,4,-1.245,-.105,Math.PI/2,pl);
 block('Vestibule floor behind inset entrance',1.930,.094,1.73,0,.246,.02,'iron',['#20171B','#291F23','#3D2B2D'],.016,pl);
 const frame=group('Gold-shod charcoal pavilion, deep recessed center');
 const ax=.891, az=.873;
 const profile=[[-.298,-.158],[-.163,-.278],[.132,-.272],[.280,-.133],[.307,.117],[.227,.252],[-.205,.239],[-.292,.118]];
 const shield=[[-.287,-.132],[-.194,-.237],[.202,-.239],[.279,-.12],[.241,.097],[.147,.241],[-.119,.277],[-.239,.111]];
 for(const X of [-1,1])for(const Z of [-1,1]){
  const x=X*ax,z=Z*az,g=group('Corner support '+(Z===1?'front':'rear')+' '+(X===1?'right':'left'),frame,x-.026,0,z+.061);
  const near=X>0&&Z>0;const dx=X>0?(Z>0?-.048:-.082):Z>0?.019:0,dz=X>0?(Z>0?.061:.077):Z>0?-.025:0;
  const dy=X>0?(Z>0?.014:.041):Z<0?.036:.007;
  const head=group('Cast gold top keyed to the tapered post',g,dx,dy,dz);
  const ring=oct(.505,.492,.071);
  loft('Solid tapered blue-black pillar',[[.49,lift(ring,1,1,X*.032,Z*.009)],[.61,lift(ring,1.03,1.02,X*.017,Z*.019)],[1.035,lift(ring,.92,.87,X*.005,0)],[1.57,lift(ring,.93,.87,-X*.051+dx*.56,-Z*.032+dz*.54)],[2.220,lift(ring,.91,.88,-X*.096+dx*.89,-Z*.036+dz*.89)]],iron,'iron',g,13*x+29*z);
  const shoe=oct(.715,.692,.103).map(([u,v],j)=>[u+(rand(j*8+x*52)-.47)*.017,v+(rand(j*5+z*69)-.5)*.015]);
  function topOfShoe(wx,wz,amount){
   return lift(shoe,wx,wz).map(([u,v],j)=>[u,v,amount*(
    (X>0?(Z>0?.080:.104):.022)*(0.72+(u*X)/.403)
    +(X>0?(Z>0?.125:.168):.049)*Math.max(0,-v*Z/.32)**1.22
    +.020*(rand(j*4.17+x+z*3.17)-.5))]);
  }
  loft('Cast foot with solid high lip and raised outer shoulders',[
   [.300,lift(shoe,.885,.900)],[.349,shoe],[.564,lift(shoe,1,1)],
   [.685,topOfShoe(1.0,.983,.48)],[.746,topOfShoe(.987,.961,.92)],
   [.787,topOfShoe(.884,.857,1.02)]],footGold,'gold',g,14*x+22*z);
  const cap=oct(X>0&&Z>0?.696:.638,X>0&&Z>0?.673:.635,.105).map(([a,b],j)=>[a+.029*(rand(j*12+x*98+z*12)-.50),b+.034*(rand(j*4+z*51)-.5)]);
  const rise=near?.069:X>0?.161:Z>0?.101:.063;
  const rim=cap.map(([x,z],i)=>{
    const p=(x*X>.25&&z*Z>.20)||(x*X>.20&&z*Z>.25);
    const v=p&&!near?.056:0;
    return [x+X*v*(i%2?.78:1),z+Z*v*(i%2?1:.68)];
  });
  const lid=loft('Single irregular tapered gold capital with joined rim',[ [1.809,lift(cap,.57,.59,-X*.051,-Z*.019)],[1.865,lift(cap,.78,.72,-X*.014,0)],[2.086,lift(cap,.924,.934)],[2.176,rim],[2.235,lift(rim,.926,.932,-X*.008,-Z*.004)],[2.270,lift(rim,.814,.833,-X*.006,-Z*.014)]],
     near?['#855819','#AE7727','#CD8B2B','#DEA23A','#EFAD48']:goldLight,'gold',head,18*x-24*z);lid.position.y=rise;
  // Gold vertical shields are separate bevelled pieces, not colour painted on the pillar.
  const sideAngle=X*Math.PI/2,capAngle=sideAngle-(X>0?.216:0),capZ=X>0?.122:-Z*.006,capY=X>0?.065:0;
  const footY=X>0&&Z<0?.316:0,footX=X>0&&Z<0?.032:near?-.012:0,footZ=X>0&&Z<0?-.018:near?.047:0;
  trimPlate('Angular outward gold foot plate',shield,.108,'gold',footPlate,g,X*.360+footX,.563+footY,-Z*.015+footZ,sideAngle);
  trimPlate('Angular outward gold capital plate',profile,.105,'gold',goldLight,head,X*.300,2.046+rise+capY,capZ,capAngle);
  sphere('Inset black-silver stud in outer gold foot',X*.423+footX,.550+footY,-Z*.022+footZ,.033,.070,.072,'iron',['#161725','#272838','#626176','#A29A9E'],g);
  sphere('Inset black-silver stud in outer gold capital',X*.363,2.056+rise+capY,capZ+.011,.036,.069,.067,'iron',['#11121D','#282939','#5F606F','#A09AAA'],head);
  if(X>0){
   const lip=[[-.278,-.085],[-.184,-.129],[.206,-.140],[.273,-.043],[.229,.112],[.128,.142],[-.037,.096],[-.244,.081]];
   trimPlate('A cast gold lip climbs the front face instead of hovering',lip,.057,'gold',gold,g,.021,.740,Z*.293,Z>0?0:Math.PI);
   if(detail){
    for(const [j,u] of [[0,-.168],[1,.135]]){
     block('Short irregular gold edge wear fleck',.008,.116-j*.033,.018,.417,.669-j*.09,u,
      'gold',['#9F6C29','#BE8E38','#DAA646'],.004,g,.16*(j-1.1),0,.10);
    }
   }
   const H=group('Dark countersunk metal well under gold foot rivet',g,.413+footX,.547+footY,-Z*.022+footZ);
   disk('Feet screw shank, short countersunk ring',.087,.014,detail?12:8,'iron',['#2E241A','#483327','#655039'],H,0,0,0,.07).rotation.z=-Math.PI/2;
   if(detail){
    sphere('Tiny pale fleck caught by the front foot stud',.447+footX,.567+footY,-Z*.021+footZ,.008,.016,.014,'paper',['#776C6D','#A09693','#C4B9AB'],g);
    sphere('Tiny pale fleck caught at edge of capital rivet',.396,2.080+rise+capY,capZ+.009,.008,.017,.015,'paper',['#776C6D','#A09693','#C4B9AB'],head);
   }
  }
  if(X<0){
   disk('Black inset at exposed cap crown',.082,.021,detail?12:8,'iron',['#191720','#262636','#3A394E'],head,X*.052+(Z>0?.089:0),2.273+rise,Z*.058-(Z>0?.093:0));
   sphere('Rounded dark inset rivet at cap top',X*.052+(Z>0?.089:0),2.289+rise,Z*.058-(Z>0?.093:0),.062,.048,.062,'iron',['#12121B','#292838','#48485F','#96909B'],head);
  }
  if(!near){
   const tip=group('Cast corner point connected into the gold cap',head,X*.243,2.157,Z*.227);
   tip.rotation.y=Math.atan2(X,Z);if(X<0&&Z<0){tip.scale.y=1.94;tip.position.x+=.040;}else tip.position.y+=rise*.72;
   loft('Point carved out of the same flared gold shoulder',[[0,[[-.112,-.112],[.130,-.084],[.143,.097],[-.091,.109]]],[.086,[[-.069,-.078],[.102,-.071],[.061,.137],[-.065,.139]]],[.166,[[-.013,.129],[.023,.134],[.012,.187],[-.030,.168]]]],
    goldLight,'gold',tip,82+X*4+Z*3);
  }
 }
 for(const x of [-.944,.944]){
  const G=group(x>0?'Crimson crossbeam across right-facing bay':'Opposite crimson crossbeam return',frame,x,.060,0);
  G.rotation.x=x>0?-.043:.018;
  block('Main chipped red cap crossbeam',.366,.305,2.098,x>0?-.052:-.014,1.878,0,'red',x>0?red:redDark,.043,G);
  for(let i=0;i<3;i++)block('Segmented red beam upper facing',i===1?.473:.436,.129,i===1?.691:.625,
    x>0&&i!==1?-.049:-.010,2.084,-.654+i*.654,'red',i===1?redDark:red,.030,G,0,.008*(i-1),0);
  const p=group('Centered gold band spans beam top and face',G,x>0?.057:-.028,2.139,.012);
  block('Gold top of crossbeam retainer',.471,.111,.177,.007,.005,0,'gold',goldLight,.024,p,0,.046,-.031);
  block('Bent gold tail of crossbeam retainer',.113,.350,.176,x>0?.211:-.200,-.271,0,'gold',goldLight,.024,p,.052,0,.008);
  block('Dark floor just within the right arch',.062,.58,1.775,x*.32,.254,-.006,'leather',['#161017','#23161B','#342323'],.024,frame);
 }
 for(const z of [-.909,.909]){
  block('Weathered slate colored transverse top rail',z>0?1.438:1.96,.240,.361,z>0?-.241:0,2.005,z,'stone',slate,.039,frame);
  block('Slate upper rail face sitting between corner caps',z>0?1.407:1.895,.066,.321,z>0?-.243:0,2.208,z,'stone',['#3C394D','#555268','#6A6681'],.017,frame);
 }
 const elbow=group('Crimson end sleeve caps the open ash-colored lintel',frame,.334,1.977,.969);
 elbow.rotation.y=.022;
 loft('Broad square crimson corner transition into gold',[
   [0,oct(.581,.378,.046)],[.066,oct(.591,.406,.059)],[.259,lift(oct(.581,.398,.054),.987,1.0)],
   [.306,lift(oct(.581,.400,.054),.907,.873,-.007,-.013)]],
  ['#70252D','#AC3739','#C34343','#DB574F'],'red',elbow,33);
 block('Dark hidden red structural gusset just below the top sleeve',.333,.205,.298,.496,1.919,.803,
   'red',redDark,.032,frame,0,0,-.073);
 for(const x of [-1.074,1.074])for(let k=0;k<2;k++){
  const B=group('Gold threshold block flush between the two column feet',frame,x-.043,.318,-.305+k*.622);B.rotation.set(.033*(k-1),-.013+.029*k,-.085*Math.sign(x));
  const G=oct(.652,.627,k?.079:.070).map(([u,v],i)=>[u+(rand(i*.71+x+k*5)-.53)*.030,v+(rand(i*1.9+k)*.034-.020)]);
  const bevelTop=lift(G,.895,.932,-.027*x,.009*k).map(([u,v],i)=>[u,v,.025*(v*(k?1:-1))+.009*(rand(i+x)-.52)]);
  loft('Sloping facet of broad low gold threshold block',[[0,G],[.071,lift(G,1.009,.997)],[.360+.009*k,lift(G,1,.967)],[.457+.036*k,bevelTop]],k?['#90591D','#C48830','#DCA244','#EDAF4C']:['#8D551B','#C2802B','#D99B3F','#EBA847'],'gold',B,k*18+x*42);
 }
 const inner=group('Deep dark room and structural inner wall, not a facade',root);
 block('Solid back wall of recessed training room',1.832,1.491,.222,0,.308,-.732,'iron',['#17151C','#222028','#2B2934','#3A3746'],.037,inner);
 // Both exact-level references show the same front pose. Rear joint detail
 // continues the visible materials without treating reverse trim as observed.
 const rearTrim=group('Inferred continued reverse slate edge and wall courses',inner);
 block('Solid recessed back panel between charcoal corner piers',1.336,.951,.100,.055,.489,-.859,'iron',
    ['#23242B','#30313C','#3D404C','#484B58'],.034,rearTrim);
 for(const j of [0,1,2]){
  const yy=.543+j*.311;
  block('Short bevelled seam separating rear charcoal courses',1.126-j*.053,.058,.037,.025+.008*j,yy,-.913,'iron',
    j===1?['#22232C','#343440','#435060']:['#242530','#323443','#454957'],.013,rearTrim,0,0,.004*(j-1));
 }
 block('Bottom seal against stone foundation below rear wall',1.327,.093,.093,.028,.325,-.850,'stone',slate,.014,rearTrim);
 block('Shadowed inner partition behind the gray entrance furniture',1.665,1.361,.231,-.035,.389,.652,'iron',['#252A2C','#374448','#536264','#5B696A'],.055,inner);
 for(const x of [-.641,.641])block('Angled steel edge of sunk front panel',.122,1.325,.089,x-.03,.401,.770,'iron',
  ['#31353E','#444850','#5C6873','#778592'],.027,inner,0,0,x*.11);
 const inlay=['#363B41','#535E66','#687781','#88939D'];
 polyBar('Turned charcoal slate metal border around inset front panel',[
   [-.250,1.318,.848,.044],[-.267,1.062,.891,.062],[-.262,.851,.915,.075],[-.219,.722,.925,.082],[-.117,.641,.927,.078],[.025,.588,.915,.072],[.183,.558,.896,.054]],
   'iron',inlay,inner,detail?12:8);
 for(const q of [0,1,2,3])block('Subtle dark teal plank seam inside frame',.012,.731,.013,-.497+q*.228,.607,.795,'iron',['#23282C','#324044','#3D4B50'],.004,inner,0,.004*(q-1),0);
 block('Dark muted red metal panel low behind console',1.082,.442,.112,-.055,.404,.815,'red',redDark,.037,inner);
 block('Dark interior roof supporting the book',1.612,.144,1.670,0,1.895,0,'iron',['#20191E','#2C252D','#403646'],.031,inner);
 for(const x of [-.409,.391])beam('Occluded deep wooden diagonal brace',[x,.465,-.663],[x*.59,1.601,.244],.112,.145,
  'wood',['#261E1B','#35271F','#4C3225','#56392B'],inner);
 const roofBrace=group('Inset red diagonal training canopy members',root);
 beam('Muted dark red true diagonal under left rim of the closed tome',[-.764,1.950,-.785],[.535,1.978,.682],.178,.144,'red',redDark,roofBrace);
 beam('Near red diagonal rises softly over the recessed bay',[-.760,1.938,.740],[.680,1.981,-.577],.137,.127,'red',redDark,roofBrace);
 const book=group('Closed oversized brown Warden tome',root,-.078,2.318,.065);
 book.rotation.set(.116,-.027,-.337,'YXZ');book.scale.set(.799,.979,.737);
 book.updateMatrixWorld(true);
 for(const v of [V(-.456,.047,-.386),V(.493,.048,.428)]){
  const target=book.localToWorld(v);
  const mountX=target.x*.72,mountZ=target.z*.65;
  beam('Occluded crimson bearing tenon joins book cover to cross-brace',
   [mountX,1.977,mountZ],target.toArray(),.171,.142,'red',['#44242A','#5B2930','#743237','#85383C'],roofBrace);
 }

 const cover=oct(1.57,1.59,.129);
 loft('Lower brown leather cover with rounded corners',[[.002,lift(cover,.93,.94)],[.030,cover],[.110,cover],[.142,lift(cover,.977,.974)]],leather,'leather',book,4);
 loft('Inset real closed page block',[[.135,lift(cover,.915,.916)],[.155,lift(cover,.924,.931)],[.264,lift(cover,.927,.936)],[.285,lift(cover,.908,.923)]],paper,'paper',book,26);
 block('Exposed layered pale edge sits just inside right cover',.085,.105,1.412,.735,.163,.006,'paper',
   ['#806350','#AD8865','#CCA77C','#D9B58B'],.014,book,-.023,0,-.012);
 for(let i=0;i<(detail?5:3);i++){
  const H=.160+i*(detail?.019:.041),z=.006+(rand(i*2.2)-.5)*.015;
  block('Uneven paper striation along book fore-edge',.010,.004,1.391+.027*rand(i),.775,H,z,'leather',i%2?['#806548','#9B7A55','#BB976A']:['#6E4F3F','#886345','#A57F5C'],.0015,book,0,0,i*.0007);
 }
 loft('Top brown leather cover with softer downturned edge',[[.259,lift(cover,.971,.976)],[.272,cover],[.337,lift(cover,1,1)],[.372,lift(cover,.980,.990,0,-.003)],[.393,lift(cover,.918,.939,0,-.014)],[.395,lift(cover,.846,.861,0,-.030)],[.413,lift(cover,.563,.582,-.017,-.027).map(([x,z],j)=>[x,z,.005*Math.sin(j*1.23)])]],leather,'leather',book,57);
 // The curved spine is a real rounded solid across the near book edge.
 polyBar('Curved leather spine with deep rounded belly',[[-.772,.219,.652,.137,.86],[-.725,.214,.683,.165,1.116],[-.640,.214,.715,.187,1.24],[.632,.214,.726,.193,1.22],[.729,.211,.709,.168,1.109],[.785,.212,.691,.135,.90]],
 'leather',['#55352A','#634034','#734E3C','#7C5642','#76503D','#614032'],book,detail?18:12);
 for(const x of [-.677,.666])for(const z of [-.675,.693]){
  const h=group('Sectional rounded gold strap wrapping upper leather corner',book,x,.235,z);
  h.rotation.y=z>0?-.038:Math.PI+.090;h.scale.set(1.20,.95,z>0?1.29:1.15);
  // Closed band mesh curls around edge and sits flush with the leather.
  const U=[[-.226,.185],[-.118,.190],[-.017,.190],[.057,.161],[.116,.101],[.147,.018],[.147,-.061],[.107,-.138],[.020,-.165],[-.091,-.164]];
  const q=detail?U:U.filter((_,i)=>![1,5,7].includes(i)),col=[],vert=[],G=goldLight.map(C);
  const row=q.map(([zz,yy],j)=>Array.from({length:8},(_,k)=>{
   const t=k*Math.PI*.25,side=Math.cos(t),n=Math.sin(t);
   const y1=q[Math.max(0,j-1)][1],z1=q[Math.max(0,j-1)][0],y2=q[Math.min(q.length-1,j+1)][1],z2=q[Math.min(q.length-1,j+1)][0],D=Math.hypot(y2-y1,z2-z1);
   const bevel=j===0||j===q.length-1?.81:1;
   return [side*.121*bevel+(z>0?.002:-.018),yy+n*.033*(z2-z1)/D,zz-n*.033*(y2-y1)/D];
  }));
  const put=(P,j,k,b=1)=>{vert.push(...P);const t=G[2].clone().lerp(G[3],.43+.49*Math.sin(k/8*Math.PI*2));t.lerp(G[1],j===0?.16:0);t.multiplyScalar(b*(.88+rand(k*.7+j*.8+x)*.17));col.push(...t.toArray());};
  for(let j=0;j<row.length-1;j++)for(let k=0;k<8;k++){
   const n=(k+1)%8;
   put(row[j][k],j,k);put(row[j][n],j,n);put(row[j+1][k],j+1,k);
   put(row[j][n],j,n);put(row[j+1][n],j+1,n);put(row[j+1][k],j+1,k);
  }
  for(const j of [0,row.length-1])for(let k=0;k<8;k++){
   const n=(k+1)%8,M=[0,...q[j].slice().reverse()];
   put(M,j,k,.9);put(row[j][j?k:n],j,k,.9);put(row[j][j?n:k],j,n,.9);
  }
  make('Full closed antique rim strap',vert,col,'gold',h);
 }
 const crest=group('Hexagonal gold mount and hot pink jewel',book,-.075,.410,-.078);
 const hex=(r)=>Array.from({length:6},(_,i)=>[r*Math.cos(Math.PI/3*i+.525),r*Math.sin(Math.PI/3*i+.525)]);
 const setting=[
  [.367,.003,'#8E5B29'],[.395,.022,'#A36A2F'],[.388,.072,'#BA853A'],
  [.349,.108,'#E6B14D'],[.277,.105,'#E3AE4E'],[.261,.082,'#BE853B'],
  [.253,.048,'#845827'],[.267,.022,'#96622A'],
 ];
 {
  const P=[],C0=[];const coat=setting.map(x=>C(x[2]));
  const rows=setting.map(([r,y])=>hex(r).map(([x,z])=>[x,y,z]));
  const put=(k,j,t)=>{P.push(...rows[k][j]);const c=coat[k];C0.push(c.r*t,c.g*t,c.b*t);};
  for(let k=0;k<rows.length;k++)for(let j=0;j<6;j++){
   const J=(j+1)%6,K=(k+1)%rows.length,st=.91+.114*rand(j*6.71+k*.30);
   put(k,j,st);put(K,j,st);put(K,J,st);
   put(k,j,st);put(K,J,st);put(k,J,st);
  }
  make('Single solid gold chamfered hexagonal jewel bezel',P,C0,'gold',crest);
 }
 loft('Pink multi-facet gem inset, geometric central table',
  [[.042,hex(.249)],[.083,hex(.258)],[.110,lift(hex(.253),1,1,.001,.003)],
   [.151,lift(hex(.222),1,1,-.011,.010)],[.176,lift(hex(.147),1.01,1.0,.009,-.013)]],
  ['#A73591','#D24DC1','#E762DA','#F478E7','#FA8DF1'],'eye',crest,34);
 const sheen=group('Painted small specular spot at edge of gem table',crest,-.049,.174,.011);
 loft('Raised inset gemstone highlight',[[0,hex(.047)],[.009,lift(hex(.035),1,1,.007,-.006)]],['#F8A1ED','#FFCEF6'],'eye',sheen,6);
 const prop=group('Gray tilted stepped entrance fitting and compact wood steps',root,-.13,.122,1.079);
 const slateLight=['#3A3643','#565565','#76768B','#9393A6'];
 block('Sloped entrance lower dark red backing',.88,.450,.452,0,.170,.061,'red',redDark,.052,prop);
 block('Massive gray overhanging pedestal',.948,.326,.494,0,.252,.169,'stone',slateLight,.040,prop,.010,.073,-.022);
 const lap=group('Tilted solid slate console and raised lower lip',prop,-.080,.663,.169);lap.rotation.x=.455;lap.rotation.z=-.029;
 const under=[[-.525,-.296],[.448,-.317],[.560,-.232],[.558,.188],[.448,.358],[-.372,.332],[-.552,.206],[-.558,-.194]];
 loft('Slate console solid tapered backing',[
  [-.245,lift(under,.727,.741,.003,-.040)],[-.168,lift(under,.846,.840,.012,-.006)],
  [-.080,lift(under,.969,.957)],[-.016,under],[.074,lift(under,.925,.931,-.003,-.012)]],
  ['#48424E','#635C6C','#777487','#868495','#A19EAC'],'stone',lap,45);
 const deskTop=[[-.448,-.271],[.406,-.291],[.468,-.243],[.491,.171],[.443,.264],[-.404,.266],[-.483,.203],[-.484,-.229]];
 const deskTopMesh=loft('Subtly non-rectangular slate face of front fitting',[[.046,lift(deskTop,.974,.965)],[.062,deskTop],[.103,lift(deskTop,.984,1.0)],[.123,lift(deskTop,.944,.951)]],
  ['#575461','#757083','#8F8A9D','#9A94A3'],'stone',lap,34);
 deskTopMesh.position.z=-.014;
 block('Overhanging pale front lip of console',1.145,.109,.111,0,.049,.315,'stone',['#69616E','#8F8596','#ADA0AE','#B5A9B1'],.027,lap);
 for(const x of [-.507,.518])block('Reinforced raised slate side of console',.104,.094,.559,x,.051,.033,'stone',slateLight,.022,lap);
  for(const z of [-.189,.192]){
   const cut=group('Crisp inset dark lip shadow line',lap,0,.005,z);
   block('Beveled tucked under side of the slate tray',.879,.021,.060,0,0,0,'iron',['#3B3B4C','#47475B','#565668'],.006,cut);
 }
 const wedge=group('Small angled dark stone wedge on the console',lap,-.136,.118,.089);wedge.rotation.set(.068,-.26,.12);
 loft('Broad wedge with visibly fine point',[[0,oct(.203,.240,.046)],[.060,lift(oct(.203,.240,.046),.93,.95)],[.191,lift(oct(.203,.240,.046),.18,.41,.067,-.016)]],
  ['#3D4249','#5C646B','#72787A'],'iron',wedge,86);
 const hook=group('Raised metal strap above the tilted stone',lap,.263,.098,-.019);
 hook.rotation.y=-.178;
 polyBar('Narrow joined handle with true opening below middle',[
   [0,.000,-.205,.040,.67],[0,.046,-.179,.036,.78],[0,.063,-.118,.039,.78],[0,.060,.119,.037,.76],[.004,.044,.168,.035,.77],[.006,.000,.192,.038,.70]],
   'iron',['#3F4247','#4A4F54','#626874','#5F616C','#454951','#494B56'],hook,detail?9:7);
 if(detail){
  block('Raised small gray contact chip near the strap lower shoe',.063,.008,.035,.221,.122,.147,'stone',
    ['#6C6373','#898494','#9C95A1'],.003,lap,0,.023,.25);
 }
 const stair=group('Two warm brown wood treads below console',prop,-.105,-.118,.470);
 for(let i=0;i<2;i++){
  const w=.714-i*.055,d=.320+i*.003,y=.031+i*.121,z=.246-i*.169;
  const tread=[
   [-w*.525+d*.12,-d*.487],[w*.433,-d*.490],[w*.495,-d*.368],[w*.501,d*.312],
   [w*.387,d*.489],[-w*.371,d*.501],[-w*.499,d*.352],[-w*.504,-d*.319],
  ];
  const P=i?['#472D1E','#62432A','#795637','#8C633F']:['#40281B','#5D3D27','#775536','#906442'];
  const o=loft('End-grain lower tread '+i,[[0,lift(tread,.925,.918)],[.018,tread],[.091,lift(tread,.986,.992)],[.111,lift(tread,.923,.937,0,-.004)]],P,'wood',stair,i+43);
  o.position.set(-.021+i*.032,y,z);o.rotation.set(-.022,0,.034-i*.031);
  for(const x of [-.226,.223])block('Short supporting timber under tread',.085,.066+i*.071,.269,x,.001,.214-i*.145,'wood',wood,.012,stair,.014*x,.022,.031);
  if(detail)for(let e=0;e<4;e++){
   const x0=(rand(i*4.17+e*3.8)-.50)*.495,z0=z+(rand(i*2.6+e*7.1)-.45)*.195;
   block('Short irregular darker grain check cut across exposed tread',.113+.087*rand(e+i*3),.003,.005+(e%3)*.002,x0,y+.109,z0,
    'wood',['#472C20','#573A29','#70492D'],.0011,stair,0,-.010,.051*(e-1));
  }
 }
 const staff=group('Leaning brown apprentice staff with crimson wraps',root,-.732,.012,1.808);
 staff.rotation.set(-.117,0,-.177);staff.scale.y=1.300;
 polyBar('Gnarled staff through its tied support',[[0,0,0,.028],[.007,.14,0,.043],[.017,.48,0,.046],[-.012,.74,-.008,.045],[-.014,1.012,.019,.059],[-.067,1.183,.012,.055],[-.095,1.264,.009,.060],[-.074,1.340,.002,.048],[-.056,1.362,-.001,.030]],
  'wood',['#4B3424','#684A32','#695137','#80603F','#75563B','#866647','#785941','#6A513D','#5D4432'],staff,detail?11:7);
 polyBar('Angled small natural fork on the staff',[[.008,.929,0,.059],[.102,1.026,.005,.056],[.220,1.051,-.019,.051],[.258,1.127,-.037,.021]],
  'wood',wood,staff,detail?11:7);
 for(const [j,y] of [0.41,0.54,1.027,1.103].entries()){
  const B=disk('Red wrap, weathered edging',j<2?.061:.070,.061,detail?10:7,'red',redDark,staff,j<2?-.008:-.032,y,0,.36);
  B.rotation.x=.18*(j%2-1);B.rotation.z=.29*(j%2);
 }
 polyBar('Uneven crimson binding bends up onto the fork of the staff',[
  [-.131,1.145,.030,.027,.90],[-.098,1.084,.052,.034,1.12],[-.045,1.041,.049,.037,1.14],[.042,1.031,.060,.030,1.12],[.129,1.006,.069,.026,.9],[.219,1.043,.040,.022,.78]],
  'red',['#66282F','#81313B','#AB4647','#AF484E','#943139','#74292F'],staff,detail?10:7);
 if(detail)beam('A short red trailing knot tied to the wooden branch',[.116,1.021,.042],[.174,.971,.075],.040,.041,'red',redDark,staff);
 const glowPlate=group('Dark warm lip at base of entrance stones',root,-.101,.112,1.180);
 block('Half-hidden rust-orange plate below the stone console',.624,.130,.197,.254,.044,.083,'red',
   ['#893C2D','#AF4B2E','#CD6D3A','#DC8042'],.034,glowPlate,-.106,0,.13);
 block('Small edge of upper hood receiving warm reflection',.126,.103,.224,.271,.143,.039,'stone',
   ['#4A404A','#665054','#967365','#A7826E'],.025,glowPlate,-.091,.07,.12);
 const flameBase=group('Low ritual brazier glow and ember stones',root,.539,.011,1.581);
 const flame=['#F08131','#FFB947','#FFF072','#FFFBA4'];
 const flameWhite=['#FFBA44','#FFF991','#FFFFC4','#FFFFF1'];
 for(const [j,F] of [[0,[-.091,.017,.006,.154,.135,.126]],[1,[.036,.037,.017,.137,.225,.135]],[2,[.118,.019,.089,.091,.115,.073]],[3,[.004,.033,.103,.110,.163,.077]],[4,[-.038,.024,-.076,.108,.138,.091]]]){
  const [x,y,z,w,h,d]=F.map((v,i)=>i>2?v*(i===4?1.69:1.58):v),L=oct(w*2,d*2,Math.min(w,d)*.46+rand(j)*.018).map(([a,b],k)=>[a+(rand(j*2.7+k)-.5)*.049,b+(rand(j*3.14+k)-.5)*.040]);
  const o=loft('Interleaved bright low angled flame facet '+j,[[0,lift(L,.72,.69)],[h*.28,L],[h*.64,lift(L,.82,.85,.026,-.005)],[h*.86,lift(L,.57,.61,.039,-.021)],[h,lift(L,.174,.236,.013,-.041)]],j>1?flame:flameWhite,'eye',flameBase,37+j*9);
  o.position.set(x,y,z);o.rotation.set((j-1)*.043,j*.47,(j-2)*-.059);
  if(j<2){
   const g=o.geometry,pos=g.attributes.position,colors=g.attributes.color;
   for(let k=0;k<pos.count;k++){
    const amp=.91+.17*Math.min(1,pos.getY(k)/(.58*h));
    colors.setXYZ(k,colors.getX(k)*amp,colors.getY(k)*amp,colors.getZ(k)*amp);
   }
  }
 }
 if(detail)for(let k=0;k<10;k++){
  const x=(rand(k*.81+1.2)-.50)*.62,y=.033+rand(k*3.1+.3)*.19,z=(rand(k*1.34+1.09)-.53)*.33;
  block('Tiny scattered spark near the front feet',.022+(k%3)*.009,.019,.022,x+.012,y,z,
    'eye',['#C96238','#FFC34F','#FEDD68','#FFF5AD'],.005,flameBase,k*.26,.18,k*.40);
 }
 const fleck=group('Second faint yellow fleck visible under the side of the staff',root,-.747,.073,1.539);
 loft('Low golden ember catch partly obscured by left tread',[[0,oct(.105,.092,.027)],[.051,oct(.106,.086,.028)],[.111,lift(oct(.104,.088,.027),.66,.62,.014,0)],[.143,lift(oct(.104,.086,.028),.32,.41,.012,-.002)]],
  ['#EF9C41','#FFD35B','#FFF68B','#FFFBD1'],'eye',fleck,71);
 for(let j=0;j<5;j++){
  const t=.412+j*1.055;
  block('Smoky ember stone under modeled glow',.089,.034,.068,.178*Math.cos(t),.002,.140*Math.sin(t),'iron',iron,.012,flameBase,0,0,t);
 }
 const assembly=new T.Group();assembly.name='Ground centered tile-fit geometry';
 for(const o of [...root.children])assembly.add(o);
 root.add(assembly);assembly.scale.set(.985,1,.875);assembly.position.set(.001,0,-.063);
 // Apply the small stationary amber bounce in object-local vertex colours, without
 // adding per-instance lights or textures. Suppress it on hidden/rear stone.
 root.updateMatrixWorld(true);
 const q=V();
 for(const [o,key] of parts){
  if(!/foundation block|stair|tread|Raised rim|foot plate|basalt|under the stone console|under the right of slate|gold block|threshold block|around the console|pedestal/i.test(o.name)||key==='eye')continue;
  const g=o.geometry,position=g.getAttribute('position'),colors=g.getAttribute('color');
  for(let i=0;i<position.count;i++){
   q.fromBufferAttribute(position,i).applyMatrix4(o.matrixWorld);
   const r=Math.hypot(q.x-.361,(q.y-.14)*1.17,q.z-1.232);
   const b=Math.max(0,1-r/.553)**2.0;
   colors.setXYZ(i,colors.getX(i)+b*.151,colors.getY(i)+b*.052,colors.getZ(i)+b*.004);
  }
 }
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
  for(const [key,d] of store)make(key+' · Dark Barracks 10 material batch',d.p,d.c,key,root,d.n,d.f).userData.partNames=d.parts;
  templates.set(detail,root);
 }
 return batch?root.clone():root;
}
export function instanceDarkBarracks10(T,placements,{detail=true}={}){
 if(!Array.isArray(placements)||placements.some(x=>!x?.isMatrix4))throw new TypeError('Expected THREE.Matrix4 tile placements');
 const g=new T.Group();g.name='Dark Barracks 10 · instanced tile placements';if(!placements.length)return g;
 const template=createDarkBarracks10(T,{detail}),M=new T.Matrix4();template.updateMatrixWorld(true);
 for(const src of template.children){
  const o=new T.InstancedMesh(src.geometry,src.material,placements.length);o.name=src.name;o.castShadow=src.castShadow;o.receiveShadow=src.receiveShadow;
  placements.forEach((m,i)=>o.setMatrixAt(i,M.multiplyMatrices(m,src.matrixWorld)));o.instanceMatrix.needsUpdate=true;
  o.computeBoundingSphere();o.computeBoundingBox();g.add(o);
 }
 return g;
}
