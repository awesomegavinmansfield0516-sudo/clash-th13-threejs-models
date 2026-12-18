// Original, reference-observed procedural Squad Barracks 6 model. No game assets.
export const squadBarracks6Spec=Object.freeze({id:'squad-barracks-6',level:6,townHall:13,footprint:Object.freeze([3,3]),origin:Object.freeze([0,0,0]),front:'+Z',unitsPerTile:1,approximateDisplayHeight:2.94,frontDecorativeOverhang:.03,state:'idle'});
const shared=new WeakMap();
function getCache(T){
 if(shared.has(T))return shared.get(T);
 const mat=(roughness,metalness=0)=>new T.MeshStandardMaterial({vertexColors:true,roughness,metalness});
 const m={stone:mat(.96),sand:mat(.99),wood:mat(.93),red:mat(.87),violet:mat(.82,.04),gold:mat(.78,.045),straw:mat(.97),
 eye:new T.MeshBasicMaterial({vertexColors:true,toneMapped:false})};
 for(const [key,v] of Object.entries(m)){
  if(!v.isMeshStandardMaterial)continue;
  v.customProgramCacheKey=()=>`squadBarracks6-patina-${key}`;
  v.onBeforeCompile=p=>{
   p.vertexShader=p.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 finishPoint; varying vec3 finishV;').replace('#include <begin_vertex>','#include <begin_vertex>\nfinishV=finishPoint;');
   p.fragmentShader=p.fragmentShader.replace('#include <common>',`#include <common>
      varying vec3 finishV;
      float dbH(vec3 p){return fract(sin(dot(p,vec3(81.17,37.31,57.57)))*23421.631);}
      float dbN(vec3 a){vec3 i=floor(a),f=fract(a);f=f*f*(3.0-2.0*f);
       return mix(mix(mix(dbH(i),dbH(i+vec3(1,0,0)),f.x),mix(dbH(i+vec3(0,1,0)),dbH(i+vec3(1,1,0)),f.x),f.y),
         mix(mix(dbH(i+vec3(0,0,1)),dbH(i+vec3(1,0,1)),f.x),mix(dbH(i+vec3(0,1,1)),dbH(i+vec3(1,1,1)),f.x),f.y),f.z);}`)
    .replace('#include <color_fragment>',`#include <color_fragment>
     vec3 pf=finishV*${key==='wood'?'vec3(139.0,10.0,30.0)':key==='straw'?'vec3(87.0,5.5,78.0)':key==='red'?'vec3(111.0,49.0,15.0)':'vec3(48.0,38.0,46.0)'};
     float aa=1.0-clamp(length(fwidth(pf))*.39,0.0,.90);
     float pat=dbN(finishV*vec3(8.0,7.0,7.0))-.50;
     float paint=pat*${key==='violet'?'.34':key==='stone'?'.35':'.31'} + (dbN(pf)-.50)*aa*${key==='wood'?'.39':key==='straw'?'.34':key==='red'?'.29':'.24'};
     float band=dbN(finishV*${key==='wood'?'vec3(171.0,3.0,12.0)':key==='straw'?'vec3(23.0,11.0,7.0)':key==='gold'?'vec3(5.0,17.0,7.0)':'vec3(10.0,31.0,8.0)'})-.50;
     paint+=band*${key==='wood'?'.25':key==='gold'?'.31':key==='stone'?'.235':'.16'};
     float marker=dbN(finishV*vec3(11.0,3.75,12.5));
     float handwear=smoothstep(.51,.78,marker)*${key==='gold'?'.14':key==='stone'?'.085':key==='wood'?'.067':'.035'};
     diffuseColor.rgb*=1.0+paint+handwear;
     ${key==='sand'?`float isYard=smoothstep(.19,.25,finishV.y)*step(finishV.y,.34);
     float shade=0.30*exp(-dot((finishV.xz-vec2(-.37,-.65))*vec2(2.1,2.65),(finishV.xz-vec2(-.37,-.65))*vec2(2.1,2.65)));
     shade+=0.24*exp(-dot((finishV.xz-vec2(0.66,-.04))*vec2(1.67,2.45),(finishV.xz-vec2(.87,-.16))*vec2(1.67,2.45)));
     shade+=0.19*exp(-dot((finishV.xz-vec2(.94,.77))*vec2(2.65,3.2),(finishV.xz-vec2(.94,.77))*vec2(2.65,3.2)));
     float dust=0.095*(dbN(finishV*vec3(27.,11.,39.))-.5);
     diffuseColor.rgb*=1.0-isYard*(shade+dust);`:''}

     diffuseColor.rgb+=vec3(${key==='gold'?'.027,.012,.004':key==='stone'?'.007,.010,.015':'.002,.002,.002'})*handwear;`)
    .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
     roughnessFactor=clamp(roughnessFactor+pat*${key==='violet'?'.29':key==='gold'?'.24':'.155'},.35,.99);`);
  };
 }
 const cache={m,templates:new Map()};shared.set(T,cache);return cache;
}
export function createSquadBarracks6(T,{detail=true,batch=true}={}){
 const {m,templates}=getCache(T);if(batch&&templates.has(detail))return templates.get(detail).clone();
 const root=new T.Group();root.name='Squad Barracks · Level 6';root.userData={...squadBarracks6Spec};
 const parts=[],C=h=>new T.Color(h),V=(...x)=>new T.Vector3(...x);
 const rand=x=>{const f=Math.sin(5.17+57.293*x)*45531.98;return f-Math.floor(f);};
 const group=(name,parent=root,x=0,y=0,z=0)=>{const n=new T.Group();n.name=name;n.position.set(x,y,z);parent.add(n);return n;};
 const oct=(w,d,q=Math.min(w,d)*.12)=>[[-w/2+q,-d/2],[w/2-q,-d/2],[w/2,-d/2+q],[w/2,d/2-q],[w/2-q,d/2],[-w/2+q,d/2],[-w/2,d/2-q],[-w/2,-d/2+q]];
 const lift=(shape,mx,mz,dx=0,dz=0)=>shape.map(([x,z,dy])=>dy===undefined?[x*mx+dx,z*mz+dz]:[x*mx+dx,z*mz+dz,dy]);
 function make(name,p,c,key,parent=root,n=null,finish=p){
  const g=new T.BufferGeometry(),a=(k,v)=>g.setAttribute(k,new T.Float32BufferAttribute(v,3));a('position',p);a('color',c);
  if(finish===p&&key==='wood'&&/Dowel|ladder rail/.test(name)){
   finish=[];const lengthwise=0;
   for(let i=0;i<p.length;i+=3)finish.push(p[i+(lengthwise===0?2:0)],p[i+lengthwise],p[i+1]);
  }
  a('finishPoint',finish);
  if(n)a('normal',n);else{
   g.computeVertexNormals();
   // Use crease-aware corner normals on cast gold, stone and rounded fittings.
   // Interior planes and sharp cut corners stay angular.
   if(key==='gold'||/cleaved basalt|pedestal|slate console|paper block|tapered blue-black|upper leather cover|continuous sculpted violet|Discrete uneven straw tuft/i.test(name)){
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
 const rock=['#43443D','#5E6056','#747568','#8C8C80'];
 const gray=['#45443C','#69675D','#88867A','#A09D91'];
 const post=['#515049','#757167','#8A857A','#A19B8D'];
 const gold=['#775F35','#A1824B','#C5A461','#DABA78'];
 const sand=['#815F39','#957447','#AC8A59','#BDA071'];
 const straw=['#6D562F','#9F8044','#BDA268','#D2B877'];
 const pale=['#817044','#AA925B','#C8AE76','#D9C18D'];
 const cord=['#534124','#7A6135','#A48750','#C0A067'];
 const timber=['#4E3B28','#715839','#947747','#B09160'];
 const red=['#63362F','#95423B','#B4564B','#C9675A'];
 const purp=['#302050','#493176','#634396','#7855AD'];
 const violet=['#3A2C59','#52417B','#664993','#7759A5'];
 const dark=['#2B2425','#443328','#5F4933','#806548'];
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
  const vs=rings.map(([r,y])=>XZ(r,n,.02).map(([x,z])=>[x,y+height,z]));
  const point=(j,i,v)=>{p.push(...vs[j][i]);const q=C0[Math.min(C0.length-1,j)];const u=name.includes('ring on target')?v*(.9+.17*rand(i*.78+j*.8)):v;c.push(q.r*u,q.g*u,q.b*u);};
  for(let j=0;j<vs.length;j++)for(let i=0;i<n;i++){
   const J=(j+1)%vs.length,I=(i+1)%n,k=.89+.14*rand(i*5.7+j*.43);
   point(j,i,k);point(J,i,k);point(J,I,k);
   point(j,i,k);point(J,I,k);point(j,I,k);
  }
  return make(name,p,c,key,parent);
 }

 const yard=group('Square chamfered stone training yard');
 const P=[[-1.28,-1.412],[1.262,-1.410],[1.421,-1.247],[1.422,1.224],[1.263,1.422],[-1.245,1.423],[-1.422,1.243],[-1.418,-1.250]];
 loft('Continuous closed stone subbase',[[.004,lift(P,.974,.971)],[.060,P],[.168,lift(P,1.011,1.004)],[.242,lift(P,.946,.950)]],
  rock,'stone',yard,27);
 const deck=[[-1.243,-1.270],[1.206,-1.280],[1.303,-1.183],[1.309,1.207],[1.177,1.300],[-1.178,1.302],[-1.304,1.185],[-1.300,-1.173]];
 loft('Compacted sand with subtly uneven grain and chipped perimeter',[
  [.188,lift(deck,.95,.95)],[.238,deck],[.282,lift(deck,.994,.994).map(([x,z],i)=>[x,z,(rand(i*6.71)-.5)*.011])],
  [.292,lift(deck,.976,.975).map(([x,z],i)=>[x,z,(rand(i*5.11)-.5)*.008])],
 ],[...sand.slice(0,2),'#B6966B','#BF9E72'],'sand',yard,33);
 const corners=[[-1.203,-1.199],[1.194,-1.182],[1.197,1.198],[-1.198,1.203]];
 for(const [i,[x,z]] of corners.entries()){
  const O=group('Scuffed ochre corner fitting '+i,yard,x,.207,z);
  O.rotation.y=i*.41+.21;
  const ob=XZ(.219,8,Math.PI/8,.952).map(([x,z],k)=>[x*(1+.045*(rand(k+i*4)-.5)),z]);
  loft('Rounded chipped stone corner shoe',[[0,lift(ob,.86,.86)],[.042,ob],[.109,lift(ob,.95,.96)],[.142,lift(ob,.84,.83)]],
   rock,'stone',O,i*9+31);
  const ob2=XZ(.183,8,Math.PI/8,.93).map(([x,z],j)=>[x*(.925+.132*rand(j*8+i)),z*(.922+.133*rand(j+i*8))]);
  loft('Ochre cast corner cap with soft inset bevel',[[.096,lift(ob2,.91,.91)],[.116,ob2],[.213,lift(ob2,.99,.95)],[.248,lift(ob2,.81,.85)]],
    gold,'gold',O,i*7+13);
  const ob3=XZ(.085,6,.14,.96).map(([x,z],j)=>[x+(rand(j+i*3.16)-.5)*.016,z]);
  loft('Raised weathered centre knot on corner cap',[[.240,ob3],[.273,lift(ob3,.77,.79)],[.288,lift(ob3,.62,.62)]],
   ['#92794F','#B69B62','#DDBD7B'],'gold',O,i*16+29);
  if(detail)for(let j=0;j<3;j++){
   const v=j*2.11;
   block('Hairline dark chip in visible ochre corner',.045,.011,.023,.087*Math.cos(v),.241,.088*Math.sin(v),'gold',['#8B713D','#9D8450','#AE975E'],.004,O,0,0,v);
  }
 }
 function edging(name,axis,x,z,span,n){
  const O=group(name,yard,x,0,z);O.rotation.y=axis;
  for(let i=0;i<n;i++){
   const k=(i+.5)*span/n-span*.5;
   block('Rubbed slate margin seam',span/n-.025,.138,.176,k,.109,.020,'stone',i%2?rock:gray,.034,O,0,.023*(i-1),.018*(i-1));
   block('Low scarlet timber edging',span/n-.013,.132,.128,k,.226,-.033,'red',red,.023,O,0,0,(rand(i+x*9+z*12)-.5)*.035);
  }
 }
 edging('Left slate and red timber rail',Math.PI/2,-1.294,0,2.416,4);
 edging('Right slate and red timber rail',-Math.PI/2,1.294,0,2.41,4);
 edging('Back slate and red timber rail',Math.PI,0,-1.292,2.4,4);
 edging('Entry rail west of the stone steps',0,-.929,1.290,.559,2);
 edging('Entry rail east of the stone steps',0,.900,1.290,.648,2);
 const entry=group('Recessed front stone step and low slate stop',root,.063,0,1.282);
 block('Wide masonry entry foundation',1.087,.158,.449,-.117,.006,.002,'stone',rock,.048,entry);
 block('Lower worn pale stone tread',.807,.134,.328,-.247,.086,.094,'stone',gray,.034,entry,-.004,0,.023);
 block('Upper wide chamfered entry landing',.795,.149,.263,-.265,.193,-.051,'stone',gray,.044,entry,.021,0,-.015);
 block('Low closed connecting gray sill below the step and stop',.556,.152,.311,.309,.040,.071,'stone',rock,.027,entry,.020,0,.057);
 const stop=group('Single high cut-stone entrance stop',entry,.685,.106,.079);stop.rotation.y=-.043;
 loft('Squared slate stop with sloped shoulder and notch',[[0,oct(.323,.454,.053)],[.123,lift(oct(.371,.473,.061),.984,.96)],[.257,lift(oct(.395,.458,.050),1,1)],[.307,lift(oct(.388,.424,.047),.928,.94,-.010,-.013)]],
  gray,'stone',stop,51);
 if(detail)slabXY('Tiny shaded notch in the end of the stone stop',
    [[-.025,-.016],[.020,-.020],[.034,.006],[.018,.037],[-.017,.030]],.013,
    .050,.170,.229,'stone',['#423E36','#565046','#6B6359'],stop,.004);
 if(detail)for(let j=0;j<5;j++){
  const x=.135-.028*j,z=-.070+.036*j;
  block('Small clay fleck by entry on the sand',.028+.012*rand(j),.008+.004*rand(j*6),.021,x,.291+.001*j,1.021+z,'sand',
    ['#8C7756','#A68B66','#C9AF82'],.003,root,0,0,j*.71);
 }

 const gate=group('Reference-visible two-pier three-rung obstacle');
 const poleX=1.215, zz=[-.337,.832];
 const Y=[.254,.649,.941,1.372,1.647,2.019,2.348,2.562];
 for(const [pi,z] of zz.entries()){
  const Pier=group(pi?'Near carved gray masonry pier':'Far carved gray masonry pier',gate,poleX+(pi?-.091:-.018),0,z);
  for(let j=0;j<Y.length-1;j++){
   const q=(Y[j]+Y[j+1])*.5, w=T.MathUtils.lerp(.445,.290,q/2.60),d=w*(.969-.035*Math.sin(j));
   const A=oct(w,d,.039+(j%3)*.013).map(([u,v],k)=>[u+(rand(k*7+j*3.1+pi)-.5)*.029,v+(rand(k*5.11+j*5+pi*9)-.5)*.021]);
   const x=-.014+.038*q/2.60+.024*(rand(j*8+pi)-.5), Z=.029-.048*q/2.60+.021*(rand(j*4+pi)-.5);
   const h=Y[j+1]-Y[j],m=loft('Irregular dark stone pier course '+j,[[0,lift(A,.980,.965)],[.028,A],[h-.028,lift(A,.973,.980)],[h+.008,lift(A,.948,.945)]],
    j%3===1?['#504E43','#716B5F','#898273','#A49B87']:post,'stone',Pier,j*8.7+pi*17.2);
   m.position.set(x,Y[j],Z);m.rotation.y=(rand(j*8+pi)-.5)*.095;
  }
  if(detail)for(let j=0;j<6;j++){
    if(pi===0&&j%2===1)continue;
    const yy=Y[j+1]-.006,wide=T.MathUtils.lerp(.434,.285,yy/2.60),k=(rand(j*8.2+pi)-.49);
    // Short edge loss picked out only on an existing stone course; no extra fittings.
    const scar=slabXY('Small uneven pale abrasion on visible pier edge',
       [[-.060,0],[-.028,.011],[.020,.009],[.058,.004],[.041,-.007],[-.036,-.009]],.014,
       .036+k*.057,yy,wide*.447,'stone',
       ['#79736C','#8F887C','#9D9384','#B0A28E'],Pier,.004);
    scar.rotation.z=.039*Math.sin(j*3+pi);
  }
  block('Solid charcoal pier core hidden within the courses',.218,2.21,.214,0,.275,.003,'stone',post,.032,Pier);
  const B=group('Gold seat and magenta cap of pier',Pier,.009,0,-.024);
  puck('Cut stone pier top',.171,.135,0,2.456,0,'stone',gray,B,9);
  puck('Warm gold socket collar at crown',.143,.076,0,2.562,0,'gold',gold,B,10);
  ann('Small continuous raised gold socket edge',.129,.089,.041,2.613,'gold',
   ['#856A43','#C3A466','#D7B97A','#E8CE93','#AF8852'],B,10);
  const gem=XZ(.103,9,.16,.955).map(([x,z],j)=>[x*(.91+.16*rand(j*6+pi)),z]);
  loft('Low irregular luminous pink cap',[[2.624,lift(gem,.80,.83)],[2.650,gem],[2.683,lift(gem,.873,.826,.004,-.009)],[2.710,lift(gem,.554,.593,.011,-.011)]],
   ['#AE3F88','#DF65B7','#EB99D6','#FCCAF0'],'eye',B,53+pi*14);
  const fleck=XZ(.046,6,.11,.84);
  loft('Small off-center pale gem gleam',[[2.701,lift(fleck,.89,.85,-.014,.004)],[2.713,lift(fleck,.74,.72,-.018,.002)]],
    ['#F3B4E6','#FFE5FA'],'eye',B,11+pi*6);
  if(detail){
   const mark=group('Subtle pale magenta wear on front of near pillar',Pier,pi?-.035:.016,0,.158);
   if(pi===1)for(let j=0;j<3;j++)block('Short discontinuous mauve stone lip',.056+.032*j,.016,.014,-.033+j*.020,1.304+j*.045,.027,'stone',
      ['#6C5960','#A1858F','#BFA5AF'],.003,mark,0,.05*j,.07);
  }
 }
 for(const [j,y] of [1.053,1.612,2.179].entries()){
  const N=[[poleX-.014,y+.008,-.359,.061,.89],[poleX-.026,y+.009,-.277,.071,.92],[poleX-.046,y-.016,-.027,.067,1.05],[poleX-.058,y-.015,.423,.064,1.02],[poleX-.086,y+.012,.737,.070,.93],[poleX-.094,y+.025,.851,.050,.96]];
  round('Wooden ladder rail '+j+' fastened into both solid piers',N.map(([x,y,z,r,k])=>[x,y,z,r*.872,k]),'wood',['#543E26','#715536','#8D6D43','#A38251'],gate,detail?10:8);
  for(const z of [-.277,.732])puck('Small darker wooden collar where the rail enters stone',.058,.082,poleX-.029,y-.018,z,'wood',cord,gate,9).rotation.x=Math.PI/2;
 }

 const dummy=group('Straw sparring dummy with purple hood and red bullseye',root,-.410,-.046,-.713);
 dummy.rotation.y=-.359;dummy.scale.set(1.08,1.168,1.08);
 const pl=[[-.360,-.467],[.354,-.449],[.467,-.326],[.476,.250],[.346,.438],[-.331,.454],[-.496,.266],[-.477,-.342]];
 loft('Heavy gray cut-stone dummy plinth',[[.272,lift(pl,.944,.964)],[.316,pl],[.410,lift(pl,.977,.951)],[.512,lift(pl,.916,.856,.028,-.010)],[.580,lift(pl,.792,.762,.039,-.020)]],
   ['#47443C','#6B6458','#8D8272','#A39887'],'stone',dummy,57);
 block('Closed ash-colored tapered mounting socket',.500,.169,.497,.006,.527,.016,'stone',gray,.045,dummy,-.005,0,-.067);
 const body=group('Solid layered straw torso and bindings',dummy,-.033,0,.013);
 const W=XZ(.361,detail?14:10,.081,.853).map(([x,z],j)=>[x*(.95+rand(j*7)*.11),z*(.93+.12*rand(j*4))]);
 loft('Solid cylindrical bound straw core',[[.564,lift(W,.729,.756)],[.617,lift(W,1.045,.987)],[.804,lift(W,1.097,1.013)],[1.092,lift(W,1.020,.970)],
   [1.296,lift(W,1.108,1.031)],[1.550,lift(W,1.047,.969)],[1.669,lift(W,.796,.765)]],
   straw,'straw',body,68);
 // The lower skirt is one thick bound straw bundle. Its broken hem shapes
 // the silhouette; the dark seams are between a handful of asymmetric leaves.
 const SR=XZ(.367,detail?22:16,.039,.849).map(([x,z],i)=>{
   const u=.920+.174*rand(i*7.12);return [x*u,z*(.935+.123*rand(i*6.56))];
 });
 const irregular=(f,phase,amp)=>lift(SR,f,f).map(([x,z],j)=>[x,z,amp*(rand(j*5.63+phase)-.51)]);
 loft('Continuous thick lower straw wrapping with fractured hem',[
     [.577,irregular(.796,4.7,.112)],[.662,irregular(1.014,3.8,.145)],
     [.812,irregular(1.037,2.6,.091)],[.934,irregular(.971,5.7,.043)],
     [.997,irregular(.902,5.4,.029)]],
   ['#785E32','#A1874E','#BEA467','#C5AA6D','#CEB579'],'straw',body,70);
 const waistR=XZ(.369,detail?16:11,.092,.886);
 loft('Darker continuous bound straw at the waist',[
   [.928,lift(waistR,.959,.946)],[.969,waistR],[1.088,lift(waistR,.996,.975)],
   [1.183,lift(waistR,1.067,1.016)],[1.217,lift(waistR,.970,.979)]],
   ['#62582F','#807343','#958451','#AB9259','#BEA271'],'straw',body,64);
 for(const [tier,Y,rr,n] of [[0,.602,.318,detail?15:9],[1,.738,.353,detail?9:6],[2,1.242,.351,detail?11:7],[3,1.469,.335,detail?10:6]]){
  for(let j=0;j<n;j++){
   const t=j/n*Math.PI*2+.18*(rand(j*7.1+tier)-.5)+.127*tier,cs=Math.cos(t),sn=Math.sin(t),q=rand(j*3.83+tier*22);
   const W=(tier===1?.101:tier===2?.074:.065)+.037*q;
   const H=(tier===0?.197:tier===1?.228:tier===2?.206:.146)*(.69+.57*q);
   const A=XZ(W*.61,detail?6:5,.27,.62+.13*rand(j*5.5+tier)).map(([x,z],i)=>[x*(.88+.23*rand(j*8.3+i)),z]);
   const p=loft('Discrete uneven straw tuft in layer '+tier,
    [[0,lift(A,.64,.75,-.012,.008)],[H*.55,A],[H,lift(A,.746,.765,.012,-.009)]],
    j%4===0?pale:straw,'straw',body,5+j*6+tier*71);
   p.position.set(rr*cs*(.953+.098*rand(j*4.53+tier)),Y+.094*(rand(j*7.25+tier)-.5),rr*sn*.850);
   p.rotation.set(.239*Math.sin(t),-t+(.197*(q-.5)),.185*cs);
  }
 }
 if(detail)for(let i=0;i<7;i++){
   const t=i*2.3999,cs=Math.cos(t),sn=Math.sin(t),u=rand(i*5.42),side=.348+(i%3)*.002;
   const cordR=XZ(.010+.006*u,5,.31,.684),h=.060+.092*u;
   const sc=loft('A few narrow split straw end-grain ridges',[[0,lift(cordR,.76,.76)],[h*.61,cordR],[h,lift(cordR,.61,.62)]],
      u>.46?straw:pale,'straw',body,i*6.1);
   sc.position.set(side*cs,.755+.193*u,.855*side*sn);sc.rotation.set(.099*sn,-t,.092*cs);
 }
 for(const [j,Y] of [.849,1.058].entries()){
  const TIE=group('Natural rope lashing around waist '+j,body,-.019,Y,.009);TIE.rotation.z=-.039+j*.017;
  const rings=Array.from({length:15},(_,i)=>{const a=i/14*Math.PI*2,dx=Math.cos(a),dz=Math.sin(a);
   return [dx*(.369+.014*rand(i+j*5)),.015*Math.sin(a*2+j)+.012*Math.cos(a+j),dz*(.313+.013*rand(i*8+j)),.018+(j===0?.004:.009),.97];});
  // Loop solid, ends are concealed in the knot on the back.
  rings.pop();rings.push([.350,-.013,-.114,.016,1]);
  round('Lashing turns almost one circuit and meets a knot',rings,'wood',cord,TIE,detail?7:6);
 }
 block('Paired small rope knot ends at back',.143,.104,.097,-.039,1.083,-.260,'wood',cord,.023,body,0,0,.39);
 const head=group('Straw head inside the purple hood',dummy,-.032,1.605,.026);
 const HA=XZ(.272,detail?14:10,.06,.894);
 loft('Solid compressed straw head with warm face',[[0,lift(HA,.82,.88)],[.127,HA],[.327,lift(HA,1.0,.97)],[.468,lift(HA,.85,.82)]],['#867446','#AC955F','#B1975F','#847045'],'straw',head,74);
 for(let i=0;i<(detail?12:9);i++){
  const x=-.222+i*(detail?.039:.052),z=.206+.023*Math.cos(x*8.9);
  block('Broken vertical reed at chin',.046+.011*rand(i),.129+.082*rand(i*3),.053,x,-.041+.026*rand(i*16),z,
    'straw',i%3===0?straw:pale,.012,head,.163*(rand(i+2)-.5),.06*(i%3-1),-.071*x);
 }
 for(const x of [-.109,.112]){
  block('Dark recessed eye opening in straw face',.112,.077,.035,x,.218,.244,'wood',dark,.017,head,0,-.06,x*.89);
  block('Tucked blond reed under eye',.074,.046,.035,x-.011,.198,.270,'straw',straw,.009,head,0,0,-.27*x);
 }
 block('Short bundled head centre ridge',.078,.131,.058,.005,.133,.257,'straw',pale,.017,head,0,-.14,0);
 // The covered straw cap packing is inferred. It keeps the carved hood
 // physically seated without inventing any visible extra silhouette.
 puck('Concealed straw packing joins the head into the crown',.175,.485,.003,.436,-.071,
  'straw',['#6C5B38','#8B7447','#A58953','#B29A63'],head,detail?12:8);
 const hood=group('One continuous sculpted purple hood with open face and rounded peak',dummy,-.037,0,.007);
 const padding=XZ(.354,detail?12:8,.092,.904);
 loft('Concealed fitted crown liner seats the straw packing',[
  [2.354,lift(padding,.933,.921,0,-.017)],[2.379,lift(padding,1,1,0,-.020)],[2.428,lift(padding,.967,.983,0,-.022)]],
  ['#34284A','#48365E','#574472'],'violet',hood,22);

 {
  const n=detail?32:24,ra=[],ca=['#48346D','#543D81','#5D458D','#6B519C','#70549E','#7458A2'].map(C),inside=C('#302144'),p=[],colors=[];
  for(let i=0;i<n;i++){
   const a=(i/n)*Math.PI*2,x=Math.sign(Math.cos(a))*Math.abs(Math.cos(a))**.76,z=Math.sign(Math.sin(a))*Math.abs(Math.sin(a))**.79,u=Math.abs(Math.atan2(x,z));
   const hem=u<.623?2.054+.107*(u/.623):u<.915?T.MathUtils.lerp(2.161,1.726,(u-.623)/.292):1.747+.057*(1-z)*.5+.035*Math.cos(a+a);
   const bend=u<.885?1:.5;
   ra.push([
    [x*(.333-.031*bend),hem,z*(.303+.032*bend)+.003],
    [x*(.375-.021*bend),(hem+2.345)*.52,z*.366-.010],
    [x*.418,2.359+.012*Math.cos(a+.8),z*.378-.018],
    [x*.391,2.458+.013*Math.cos(a+.7),z*.356-.031],
    [x*.337,2.511+.008*Math.cos(a+.4),z*.296-.039],
    [x*.229-.014,2.533+.006*Math.cos(a+.4),z*.207-.043],
   ]);
  }
  function color(q,j,i,under=false){
   p.push(...q);
   let A=under?inside:ca[Math.min(ca.length-1,Math.max(0,j-0))];
   const th=i/n*Math.PI*2,m=.900+.098*rand(i*.485+j*.34)+.061*Math.max(0,Math.sin(th));
   colors.push(A.r*m,A.g*m,A.b*m);
  }
  const split=(a,b,c,d,i,j,inside)=>{
   color(a,j,i,inside);color(b,j+1,i,inside);color(c,j+1,i+1,inside);
   color(a,j,i,inside);color(c,j+1,i+1,inside);color(d,j,i+1,inside);
  };
  const inner=ra.map(r=>r.map(([x,y,z],j)=>[x*.825,y+(j?.041:0)*(j<5?-1:0),z*.811-.009]));
  for(let i=0;i<n;i++){
   const I=(i+1)%n,A=ra[i],B=ra[I],D=inner[i],E=inner[I];
   for(let j=0;j<5;j++){split(A[j],A[j+1],B[j+1],B[j],i,j,false);split(E[j],E[j+1],D[j+1],D[j],i,j,true);}
   split(D[0],A[0],B[0],E[0],i,0,false);
   color([-.024,2.538,-.049],5,i);color(B[5],5,I);color(A[5],5,i);
   color([-.024,2.494,-.051],5,i,true);color(D[5],5,i,true);color(E[5],5,I,true);
  }
  make('Closed continuous sculpted violet hood with fully modeled inside',p,colors,'violet',hood);  if(detail){
   const ia=Math.round(n*.69),ib=Math.round(n*.22);
   const seamPoint=(i,j,r)=>{const [x,y,z]=ra[i][j];return [x*1.006,y+(j>=3?.004:.001),z*1.006,r*.84,1.01];};
   round('Fine dark longitudinal fold crossing the curved hood peak',[
    seamPoint(ia,4,.008),seamPoint(ia,5,.009),[-.031,2.539,-.041,.007,1.02],seamPoint(ib,5,.011),
    seamPoint(ib,4,.010),seamPoint(ib,3,.009),seamPoint(ib,2,.008)],
    'violet',['#392958','#432F65','#4A346E','#513A79','#543D7E','#573F81','#60488A'],hood,6);
  }

 }
 for(const sign of [-1,1]){
  const G=group('Folded long purple cheek guard '+sign,hood,sign<0?-.249:.229,sign<0?1.880:1.844,.222);
  G.rotation.set(.078,sign*.173,sign*-.121);
  const L=[[-.082,.337],[-.022,.357],[.056,.333],[.080,.207],[.057,.016],[.063,-.200],
     [.087,-.278],[.043,-.335],[-.036,-.332],[-.092,-.272],[-.073,-.092],[-.090,.172]];
  const t=slabXY('Elongated folded purple flap with soft chipped tip',L.map(([x,y],j)=>[x*(sign<0?1.13:1.035),y*(sign>0&&j>4?1.12:1)]),.112,0,0,.073,'violet',
    sign<0?['#382557','#4C347F','#63459A','#7855AA']:['#432E63','#553C88','#704EA2','#7954AB'],G,.023);
  if(detail)beam('Dark soft crease at cheek flap root',[-.056,.222,.115],[-.039,-.184,.124],.012,.015,
   'violet',['#382753','#4B3472','#654590'],G);
 }
 
 const left=group('Visible left straw hand and blunt training prop',dummy,-.337,1.541,.001);
 beam('Wooden arm dowel fitted through tied straw',[-.015,.116,-.014],[-.289,.040,.071],.117,.141,'wood',timber,left);
 const grip=group('Bound straw grip around practice prop',left,-.272,.013,.045);grip.rotation.set(.16,-.017,-.214);
 const hand=XZ(.150,detail?10:8,.22,.844);
 loft('Solid straw left fist with coarse broken contour',[[-.144,lift(hand,.87,.88)],[.018,hand],[.124,lift(hand,.95,.923)],[.167,lift(hand,.84,.921)]],
  straw,'straw',grip,61);
 for(let i=0;i<(detail?8:5);i++) {
  const A=i/8*Math.PI*2;
  block('Bent straw ends around left grip',.065,.195-.045*rand(i),.067,.115*Math.cos(A),-.105,.096*Math.sin(A),
   'straw',i%3===0?cord:pale,.014,grip,0,.17*Math.sin(A),A);
 }
 const prop=group('Blunt worn gray training blade-shaped prop',left,-.327,.076,-.045);
 prop.rotation.set(-.074,-.252,-.147);prop.scale.set(1.15,2.19,1.07);
 beam('Closed dull handle through the straw grip',[0,-.121,0],[0,.063,0],.073,.086,'wood',timber,prop);
 block('Round-edged brown prop shoulder stop',.230,.083,.126,0,.017,0,'wood',cord,.022,prop,0,0,.08);
 slabXY('Gray chipped blunt oval above grip',[[-.079,.055],[-.108,.155],[-.114,.240],[-.090,.303],[-.035,.333],[.037,.323],[.087,.295],[.105,.222],[.094,.137],[.059,.070]],
  .083,0,0,0,'stone',['#6C6455','#87806D','#A19A8B','#AEA596'],prop,.022);

 const right=group('Opposite shoulder, stacked straw binding',dummy,.436,1.744,-.024);
 right.rotation.set(.065,.123,-.415);
 beam('Opposite side support peg',[-.243,-.154,0],[.241,.028,.013],.114,.126,'wood',timber,right);
 const RH=XZ(.207,10,0,.858);
 loft('Flattened end of the broad tied straw shoulder',[[-.157,lift(RH,.81,.84)],[-.092,RH],[.063,lift(RH,1.0,.94)],[.146,lift(RH,.87,.81)],[.172,lift(RH,.71,.68)]],
   pale,'straw',right,63);
 if(detail)for(let i=0;i<10;i++){
  const a=i/10*2*Math.PI,q=rand(i*3.38);
  block('Uneven folded straw ends on shoulder',.072,.144+.108*q,.047,.161*Math.cos(a),-.125+.082*q,.131*Math.sin(a),
   'straw',i%3===1?straw:pale,.014,right,.12*Math.sin(a),a,.16*Math.cos(a));
 }

 const target=group('Solid red and cream round target strapped to torso',dummy,.066,1.560,.351);
 target.rotation.set(Math.PI*.5+.128,.066,-.099,'YXZ');target.scale.set(1.13,1.10,1.13);
 const tg=XZ(.262,detail?22:14,.142,.964).map(([x,z],i)=>[x*(.96+rand(i*3)*.09),z*(.98+rand(i*5)*.05)]);
 loft('Weathered round practice target board',[[0,lift(tg,.92,.94)],[.035,tg],[.070,lift(tg,.97,.97)],[.091,lift(tg,.913,.911)]],red,'red',target,75);
 ann('Outer chalk ring on target',.218,.171,.014,.087,'sand',
  ['#D2AF7A','#E0C28B','#E9CD9E','#E8CEA0','#CDAA76'],target,detail?22:14);
 ann('Inside ochre circle on red target',.109,.077,.012,.091,'sand',
  ['#D1AC79','#E3C38E','#E9CF9D','#EAD0A2','#D1AC7A'],target,detail?20:12);
 puck('Solid cream bullseye button',.039,.013,0,.093,0,'sand',['#C09868','#E4C28F','#EED3A3'],target,10);
 for(const [j,p] of [[0,[-.149,-.111]],[1,[.155,.074]],[2,[-.034,.207]]]){
  if(detail)puck('Worn dark wooden target tack',.015,.015,p[0],.090,p[1],'wood',timber,target,7);
 }

 if(detail)for(const [j,x,z] of [[0,-.542,.948],[1,-.484,.965],[2,.673,-1.032]]){
  const O=group('Small pale chipped fleck in training yard',yard,x,0,z);O.rotation.y=.47*j;
  puck('Paving crumb seated in sand',.017+.008*rand(j),.011,0,.287,0,'sand',['#85734E','#A99164','#C5A777'],O,7);
 }
 const assembly=new T.Group();assembly.name='Ground centered tile-fit geometry';
 for(const o of [...root.children])assembly.add(o);
 root.add(assembly);assembly.scale.set(.988,1,.969);assembly.position.set(0,0,-.028);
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
  for(const [key,d] of store)make(key+' · Squad Barracks 6 material batch',d.p,d.c,key,root,d.n,d.f).userData.partNames=d.parts;
  templates.set(detail,root);
 }
 return batch?root.clone():root;
}
export function instanceSquadBarracks6(T,placements,{detail=true}={}){
 if(!Array.isArray(placements)||placements.some(x=>!x?.isMatrix4))throw new TypeError('Expected THREE.Matrix4 tile placements');
 const g=new T.Group();g.name='Squad Barracks 6 · instanced tile placements';if(!placements.length)return g;
 const template=createSquadBarracks6(T,{detail}),M=new T.Matrix4();template.updateMatrixWorld(true);
 for(const src of template.children){
  const o=new T.InstancedMesh(src.geometry,src.material,placements.length);o.name=src.name;o.castShadow=src.castShadow;o.receiveShadow=src.receiveShadow;
  placements.forEach((m,i)=>o.setMatrixAt(i,M.multiplyMatrices(m,src.matrixWorld)));o.instanceMatrix.needsUpdate=true;
  o.computeBoundingSphere();o.computeBoundingBox();g.add(o);
 }
 return g;
}
