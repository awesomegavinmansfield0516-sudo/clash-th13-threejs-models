// Original, reference-observed procedural Laboratory 11 model. No game assets.
export const laboratory11Spec=Object.freeze({id:'laboratory-11',level:11,townHall:13,footprint:Object.freeze([3,3]),origin:Object.freeze([0,0,0]),front:'+Z',unitsPerTile:1,approximateDisplayHeight:2.11,state:'idle'});
const shared=new WeakMap();
function getCache(T){
 if(shared.has(T))return shared.get(T);
 const mat=(roughness,metalness=0)=>new T.MeshStandardMaterial({vertexColors:true,roughness,metalness});
 const m={stone:mat(.91),metal:mat(.76,.11),teal:mat(.82,.07),ice:mat(.53,.04),
  gold:mat(.582,.257),plum:mat(.87,.04),brick:mat(.96),display:new T.MeshBasicMaterial({vertexColors:true,toneMapped:false})};
 for(const [key,v] of Object.entries(m)){
  if(!v.isMeshStandardMaterial)continue;
  v.customProgramCacheKey=()=>`laboratory11-wear-${key}`;
  v.onBeforeCompile=p=>{
   p.vertexShader=p.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 finishPoint; varying vec3 finishV;').replace('#include <begin_vertex>','#include <begin_vertex>\nfinishV=finishPoint;');
   p.fragmentShader=p.fragmentShader.replace('#include <common>',`#include <common>
    varying vec3 finishV;
    float lh(vec3 p){return fract(sin(dot(p,vec3(45.21,97.12,51.51)))*41275.631);}
    float ln(vec3 a){vec3 i=floor(a), f=fract(a);f=f*f*(3.0-2.0*f);
     return mix(mix(mix(lh(i),lh(i+vec3(1,0,0)),f.x),mix(lh(i+vec3(0,1,0)),lh(i+vec3(1,1,0)),f.x),f.y),
       mix(mix(lh(i+vec3(0,0,1)),lh(i+vec3(1,0,1)),f.x),mix(lh(i+vec3(0,1,1)),lh(i+vec3(1,1,1)),f.x),f.y),f.z);}`)
    .replace('#include <color_fragment>',`#include <color_fragment>
      vec3 ft=finishV*${key==='brick'?'vec3(31.0,49.0,32.0)':key==='ice'?'vec3(33.0,7.0,61.0)':key==='teal'?'vec3(18.0,9.0,27.0)':'vec3(42.0,36.0,46.0)'};
      float aa=1.0-clamp(length(fwidth(ft))*.48,0.0,.92);
      float pat=ln(finishV*vec3(7.0,5.0,8.0))-.5;
      float micro=(ln(ft)-.5)*aa;
      float grains=ln(finishV*vec3(56.,11.,29.))-.5;
      diffuseColor.rgb*=1.0+pat*${key==='brick'?'.40':key==='stone'?'.39':key==='ice'?'.19':'.25'}+micro*${key==='brick'?'.32':key==='ice'?'.25':'.21'}+
        aa*grains*${key==='stone'?'.15':key==='teal'?'.12':key==='gold'?'.105':'.055'};`)
    .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
      roughnessFactor=clamp(roughnessFactor+pat*${key==='ice'?'.19':'.22'},.29,.99);`);
    if(key==='ice')p.fragmentShader=p.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
      float interiorGlow=smoothstep(1.558,1.706,finishV.y);
      float frozenStreak=ln(finishV*vec3(36.0,5.8,37.0));
      float frost=ln(finishV*vec3(18.0,29.0,21.0));
      float h=.675*finishV.y-.555*finishV.z;
      float nearFace=smoothstep(.07,.305,finishV.z)*interiorGlow;
      float broadLight=smoothstep(1.26,1.304,h)*(1.0-smoothstep(1.362,1.387,h));
      float softLine=smoothstep(1.173,1.181,h)*(1.0-smoothstep(1.207,1.226,h));
      totalEmissiveRadiance+=interiorGlow*(vec3(.001,.027,.108)+diffuseColor.rgb*vec3(.014,.158,.37)
        +vec3(.004,.015,.027)*(frozenStreak-.42)+vec3(.001,.006,.015)*(frost-.41))
        +nearFace*(broadLight*vec3(.008,.048,.078)+softLine*vec3(.001,.020,.036));`);

  };
 }
 const cache={m,templates:new Map()};shared.set(T,cache);return cache;
}
export function createLaboratory11(T,{detail=true,batch=true}={}){
 const {m,templates}=getCache(T);if(batch&&templates.has(detail))return templates.get(detail).clone();
 const root=new T.Group();root.name='Laboratory · Level 11';root.userData={...laboratory11Spec};
 const parts=[],C=h=>new T.Color(h),V=(...x)=>new T.Vector3(...x);
 const rand=x=>{const f=Math.sin(5.17+57.293*x)*45531.98;return f-Math.floor(f);};
 const group=(name,parent=root,x=0,y=0,z=0)=>{const n=new T.Group();n.name=name;n.position.set(x,y,z);parent.add(n);return n;};
 const oct=(w,d,q=Math.min(w,d)*.12)=>[[-w/2+q,-d/2],[w/2-q,-d/2],[w/2,-d/2+q],[w/2,d/2-q],[w/2-q,d/2],[-w/2+q,d/2],[-w/2,d/2-q],[-w/2,-d/2+q]];
 const lift=(shape,mx,mz,dx=0,dz=0)=>shape.map(([x,z,dy])=>dy===undefined?[x*mx+dx,z*mz+dz]:[x*mx+dx,z*mz+dz,dy]);
 function make(name,p,c,key,parent=root,n=null,finish=p){
  const g=new T.BufferGeometry(),a=(k,v)=>g.setAttribute(k,new T.Float32BufferAttribute(v,3));a('position',p);a('color',c);
  if(finish===p&&key==='brick'&&/copper tile/.test(name)){
   finish=[];const lengthwise=0;
   for(let i=0;i<p.length;i+=3)finish.push(p[i+(lengthwise===0?2:0)],p[i+lengthwise],p[i+1]);
  }
  a('finishPoint',finish);
  if(n)a('normal',n);else{
   g.computeVertexNormals();
   // Use crease-aware corner normals on cast gold, stone and rounded fittings.
   // Interior planes and sharp cut corners stay angular.
   if(key==='gold'||/Black curled hose|large tank|pressure tank/i.test(name)){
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
  }const o=new T.Mesh(g,m[key]);o.name=name;o.castShadow=key!=='display';o.receiveShadow=key!=='display';parent.add(o);parts.push([o,key]);return o;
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

 const slate=['#171F2B','#303448','#494A60','#655F77'];
 const iron=['#141920','#242F37','#34414A','#4B535B'];
 const darkteal=['#09202A','#123C49','#225865','#397382'];
 const mold=['#101C23','#24363B','#354C51','#455C61'];
 const plum=['#392845','#50435E','#66556E','#867289'];
 const gold=['#896223','#C28B26','#F2BE37','#FFE168'];
 const silver=['#46535B','#647681','#8A9CA8','#B2BEC9'];
 const cold=['#3D719F','#688CB7','#93B9DE','#B8D3ED'];
 const copper=['#57392E','#875747','#A87157','#BF8A6D'];
 const stone=['#303236','#4A4A48','#63645F','#83807A'];
 const ink=['#17212A','#25313C','#35424E','#546474'];
 const octo=[[-.932,-.36],[-.493,-.795],[.485,-.795],[.930,-.384],[.981,.289],[.506,.765],[-.502,.765],[-.991,.294]];
 const base=group('Closed octagonal laboratory foundation and turquoise chamber');
 const low=lift(octo,.965,1.03,0,.019);
 loft('Solid ash-stone bottom platform',[[.007,lift(low,.925,.925)],[.055,low],[.168,lift(low,1.0,1.022)],[.245,lift(low,.932,1.0)]],stone,'stone',base,17);
 loft('Turquoise central laboratory wall mass',[
  [.153,lift(octo,.91,.951)],[.218,lift(octo,.955,1.025)],[.580,lift(octo,.936,1.007)],[.768,lift(octo,.909,.849,.015,-.051)],[.932,lift(octo,.920,.835,.014,-.056)]],darkteal,'teal',base,15);
 for(const [j,Y] of [.232,.722,.790].entries())loft('Narrow purple gasket seams around octagonal wall '+j,[[Y,lift(octo,.924,j?.842:1.001,0,j?-.043:0)],[Y+.019,lift(octo,.956,j?.852:1.030,0,j?-.052:0)],[Y+.037,lift(octo,.957,j?.852:1.030,0,j?-.052:0)],[Y+.049,lift(octo,.927,j?.841:1.000,0,j?-.050:0)]],j===2?['#302035','#4E3156','#6D4A73','#70547E']:plum,'plum',base,j*9+85);
 const facade=group('Ash-faced lower front chevron and turquoise panel',base,0,0,.798);
 slabXY('Broad turquoise cover below the front fascia',[
  [-.460,.439],[-.469,.778],[-.229,.813],[.220,.811],[.465,.782],[.462,.439],[.000,.566]],
  .136,0,0,-.058,'teal',['#133641','#174958','#235B69','#2E6672'],facade,.027);
 const stoneChevron=[[-.498,.076],[-.486,.424],[-.300,.541],[.012,.658],[.263,.551],[.492,.415],[.494,.071]];
 slabXY('Closed dark teal lintel-shaped chevron across front',stoneChevron,.079,0,0,0,'metal',mold,facade,.016);
 for(const [j,P,Y] of [[0,[[-.493,.333],[.001,.534],[.496,.335],[.490,.269],[.002,.457],[-.491,.266]],.034],
                         [1,[[-.494,.280],[.002,.467],[.492,.270],[.488,.244],[.000,.434],[-.490,.249]],.049],
                         [2,[[-.488,.204],[.002,.402],[.491,.211],[.483,.166],[.002,.360],[-.481,.169]],.042]]){
  slabXY('Front chevron recessed trim course '+j,P,.044,0,0,Y,j===1?'plum':j===2?'stone':'metal',j===1?plum:j===2?stone:iron,facade,.010);
 }
 const F=[[-.441,.010],[-.441,.189],[.000,.389],[.441,.203],[.441,.011]];
 slabXY('Worn ash masonry inset under front chevron',F,.060,0,0,.041,'stone',['#363638','#484746','#5A554F','#6B665C'],facade,.014);
 for(const x of [-.694,.696]){
  const a=group('Visible baked copper flooring near ice brace',base,x,.006,.523);
  a.rotation.y=x<0?-.240:.238;
  for(let j=0;j<3;j++){
   block('Individual ruddy copper tile',.212,.037,.369,(j-1)*.213,.006,.001,'brick',j===1?['#744E3D','#A1735C','#BC8B71','#CD9B81']:copper,.022,a,0,0,.014*(j-1));
   if(detail&&j<2)block('Fine dark seam scored into a copper tile',.017,.007,.224,(j-1)*.213+.037,.039,-.031,'brick',['#6F4E43','#8C6050','#A2745E'],.004,a,0,0,.072*(j+1));
  }
  const R=group('Sloping copper bay wall under the roof',base,x,.27,.512);
  R.rotation.y=x<0?-.355:.355;
  block('Warm wall recessed behind icy mounting straps',.343,.414,.184,0,-.151,-.033,'brick',copper,.053,R);
 }
 // Six tapered braces are solid bent wedges. The four front-visible faces have
 // different ice shades and real bevels; hidden rear mounting points are inferred.
 // Reverse is not visible in either reference. Continue the same stone-foot,
 // teal-bay and purplish gasket construction without adding unseen props.
 const back=group('Inferred fully modeled rear casing and lower service band',base,0,0,-.719);
 back.rotation.y=Math.PI;
 const RPlate=[[-.428,.162],[-.447,.304],[-.390,.632],[-.236,.751],
  [.247,.748],[.393,.632],[.448,.296],[.423,.162]];
 slabXY('Recessed solid service panel continuous with the rear teal casing',RPlate,.157,0,0,.001,'teal',
   ['#112936','#1D4149','#28545B','#38646B'],back,.029);
 for(let k=0;k<3;k++){
   block('Rear service panel horizontal charcoal seam',.666+k*.034,.034,.033,0,.278+k*.141,.077,
    'metal',['#1A292D','#2A3C40','#405055'],.008,back,.017*(k-1),0,.015*(k-1));
 }
 for(const side of [-1,1]){
   const W=group('Rear copper footing below matching cold-blue brace',base,side*.625,.005,-.487);
   W.rotation.y=side*.278;
   block('Dull ruddy bay footing continuous with rear plate',.345,.043,.281,0,0,0,'brick',copper,.016,W);
 }
 const strapData=[
  [-.374,.772,-.103,.132,.227],[.463,.775,.113,.132,.225],
  [-.761,.289,-.139,.093,.235],[.865,.300,.137,.080,.227],
  [-.556,-.537,-.115,-.115,.205],[.556,-.537,.115,-.115,.205]];
 for(const [i,[x,z,sx,sz,w]] of strapData.entries()){
  const a=group('Closed pale-blue load-bearing perimeter strap '+i,base,x,0,z);
  a.rotation.y=i<2?(i===0?-.14:.145):i<4?(i===2?-.325:.315):(i===4?-.235:.21);
  const P=oct(w,.196,.036).map(([x,z],j)=>[x+(rand(i*10.1+j*3)-.52)*.016,z+(rand(i*9+j)-.5)*.018]);
  loft('Bent icy brace with tapered head and broad splayed footing',[
   [.006,lift(P,.994,1.184,sx,sz).map(([x,z],j)=>[x,z,.021*rand(i*4.1+j*7)])],
   [.057,lift(P,1.03,1.152,sx*.94,sz*.88)],
   [.244,lift(P,.904,1.012,sx*.73,sz*.65)],
   [.318,lift(P,.862,.954,sx*.53,sz*.40)],
   [.503,lift(P,.797,.823,sx*.28,sz*.22)],
   [.664,lift(P,.716,.745,-.011*Math.sign(sx),-.020)],
   [.758,lift(P,.613,.683,-.031*Math.sign(sx),-.040)]],
    i===0||i===3?['#5B92C1','#7CAEDA','#9BCAEE','#B1D5F4','#76A9D3','#ACD2ED','#C1D9EB']:
                ['#5B87AF','#78A6CB','#9AC1E3','#A8CCEF','#93B7D9','#ACCBE6','#C5D7E9'],'ice',a,i*15+32);
  // Dark blue-green coupler is visibly larger than the strap itself.
  const M=oct(.228,.204,.050),sgn=Math.sign(sx);
  loft('Dark swept end of the icy brace coupler',[
    [.648,lift(M,.824,.834,-.020*sgn,-.029)],
    [.731,lift(M,.991,1.00,-.073*sgn,-.059)],
    [.839,lift(M,.945,.932,-.141*sgn,-.117)],
    [.921,lift(M,.852,.881,-.173*sgn,-.144)]],mold,'metal',a,71+i*3);

  if(i<4)beam('Inset cyan wear along the actual face of the sloped mounting coupler',
    [-.044*sgn,.713,.049],[-.143*sgn,.865,-.027],
    .039,.039,'teal',['#355F65','#4D767C','#678E94'],a);
 }
 const roof=group('Seamed blue-purple roof deck and heavy octagonal fascia',root,.067,.041,-.036);roof.scale.set(.853,1,.979);
 loft('Rounded black-teal lower roof fascia',[[.790,lift(octo,1.011,1.052)],[.828,lift(octo,1.040,1.083)],
  [.928,lift(octo,1.059,1.089)],[1.000,lift(octo,1.045,1.068)],[1.062,lift(octo,.984,1.010)]],mold,'metal',roof,31);
 loft('Continuous silver-plum roof wear surface',[[.966,lift(octo,1.036,1.064)],[1.034,lift(octo,1.054,1.070)],
  [1.091,lift(octo,.985,1.006).map(([x,z])=>[x,z,-.048*Math.max(0,z)])],[1.113,lift(octo,.900,.923).map(([x,z])=>[x,z,-.047*Math.max(0,z)])]],['#3D3B51','#50506A','#615D78','#716F85'],'plum',roof,61);
 // Individual trapezoidal deck panels rest on the common deck, not open seams.
 const inner=lift(octo,.59,.65,0,.014);
 for(let i=0;i<8;i++){
  const j=(i+1)%8,sh=[octo[i],octo[j],inner[j],inner[i]],m=sh.reduce((a,[x,z])=>[a[0]+x/4,a[1]+z/4],[0,0]);
  const S=sh.map(([x,z])=>[x*.974+m[0]*.026,z*.972+m[1]*.028]);
  const q=loft('Individual slate-purple roof deck segment '+i,[
   [1.076,lift(S,.999,.998).map(([x,z])=>[x,z,-.044*Math.max(0,z)])],[1.114,lift(S,.997,.997).map(([x,z])=>[x,z,-.046*Math.max(0,z)])],[1.125,lift(S,.987,.986).map(([x,z])=>[x,z,-.045*Math.max(0,z)])]],
   i%3===0?['#48465E','#56536F','#69657C']:['#45445A','#545269','#646079'],'plum',roof,95+i*9);
 }
 for(const [j,x,z,angle] of [[0,.013,.702,0],[1,-.756,.164,-.19],[2,.749,.16,.26],[3,.005,-.675,0]]){
  block('Square inset fastener boss on roof, one at each exposed gap',.110,.059,.114,x,1.106-.046*Math.max(0,z),z,'metal',
    ['#1D2831','#263740','#3B4A53','#4B5962'],.015,roof,0,0,angle);
  if(detail)block('Dark slit inside roof bolt',.039,.012,.057,x-.008,1.153-.046*Math.max(0,z),z+.004,'metal',iron,.004,roof,0,0,angle-.18);
 }

 const assemblyBlue=group('Central frozen elixir vessel and illuminated mounting cradle',root,.048,-.027,-.096);
 puck('Dark layer below the standing vessel',.603,.100,0,1.091,0,'metal',mold,assemblyBlue,10);
 const BP=XZ(.549,10,.11,1.035);
 loft('Foot of central ice-blue assembly',[[1.143,lift(BP,.992,.998,0,.078)],[1.207,lift(BP,1.004,1.023,0,.085)],[1.319,lift(BP,.950,.967,0,.066)],
  [1.356,lift(BP,.861,.866,0,.052)],[1.389,lift(BP,.790,.793,0,.035)]],
  ['#5984BE','#699BD4','#82AFE7','#A3C8F1','#81B1DD'],'ice',assemblyBlue,77);
 const cradle=group('Dark clamp foot and four shaped tank braces',assemblyBlue,0,0,0);
 ann('Open dark angular retaining collar around the cyan neck',.467,.288,.108,1.347,'metal',
  ['#15272B','#23373D','#33484B','#3B4F50','#25373A'],cradle,10);
 for(const [j,x,z] of [[0,-.316,.295],[1,.320,.291],[2,-.324,-.302],[3,.322,-.300]]){
  const o=group('Reinforcing jaw around the upright vessel '+j,cradle,x,0,z);
  o.rotation.y=Math.atan2(x,z);
  const S=oct(.189,.218,.038);
  loft('Thick swept charcoal cradle jaw',[
   [1.157,lift(S,1.05,.925,0,.121)],[1.224,lift(S,1.02,1.024,0,.126)],
   [1.351,lift(S,.963,.981,0,.085)],[1.493,lift(S,1.01,1.04,0,-.002)],
   [1.571,lift(S,1.025,1.048,0,-.103)],[1.613,lift(S,.802,.805,0,-.138)]],
   ['#19272A','#23373E','#30474C','#344B52','#445A61','#506069'],'metal',o,13+j*7.6);
 }
 const VES=group('Faceted ice-blue vial with visible blue fill and cap folds',assemblyBlue,0,.023,0);VES.scale.y=.872;VES.scale.x=.942;VES.scale.z=.951;
 const ring=XZ(.392,detail?12:10,.092,.956);
 loft('Luminous cyan neck visible between dark retaining jaws',[[1.506,lift(ring,.756,.742,0,.070)],[1.598,lift(ring,.836,.846,0,.102)],[1.682,lift(ring,.938,.944,0,.064)],
   [1.716,lift(ring,.963,.955,0,.031)]],['#65A8CF','#73D2ED','#8DEBFC','#A1EDF7'],'display',VES,78);
 const tongue=[
  [-.185,1.446],[-.187,1.588],[-.135,1.644],[.131,1.650],[.177,1.612],[.173,1.450],
 ];
 slabXY('Flat luminous cyan forward sight in lower elixir neck',tongue,.075,0,0,.441,'display',
  ['#5CC9E1','#72E2F1','#86EDFC','#A1F6FC'],VES,.016);
 const fac=(s,y,ox=0,oz=0)=>lift(ring,s,s,ox,oz).map(([x,z],j)=>[x,z,y*((rand(j*.79)-.44)*.44-z*.67/.38)]);
 const glassRings=[
   [1.533,fac(.847,.011)],[1.627,fac(.967,.009)],[1.796,fac(1.007,.010)],
   [1.979,fac(1.017,.033)],[2.143,fac(1.002,.104)],[2.238,fac(.983,.151,-.012,-.012)],
   [2.273,fac(.942,.164,-.012,-.026)],[2.294,fac(.885,.182,-.023,-.043)]];
 const glass=loft('Continuous modeled blue vessel with angular shoulder and flat facet cap',glassRings,
  ['#418AD2','#559DE5','#60A6E9','#66A9ED','#62ADEE','#6DBAF8','#75C4FF','#79CBFF'],'ice',VES,52);
 {
  // Orthographic-ray placement onto the modeled hull. These are original
  // solid frost highlight patches following the actual curved surface.
  const fPos=glass.geometry.attributes.position, norm=V(0,.635,.772).normalize();
  const one=V(),two=V(),three=V(),hit=V(),tmp=new T.Ray();
  function onHull(x,q,delta){
   const O=V(x,q*.675/(.675**2+.555**2),-q*.555/(.675**2+.555**2));
   tmp.set(O.clone().addScaledVector(norm,4.2),norm.clone().negate());
   let best=null,dis=Infinity;
   for(let i=0;i<fPos.count;i+=3){
    one.fromBufferAttribute(fPos,i);two.fromBufferAttribute(fPos,i+1);three.fromBufferAttribute(fPos,i+2);
    const r=tmp.intersectTriangle(one,two,three,false,hit);
    if(r){const d=r.distanceToSquared(tmp.origin);if(d<dis){best=r.clone();dis=d;}}
   }
   if(!best)best=O.clone().addScaledVector(norm,1.10);
   return best.addScaledVector(norm,delta);
  }
  const shapes=[
   {p:[[-.241,1.322],[-.205,1.297],[-.111,1.294],[-.052,1.314],[-.062,1.369],[-.132,1.390],[-.236,1.369]],
    colors:['#82D0FA','#B2EBFC','#BAF1FF','#9CDEFA']},
   {p:[[-.027,1.315],[.036,1.299],[.132,1.303],[.209,1.342],[.192,1.383],[.105,1.386],[.010,1.359]],
    colors:['#87D4FB','#A9E9FD','#C3F5FE','#95DFF8']},
   {p:[[-.246,1.196],[-.196,1.17],[-.079,1.176],[.045,1.183],[.145,1.188],[.215,1.214],[.227,1.229],[.156,1.204],[.031,1.199],[-.079,1.191],[-.198,1.191]],
    colors:['#6FB8ED','#9AD9F9','#ABE6FB','#81C7F2']}
  ];
  for(const [k,set] of shapes.entries()){
   if(!detail&&k===2)continue;
   const pp=set.p.flatMap(([x,y],i)=>{
     const [X,Y]=set.p[(i+1)%set.p.length];
     return [[x,y],[(x+X)*.5,(y+Y)*.5]];
   });
   const shape=pp,map0=shape.map(([x,q])=>onHull(x,q,.0055)),map1=map0.map(p=>p.clone().addScaledVector(norm,-.0035));
   const tri=T.ShapeUtils.triangulateShape(shape.map(([a,b])=>new T.Vector2(a,b)),[]);
   const P=[],cc=[],pal=set.colors.map(C);
   function put(Vs,i,j){Vs[i].toArray(P,P.length);const v=pal[(Math.floor(i/2)+j)%pal.length];cc.push(v.r,v.g,v.b);}
   for(const z of tri){
    const [a,b,c]=z,[A,B,C0]=z.map(j=>shape[j]);
    const area=(B[0]-A[0])*(C0[1]-A[1])-(B[1]-A[1])*(C0[0]-A[0]);
    const f=area>0?[a,b,c]:[a,c,b];
    for(const i of f)put(map0,i,0);for(const i of f.slice().reverse())put(map1,i,1);
   }
   let area=0;for(let i=0;i<shape.length;i++){const [x,y]=shape[i],[u,v]=shape[(i+1)%shape.length];area+=x*v-y*u;}
   for(let i=0;i<shape.length;i++){
    const j=(i+(area>0?1:shape.length-1))%shape.length;
    put(map0,j,0);put(map0,i,0);put(map1,i,1);put(map0,j,0);put(map1,i,1);put(map1,j,1);
   }
   make('Closed thin conformal frost reflection at elixir surface '+k,P,cc,'display',VES);
  }
 }
 // These thin original geometric swatches reproduce the painted broad bands
 // inside the public artwork. They are not extracted texture or sprite data.
 for(const [j,y,r,w] of [[0,1.795,.399,.061],[1,2.014,.404,.049]]){
  const RR=XZ(r,detail?12:10,.092,.956);
  loft('Subtle icy translucent-looking wall band '+j,[
   [y,lift(RR,.998,.997)],[y+.016,lift(RR,1.006,1.003)],[y+w,lift(RR,1.001,1.0)]],
   j===1?['#528CC5','#77C2E9','#85C9EF']:['#568ED0','#65A6DC','#7BBDEC'],'ice',VES,66+j*6);
 }
 if(detail){
  const gp=glass.geometry.getAttribute('position');
  function findY(x,z){
    const ray=new T.Ray(V(x,4,z),V(0,-1,0));let y=2.20;
    const a=V(),b=V(),c=V(),v=V();
    for(let i=0;i<gp.count;i+=3){
     a.fromBufferAttribute(gp,i);b.fromBufferAttribute(gp,i+1);c.fromBufferAttribute(gp,i+2);
     if(ray.intersectTriangle(a,b,c,false,v))y=Math.max(y===2.20?-10:y,v.y);
    }return y;
  }
  const crease=(name,points,palette)=>{
   round(name,points.map(([x,z,r])=>[x,findY(x,z)+.0025,z,r,.74]),'ice',palette,VES,7);
  };
  crease('Narrow irregular dark-glacial crease follows the tilted cap',[
   [-.224,.189,.009],[-.183,.146,.011],[-.127,.102,.011],[-.070,.049,.010],[-.009,.003,.010],[.050,-.052,.008]],
    ['#4A91CA','#5A9DD1','#568FC9','#5F9CCF','#6EA7D8','#79B2E1']);
  crease('Short broken blue line on the front-right face of tilted cap',[
   [.004,.183,.008],[.058,.174,.009],[.122,.164,.009],[.177,.153,.007],[.219,.149,.006]],
    ['#568FC9','#5D9ED1','#6AABD8','#77AEDD','#87BEE4']);
 }
 const left=group('Tall petrol-blue cylinder with brass top and cyan window',root,-.999,.002,-.587);
 left.scale.y=.868;
 const can=XZ(.330,detail?16:12,.073,.982);
 loft('Dark rounded stone pedestal beneath the tall tank',[[.004,lift(can,.936,.94)],[.053,lift(can,1.098,1.026,0,-.014)],
    [.245,lift(can,1.109,1.062,0,-.011)],[.316,lift(can,1.034,1.06)]],slate,'stone',left,24);
 loft('Solid tall turquoise auxiliary tank',[[.280,lift(can,.895,.91)],[.347,lift(can,.945,.949)],[.505,lift(can,.941,.960)],
   [1.161,lift(can,.937,.953)],[1.531,lift(can,.930,.939)],[1.642,lift(can,.869,.885)]],
   ['#071B23','#092B38','#103B4C','#174A5A','#276573','#38828A'],'teal',left,51);
 for(const [j,y] of [.356,1.514].entries()){
  loft('Thick dark tank collar '+j,[[y,lift(can,.991,.997)],[y+.038,lift(can,1.021,1.031)],
   [y+.141,lift(can,1.010,1.017)],[y+.173,lift(can,.956,.947)]],iron,'metal',left,j*9+55);
 }
 const upright=group('Cyan light strip inside a black tank window bezel',left,-.036,0,.297);
 block('Deep dark upright metal bezel around teal window',.207,.735,.066,0,.625,0,'metal',iron,.029,upright,.005,0,-.015);
 block('Pale turquoise glowing slit in the tall tank',.119,.614,.032,0,.691,.030,'display',
  ['#40B3C4','#55DCE5','#67F0EE','#85F7F4'],.015,upright,.002);
 if(detail)block('Bright edge of cyan tank slit',.025,.571,.008,-.030,.708,.050,'display',['#59DBE3','#67F3F0','#94F9EF'],.002,upright,.006);
 const lid=XZ(.345,detail?16:12,.082,.990);
 loft('Wide warm-brass lid with stepped raised outer brim',[[1.626,lift(lid,.91,.911)],[1.656,lift(lid,1.027,1.022)],
   [1.723,lift(lid,1.025,1.022)],[1.763,lift(lid,.971,.972)],[1.784,lift(lid,.838,.836)]],
  ['#A37526','#D3A12E','#F2C344','#FFD859','#FFE778'],'gold',left,39);
 ann('True ring of raised rolled brass around cap edge',.340,.278,.047,1.781,'gold',
  ['#A67820','#DDA83C','#F5CA53','#FFDC64','#C18A26'],left,detail?18:12);
 const hex=XZ(.129,6,.21,.99);
 loft('Dark faceted screw boss on brass lid',[[1.801,lift(hex,.95,.95,-.018,-.044)],[1.844,lift(hex,1,1,-.018,-.044)],[1.943,lift(hex,.97,.97,-.018,-.044)],
  [1.977,lift(hex,.881,.88,-.018,-.044)]],
 ['#282B35','#44444B','#666370','#787381'],'metal',left,49);
 beam('Brass ferrule connecting upper lid to the black hose',[.046,1.843,-.025],[.179,1.840,-.004],.158,.161,'gold',gold,left);

 const right=group('Short slate pressure canister and white front dial',root,1.059,.001,-.518);
 right.scale.y=.929;
 const R=XZ(.292,detail?14:10,.028,.985);
 loft('Dark teal cylindrical base of pressure assembly',[[.006,lift(R,1.051,1.056)],[.071,lift(R,1.152,1.168)],
 [.234,lift(R,1.149,1.164)],[.321,lift(R,1.064,1.074)],[.426,lift(R,.980,.976)]],mold,'metal',right,55);
 loft('Solid charcoal-gray metal pressure vessel',[[.313,lift(R,.97,1.0)],[.398,R],[.947,lift(R,.898,.908)],
 [1.231,lift(R,.867,.863)],[1.318,lift(R,.754,.746)]],['#263237','#344048','#46535D','#5B6572','#6D727D'],'metal',right,37);
 loft('Gray steel upper shoulder band',[[1.126,lift(R,.90,.892)],[1.167,lift(R,.956,.963)],
 [1.242,lift(R,.942,.944)],[1.275,lift(R,.848,.861)]],silver,'metal',right,60);
 loft('Muted violet head above the pressure ring',[[1.256,lift(R,.858,.873)],[1.296,lift(R,.887,.891)],
 [1.366,lift(R,.802,.824)],[1.424,lift(R,.687,.706)]],
 ['#42334C','#615575','#776C8D','#9384A4'],'plum',right,71);
 const pressureNipple=group('Offset upright brass nipple and black hose seat',right,.059,-.061,-.003);
 const stem=XZ(.105,detail?12:8,.08,.968);
 loft('Gold vertical pipe nipple on upper pressure tank',[[1.388,lift(stem,1.00,1.00)],[1.431,stem],[1.650,lift(stem,.979,.983)],
 [1.696,lift(stem,.926,.921)]],gold,'gold',pressureNipple,67);
 ann('Brass upper lip around black hose seating',.106,.071,.041,1.661,'gold',gold,pressureNipple,detail?12:8);
 puck('Black end seated down into the upright brass tube',.077,.047,0,1.664,0,'metal',iron,pressureNipple,10);
 const belly=group('Dark gold retaining strap below the pressure dial',right,0,0,.003);
 loft('Band wrapping lower pressure tank',[[.491,lift(R,.936,.938)],[.539,lift(R,1.01,1.019)],
 [.656,lift(R,1.006,1.013)],[.685,lift(R,.957,.971)]],
 ['#845C25','#AC8437','#CF9E46','#DFB351'],'gold',belly,9);
 block('Concealed pressure dial backing saddle',.205,.168,.134,.052,.754,.255,'metal',
   ['#202B32','#34434B','#4B5863'],.029,right,.149,.073,.101);
 const dg=group('Round white dial with black rim and red needle',right,.069,.843,.305);
 dg.rotation.set(Math.PI*.5-.18,.164,-.027,'YXZ');dg.scale.set(1.041,1.015,1.036);
 const D=XZ(.215,detail?22:16,.112,1.0);
 loft('Solid gunmetal surrounding pressure gauge',[[0,lift(D,.874,.86)],[.032,D],[.132,lift(D,.985,.994)],
  [.161,lift(D,.881,.885)]],['#232933','#455260','#5C6776','#747A86'],'metal',dg,54);
 ann('Pale bevel around inset pressure dial',.170,.145,.023,.147,'metal',['#495464','#626B7B','#7B8593','#8994A4','#4E5866'],dg,detail?22:16);
 puck('White slightly rounded pressure dial face',.151,.026,0,.150,0,'display',['#C6C6BD','#E6E4D8','#F5F0E5','#FCF8EC'],dg,detail?22:16);
 const needle=group('Small red pressure needle and black hub',dg,0,0,0);needle.rotation.y=Math.PI-.54;
 loft('Solid tapered red pointer',[[.174,[[-.022,-.029],[.021,-.028],[.013,.103],[.002,.130],[-.010,.114]]],
 [.191,[[-.020,-.027],[.018,-.026],[.011,.093],[.001,.119],[-.011,.107]]]],
 ['#A83235','#CC4844'],'display',needle,10);
 puck('Dark centre spindle on pressure dial',.030,.023,0,.172,0,'metal',['#0D1117','#181E25','#303844'],dg,10);
 // Two fully swept bent hoses follow the observed loops and enter actual fittings.
 function hoseCurve(name,c,parent=root){
  const curve=new T.CatmullRomCurve3(c.map(([x,y,z])=>V(x,y,z)),false,'centripetal');
  const n=detail?21:13;
  const rows=Array.from({length:n},(_,i)=>{
   const t=i/(n-1),q=curve.getPoint(t),u=t*(c.length-1),k=Math.floor(u),next=Math.min(k+1,c.length-1),r=T.MathUtils.lerp(c[k][3],c[next][3],u-k);
   return [...q.toArray(),r,.991];
  });
  round(name,rows,'metal',['#1F272F','#283139','#2F3B44','#43505B','#303A44','#303B44','#303942','#2C353D','#282F37','#283139',
    '#303A42','#303A42','#273038','#273038','#273038','#273038','#263139','#263139','#27333B','#29343D','#323C44'],parent,detail?12:9);
 }
 const h1=[
  [-.840,1.594,-.594,.039],[-.790,1.599,-.590,.045],[-.732,1.589,-.571,.049],[-.710,1.560,-.540,.050],
  [-.683,1.484,-.448,.049],[-.716,1.355,-.302,.050],
  [-.717,1.289,-.210,.049],[-.687,1.267,-.175,.048],[-.642,1.267,-.152,.046]
 ];
 hoseCurve('Black curled hose from brass lid into laboratory roof',h1);
 const h2=[
  [1.114,1.491,-.510,.044],[1.115,1.570,-.534,.050],[1.065,1.638,-.535,.054],[.992,1.658,-.520,.055],
  [.900,1.649,-.518,.058],[.833,1.597,-.478,.057],[.818,1.511,-.354,.059],
  [.830,1.399,-.189,.055],[.804,1.293,-.045,.054],[.754,1.249,.035,.054],[.685,1.271,.084,.048]
 ];
 hoseCurve('Black curled hose from gold pressure tube into laboratory roof',h2);
 for(const [j,x,y,z] of [[0,-.641,1.204,-.153],[1,.685,1.206,.084]]){
  puck('Dark metal socket at hose entry',.083,.111,x,y,z,'metal',iron,root,10);
 }
 const assembly=new T.Group();assembly.name='Ground centered tile-fit geometry';
 for(const o of [...root.children])assembly.add(o);
 root.add(assembly);assembly.scale.z=.921;assembly.position.set(0,0,-.021);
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
  for(const [key,d] of store)make(key+' · Laboratory 11 material batch',d.p,d.c,key,root,d.n,d.f).userData.partNames=d.parts;
  templates.set(detail,root);
 }
 return batch?root.clone():root;
}
export function instanceLaboratory11(T,placements,{detail=true}={}){
 if(!Array.isArray(placements)||placements.some(x=>!x?.isMatrix4))throw new TypeError('Expected THREE.Matrix4 tile placements');
 const g=new T.Group();g.name='Laboratory 11 · instanced tile placements';if(!placements.length)return g;
 const template=createLaboratory11(T,{detail}),M=new T.Matrix4();template.updateMatrixWorld(true);
 for(const src of template.children){
  const o=new T.InstancedMesh(src.geometry,src.material,placements.length);o.name=src.name;o.castShadow=src.castShadow;o.receiveShadow=src.receiveShadow;
  placements.forEach((m,i)=>o.setMatrixAt(i,M.multiplyMatrices(m,src.matrixWorld)));o.instanceMatrix.needsUpdate=true;
  o.computeBoundingSphere();o.computeBoundingBox();g.add(o);
 }
 return g;
}
