// Procedural Blacksmith 6. Public reference imagery is never sampled by this module.
export const blacksmith6Spec=Object.freeze({id:'blacksmith-6',level:6,townHall:13,footprint:Object.freeze([3,3]),origin:Object.freeze([0,0,0]),front:'+Z',unitsPerTile:1,state:'idle'});
const shared=new WeakMap();
function getCache(T){
 if(shared.has(T))return shared.get(T);
 const mat=(roughness,metalness=0)=>new T.MeshStandardMaterial({vertexColors:true,roughness,metalness});
 const m={stone:mat(.94),wood:mat(.91),roof:mat(.85,.035),iron:mat(.79,.16),pale:mat(.79,.105),red:mat(.88),soil:mat(.98),heat:new T.MeshBasicMaterial({vertexColors:true, toneMapped:false})};
 for(const [key,M] of Object.entries(m)){
  if(key==='heat')continue;
  M.customProgramCacheKey=()=>`blacksmith6-finish-${key}`;
  M.onBeforeCompile=p=>{
   p.vertexShader=p.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 finishPoint; attribute float smeltBounce; varying vec3 finishV; varying float hotBounce;').replace('#include <begin_vertex>','#include <begin_vertex>\nfinishV=finishPoint; hotBounce=smeltBounce;');
   p.fragmentShader=p.fragmentShader.replace('#include <common>',`#include <common>
     varying vec3 finishV; varying float hotBounce;
     float bh(vec3 p){return fract(sin(dot(p,vec3(43.7,61.33,87.21)))*41857.27);}
     float bn(vec3 a){vec3 i=floor(a),f=fract(a);f=f*f*(3.0-2.0*f);
      return mix(mix(mix(bh(i),bh(i+vec3(1,0,0)),f.x),mix(bh(i+vec3(0,1,0)),bh(i+vec3(1,1,0)),f.x),f.y),
       mix(mix(bh(i+vec3(0,0,1)),bh(i+vec3(1,0,1)),f.x),mix(bh(i+vec3(0,1,1)),bh(i+vec3(1,1,1)),f.x),f.y),f.z);}`)
    .replace('#include <color_fragment>',`#include <color_fragment>
     vec3 grain=finishV*${key==='wood'?'vec3(56.,7.,52.)':key==='roof'?'vec3(11.,39.,46.)':key==='red'?'vec3(57.,17.,48.)':'vec3(44.,43.,43.)'};
     float broad=bn(finishV*vec3(8.,9.,8.))-.5;
     float fleck=(bn(grain)-.5)*(1.-clamp(length(fwidth(grain))*.28,0.,.96));
     float fine=(bn(grain*2.9)-.5)*(1.-clamp(length(fwidth(grain*2.9))*.33,0.,.98));
     float stain=bn(finishV*vec3(15.,20.,14.));
     diffuseColor.rgb*=1.+broad*${key==='iron'?'.37':'.27'}+fleck*${key==='wood'?'.42':key==='roof'?'.25':'.25'}+fine*.115;
     diffuseColor.rgb*=mix(vec3(.85,.90,.90),vec3(1.04,1.03,1.0),smoothstep(.17,.74,stain));
     `).replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
     roughnessFactor=clamp(roughnessFactor+broad*.23+fleck*.15+(stain-.5)*.12,.38,1.);`);
   if(key==='stone')p.fragmentShader=p.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
     float flameColor=clamp(hotBounce,0.,.81)*(1.+(stain-.5)*.19);
     totalEmissiveRadiance+=flameColor*vec3(.263,.109,.034);`);
  };
 }
 m.heat.shadowSide=T.FrontSide;
 m.heat.customProgramCacheKey=()=> 'blacksmith6-ember-fleck';
 m.heat.onBeforeCompile=p=>{
   p.vertexShader=p.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 finishPoint; varying vec3 lp;').replace('#include <begin_vertex>','#include <begin_vertex>\nlp=finishPoint;');
   p.fragmentShader=p.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 lp;').replace('#include <color_fragment>',`#include <color_fragment>
     float fold=sin(lp.x*64.+sin(lp.y*11.5)*1.7+lp.z*18.)*.5+.5;
     float hot=smoothstep(.63,.93,fold)*smoothstep(.05,.38,lp.y);
     diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.035,1.095,1.080),hot*.46);`);
 };
 const v={m,templates:new Map()};shared.set(T,v);return v;
}
export function createBlacksmith6(T,{detail=true,batch=true}={}){
 const {m,templates}=getCache(T);if(batch&&templates.has(detail)) return templates.get(detail).clone();
 const root=new T.Group();root.name='Blacksmith · Level 6';root.userData={...blacksmith6Spec};
 const parts=[],C=h=>new T.Color(h),V=(...x)=>new T.Vector3(...x);
 const rand=x=>{const f=Math.sin(5.17+57.293*x)*45531.98;return f-Math.floor(f);};
 const group=(name,parent=root,x=0,y=0,z=0)=>{const n=new T.Group();n.name=name;n.position.set(x,y,z);parent.add(n);return n;};
 const oct=(w,d,q=Math.min(w,d)*.12)=>[[-w/2+q,-d/2],[w/2-q,-d/2],[w/2,-d/2+q],[w/2,d/2-q],[w/2-q,d/2],[-w/2+q,d/2],[-w/2,d/2-q],[-w/2,-d/2+q]];
 const lift=(shape,mx,mz,dx=0,dz=0)=>shape.map(([x,z,dy])=>dy===undefined?[x*mx+dx,z*mz+dz]:[x*mx+dx,z*mz+dz,dy]);
 function make(name,p,c,key,parent=root,n=null,finish=p){
  const g=new T.BufferGeometry(),a=(k,v)=>g.setAttribute(k,new T.Float32BufferAttribute(v,3));a('position',p);a('color',c);g.setAttribute('smeltBounce',new T.Float32BufferAttribute(new Float32Array(p.length/3),1));
  a('finishPoint',finish);
  if(n)a('normal',n);else{
   g.computeVertexNormals();
   // Use crease-aware corner normals on cast gold, stone and rounded fittings.
   // Interior planes and sharp cut corners stay angular.
   if(key==='iron'||(key==='stone'&&/^(Convex right|Worn narrow raised|Pale raised square)/.test(name))){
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
    const cos=key==='stone'?.822:.865;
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
    const k=(i+1)%count,s=.859+.177*rand(salt+2.12*i+j*.17);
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
  const r=loft(name,detail||!(key==='wood'||key==='stone'||key==='iron')
    ?[[0,lift(A,(w-b*2)/w,(d-b*2)/d)],[b,A],[h-b,A],[h,lift(A,(w-b*2)/w,(d-b*2)/d)]]
    :[[0,A],[h-b,A],[h,lift(A,(w-b*2)/w,(d-b*2)/d)]],
    !detail&&colors.length===4&&(key==='wood'||key==='stone'||key==='iron')?[colors[0],colors[2],colors[3]]:colors,
    key,parent,x*18+z*27+y*83);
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


 // Public level-6 observations: blue-green plank canopy, pale square open stack,
 // warm open hearth, dark anvil on offset green-gray pavers, red banded crate.
 const stone=['#434339','#636457','#7f8173','#969485'], chalk=['#65695d','#898c7c','#adaf9e','#cbcdb8'],
 slab=['#36473b','#53665c','#83978a','#a6b7a8'], dark=['#202227','#30363d','#4c5863','#687784'],
 wood=['#302116','#4e321f','#704625','#926337'], roof=['#205851','#29766e','#348d86','#3bab9f'],
 rim=['#38473f','#576c61','#879488','#b0b9a9'], red=['#502822','#76342a','#a14537','#b55444'],
 ground=['#352e25','#504335','#76634a','#87765b'];
 function blob(name,x,z,w,d,h,a,colors=slab,y=.001){
  const p=group(name,root,x,y,z);p.rotation.y=a;
  const b=oct(w,d,Math.min(w,d)*.23).map(([x0,z0],i)=>[x0*(.85+.34*rand(i*28+w*34+z*13)),z0*(.87+.27*rand(i*39+d*48+x*31))]);
  return loft(name,[[0,lift(b,.87,.88)],[h*.36,b],[h*.72,lift(b,.98,.97)],[h,lift(b,.849,.915).map((v,i)=>[...v,.035*(rand(i*16+a*21)-.5)])]],colors,'stone',p,w*21+x*13);
 }
 function extX(name,zy,w,x,key,colors,parent=root){
  const A=zy.map(([z,y])=>[z,y]);
  const o=slabXY(name,A,w,0,0,0,key,colors,parent,.017);
  o.rotateOnWorldAxis(V(0,1,0),-Math.PI/2);o.position.x=x;return o;
 }
 // Footprint and the offset rounded flagstones. The gaps intentionally interrupt the perimeter.
 const apron=[[-.60,.231],[.45,-.34],[1.37,-.15],[1.54,.52],[1.39,1.19],[.95,1.55],[.08,1.43],[-.35,1.14],[-.52,.72]];
 loft('Low earthen infill, sealed underside',[[.006,lift(apron,.96,.96)],[.041,apron],[.058,lift(apron,.98,.98)]],['#38302a','#484637','#645f50','#766e5d'],'soil',root,31);
 const flagstones=[
   [-.15,1.46,.425,.394,.105,.19],[.15,1.607,.520,.412,.128,.074],
   [-.43,.71,.36,.31,.105,.10],[-.19,1.02,.43,.39,.098,-.20],
   [.06,1.36,.46,.41,.111,.18],[.45,1.49,.51,.38,.11,-.26],
   [.859,1.471,.412,.387,.113,.212],[1.118,1.195,.461,.351,.109,.29],
   [1.235,.86,.409,.371,.112,-.257],[1.258,.52,.436,.364,.106,.307],
   [1.255,.247,.454,.427,.112,-.15],[1.035,-.039,.44,.407,.108,.154]
 ];
 flagstones.forEach(([x,z,w,d,h,a],i)=>blob('Uneven edge flag '+(i+1),x,z,w,d,h,a,i%6===2?['#445249','#5f7165','#799280','#99ac9b']:i%4===1?['#414d44','#586a60','#6b8576','#93a595']:slab));
 blob('Warm scorched apron in front of fire',-.073,.356,.674,.491,.103,.227,['#595642','#77705b','#948a73','#a69f86']);
 blob('Pale block under the red housing',1.517,-.237,.689,.617,.113,-.032,slab);
 const startMain=new Set(root.children);
 // Lower masonry and three-quarter-reading timber frame. The continuation ends in a closed rear wall.
 const px=[-1.18,1.15],pz=[-1.06,.35];
 for(const [x,z] of px.flatMap(x=>pz.map(z=>[x,z]))){
  if(!(x>0&&z>0))block('Gray masonry post foot',.445,.287,.432,x-(z<-.8&&x<0?.045:0),.010,z-(z<-.8&&x<0?.056:0),'stone',stone,.041);
  if(!(x>0&&z>0))block('Chamfered top of stone post foot',.408,.086,.419,x-(z<-.8&&x<0?.039:0),.257,z-(z<-.8&&x<0?.046:0),'stone',chalk,.027);
  const isFar=x>0;let h=isFar?1.42:1.10;
  const stained=isFar?['#623018','#814925','#a86331','#c37437']:z>0?['#3c2416','#5d4024','#7f572e','#99693d']:wood;
  const A=oct(.284,.300,.021),B=oct(.268,.284,.019);
  loft('Tapered stained oak post',[[.319,lift(A,1,1,x,z)],[.353,lift(A,1,1,x,z)],[h+.270,lift(B,1,1,x+.014,z-.013)],[h+.332,lift(B,.93,.93,x+.015,z-.013)]],stained,'wood',root,31+x*21+z*18);
  if(detail)for(let i=0;i<4;i++){
   const off=(i-1.5)*.047;let Z=z+.149;let bx=x+off,yy=.45+.06*i+.16*rand(i+x);
   slabXY('Thin scuffed split in front grain',[[0,0],[.009,.012],[.012,.103+rand(i*17)*.18],[.003,.162+rand(i*17)*.18]],.009,bx,yy,Z,'wood',i%2?['#4d2c19','#5f3922']:['#875737','#895b39'],root,.002);
  }
 }
 block('Cooled lower back wall',2.085,.91,.25,-.010,.11,-.995,'stone',['#433f36','#635e51','#777464','#878171'],.044);
 block('Side masonry core',.275,.89,1.251,-.949,.13,-.32,'stone',stone,.035);
 block('Other side hearth wall core',.265,1.11,1.12,.75,.105,-.48,'stone',stone,.034);
 block('Ash bed with solid base under a dark recess',1.46,.140,1.13,-.005,.11,-.31,'stone',['#3b3227','#554933','#68604c','#746952'],.024);
 for(let i=0;i<4;i++){
  const y=.22+i*.207;
  for(let j=0;j<4;j++){
   const x=-.76+j*.48+(i%2?-.10:.02);
   block('Rear course, broken joints',.430+.055*rand(i*8+j),.189,.14,x,y,-1.115,'stone',i%2?stone:['#514b40','#686555','#827d6d','#9b9380'],.023,root,0,0,.018*(rand(x+j)-.45));
  }
  for(let j=0;j<3;j++){
   let z=-.72+j*.413+(i%2?.06:0);
   block('Left side dressed stone course',.169,.177+.033*rand(i*15+j),.401+.085*rand(i*15+j),-1.019+(rand(j*31+i)-.5)*.068,y+(rand(j*11+i)-.5)*.052,z+(rand(j*82+i)-.5)*.089,'stone',i%2?stone:['#3e3f35','#55594f','#6e756a','#808679'],.038,root,(rand(j*72+i)-.5)*.064,(rand(j*32+i)-.5)*.067,(rand(j*16+i)-.5)*.082);
   block('Right side dressed stone course',.13,.199,.378+.036*rand(i*10+j),.872,y,z-.09,'stone',stone,.021);
  }
 }
 block('Recessed sooty back of hearth',1.43,1.10,.14,-.037,.137,-.67,'stone',['#191814','#241c17','#34271c','#3e2c22'],.019);
 // Gabled arch inset assembled from individual dimensional voussoirs. Warm light is baked near the mouth.
 const cx=-.005,dz=.30;
 block('Blackened firebox threshold',.654,.201,.535,cx,.119,.113,'stone',['#3a2c1f','#44372b','#75604b','#a48962'],.016);
 const archR=.295, archY=.651, archW=.157, fColors=['#544e45','#716a5f','#979082','#bab1a3'];
 for(const side of [-1,1]){
  for(let i=0;i<4;i++){
   let x=cx+side*(archR+.103)+.013*(rand(i*31+side)-.5);
   block('Irregular hearth jamb block '+i,.204+.018*Math.sin(4*i+side),.121,.32,x,.167+i*.124,dz-.116,'stone',i===0?fColors:stone,.017,root,0,0,(i%2?.038:-.057)*side);
  }
 }
 for(let i=0;i<8;i++){
  const s=Math.PI*i/8+.004+(rand(i*22)-.5)*.026,e=Math.PI*(i+1)/8-.009;
  const R=archR+archW+(rand(i*71)-.5)*.056,r=archR+(rand(i*52)-.5)*.022;
  const A=[[r*Math.cos(s),(r+.017)*Math.sin(s)],[R*Math.cos(s),R*Math.sin(s)],[R*Math.cos(e),R*Math.sin(e)],[r*Math.cos(e),(r+.017)*Math.sin(e)]];
  slabXY('Hand-set beveled hearth arch stone '+i,A,.286,cx,archY,dz-.082,'stone',i===1||i===6?chalk:fColors,root,.024);
 }
 for(const [x,w] of [[-.759,.527]]){
  for(let j=0;j<5;j++){
   const y=.2+j*.183 + (rand(x*29+j*19)-.5)*.052;
   block('Face masonry beside the recessed mouth',w+(j%2?.065:0),(.171+.052*rand(j*97+x)),(.231+.029*rand(j*61+x)),x+(j%2?-.034:.035),y,dz-.146,'stone',j%3===0?fColors:stone,.023,root,0,0,.02*(rand(x*j)-.5));
  }
 }
 {
  const side=[[.289,.155],[.297,.335],[.282,.547],[.282,.696],[.221,.846],[.085,.961],[-.079,1.033],[-.221,1.150],
    [-.191,1.426],[.174,1.482],[.368,1.456],[.444,1.296],[.458,1.020],[.425,.603],[.383,.301],[.347,.152]];
  slabXY('Convex right stone cheek beside the glowing hearth',side.map(([x,y])=>[x*.796+.017,y]),.259,.439,0,.195,'stone',
   ['#55564b','#77796c','#8b8c7d','#a29f90'],root,.037);
  const trim=[[.006,.006],[.049,.064],[.071,.201],[.096,.488],[.097,.752],[.083,.967],[.044,1.061],
   [.014,1.011],[.024,.787],[.019,.542],[-.018,.297],[-.038,.138],[-.059,.055]];
  slabXY('Worn narrow raised outer edge of the forge side',trim,.079,.736,.220,.305,'stone',
   ['#606355','#858879','#a7a89a','#bab9aa'],root,.023);
 }
 for(let k=0;k<5;k++)block('Upper row supporting the roof beam',.37+.043*rand(k*13),.185,.218,-.796+k*.369,1.05+.035*Math.sin(k*2),.161,'stone',k%2?stone:fColors,.027,root,0,0,.015*(k%3-1));
 for(const [a,b] of [
    [[-1.26,1.38,.355],[-.681,1.948,.355]],
   [[-.681,1.948,.355],[.513,1.908,.355]],
   [[.513,1.908,.355],[1.31,1.856,.355]],
    [[-1.26,1.43,-1.08],[-.681,2.01,-1.08]],
   [[-.681,2.01,-1.08],[.513,1.934,-1.08]],
   [[.513,1.934,-1.08],[1.31,1.856,-1.08]],
    [[-1.184,1.433,-1.14],[-1.184,1.433,.43]],[[1.15,1.76,-1.17],[1.15,1.76,.43]],
    [[1.12,1.515,.355],[.846,1.74,.355]],[[1.12,1.514,-1.055],[.81,1.725,-1.055]],
    [[-1.18,1.241,.347],[-.950,1.456,.342]], [[-1.18,1.232,-1.052],[-.96,1.453,-1.052]]
 ])beam('Oak eave beam or corner brace',a,b,.154,.179,'wood',wood);
 // Polygonal solid fascia and staggered teal roof boards. Broad plank apron turns down at the low eave.
 const roofXs=[-1.457,-.702,.055,.542,1.388],roofYs=[1.626,2.126,2.037,2.000,1.931];
 const profile=x=>{
  let i=Math.min(roofXs.length-2,Math.max(0,roofXs.findIndex(t=>t>=x)-1));
  if(x>roofXs.at(-1))i=roofXs.length-2;
  return T.MathUtils.lerp(roofYs[i],roofYs[i+1],(x-roofXs[i])/(roofXs[i+1]-roofXs[i]));
 };
 function roofPlane(x,z){return profile(x)-.11*smooth(-.10,.58,z)*(1-smooth(-1.50,-.71,x));}
 function smooth(a,b,x){const t=T.MathUtils.clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);}
 function board(name,x1,x2,z1,z2,n,pal,thick=.079,height=0){
  // Cross sections of one sealed board; explicitly tessellated top facets do not fold across the pitch break.
  const d=.019,q=pal.map(C),p=[],c=[],nrm=[];
  const xs=[x1,x1+.026,...roofXs.filter(x=>x>x1+.035&&x<x2-.035),x2-.023,x2];
  const row=(x,j)=>{
   const end=j===0||j===xs.length-1,bev=end?d+.012:d,s=end?.018:0;
   const a=z1+s,b=z2-s,Y=roofPlane(x,(z1+z2)*.5)+.076*smooth(.40,.65,x)+height+(rand(n*93+x*16)-.5)*.006;
   return [[x,Y-thick+bev,a],[x,Y-thick,a+d],[x,Y-thick,b-d],[x,Y-thick+bev,b],
    [x,Y-bev-s,b],[x,Y-s,b-d],[x,Y-s,a+d],[x,Y-bev-s,a]];
  };
  const rows=xs.map(row),socket=[1,0,0,1,2,3,3,2];
  const push=(v,k,f)=>{p.push(...v);const a=q[Math.min(k,q.length-1)],w=(.65+.35*smooth(-1.47,-.67,v[0]))*f;c.push(a.r*w,a.g*w,a.b*w);};
  for(let i=0;i<rows.length-1;i++)for(let j=0;j<8;j++){
   const l=(j+1)%8,k=i+1,s=.972+.068*rand(n*21+i*17+j*.54);
   push(rows[i][j],socket[j],s);push(rows[k][j],socket[j],s);push(rows[k][l],socket[l],s);
   push(rows[i][j],socket[j],s);push(rows[k][l],socket[l],s);push(rows[i][l],socket[l],s);
  }
  for(const i of [0,rows.length-1])for(let j=1;j<7;j++){
   const seq=i?[0,j+1,j]:[0,j,j+1];
   for(const k of seq)push(rows[i][k],1,.92);
  }
  return make(name,p,c,'roof');
 }
 const rows=detail?9:8, low=-1.332, end=.571;
 for(let i=0;i<rows;i++){
  const z1=low+(end-low)*i/rows+(.008*rand(i*17.2));
  const z2=low+(end-low)*(i+1)/rows-(i%3?.004:.009);
  const variation=rand(i*17+4);
  let p=variation>.74?['#22574f','#2c7e75','#36a197','#40b0a6']:variation<.27?['#20554c','#267168','#34877d','#3ba494']:roof;
  board('Coarse teal roof plank '+(i+1),-1.457+.032*(variation-.51),1.409+.028*(rand(i*55)-.5),z1,z2,i,p,.109,.023*(variation-.49));
 }
 for(const [k,x] of [-.68,.542].entries()){
  const B=group('Raised cross-roof batten '+k,root,x,profile(x)+(k?.102:.029),-.367);
  B.rotation.z=k?.012:.249;
  block('Square teal batten',.136,.090,1.917,0,-.009,0,'roof',['#1e443b','#2c7063','#3c9485','#48a496'],.022,B);
  for(const z of [-.921,.912]){
   const w=(k===0?.328:.318),d=(z>0?.284:.261);
   const A=oct(w,d,.042).map(([x,z],i)=>[x*(.94+.13*rand(i*16+z*52+k)),z*(.93+.11*rand(i*11+x*58+k))]);
   const cap=loft('Gray cap folded over the batten end',[[0,lift(A,.88,.90)],[.033,A],[.116,lift(A,.98,1)],
      [.154,lift(A,.867,.914).map((v,i)=>[...v,.011*(rand(i*32+k)-.5)])]],
     ['#444f47','#6d7b71','#96a89b','#adbaab'],'pale',B,7+k*43+z*22);
   cap.position.set(.002,-.012,z);cap.rotation.y=(z>0?.047:-.033)-.022*k;
   block('Dark hem under batten-end cap',w*.936,.084,d*.945,.004,-.046,z,'iron',dark,.010,B);
   puck('Broad square cap rivet',.046+.004*k,.043,.009,.127,z+.02,'pale',rim,B,detail?7:5);
  }
 }
 // Full reverse faces under the canopy, visible when the piece is orbited.
 // These infill and brace shapes are explicitly inferred, with the facing wall composition carried around the back.
 {
  const poly=[[-1.089,-1.073],[-.689,-1.095],[.448,-1.095],[.887,-1.058],[.908,-.272],
   [.821,.282],[.512,.292],[-.689,.275],[-1.084,.270],[-1.109,-.036]];
  const m=[[-1.08,-1.073],[-.688,-1.095],[.448,-1.095],[.887,-1.058],[.908,-.272],
   [.821,.282],[.512,.292],[-.689,.275],[-1.075,.270],[-1.103,-.036]];
  loft('Sealed shoulder of the forge under the roof',[[1.039,poly],[1.173,m],
     [0,m.map(([x,z])=>[x,z,profile(x)-.122])]],['#454538','#66685c','#77796b'],'stone',root,44);
  for(const [i,x,w,h] of [[0,-1.003,.234,.244],[1,-.775,.214,.410],[2,-.509,.271,.437],[3,-.223,.289,.411],[4,.069,.280,.379],[5,.364,.261,.367],[6,.633,.269,.384],[7,.840,.212,.351]]){
   const z=-1.116+.017*rand(i*32), yy=1.091+.014*Math.sin(3.7*i);
   block('Reverse shoulder chock under the back rafters',w,h,.158,x,yy,z,'stone',i%3===1?chalk:stone,.029,root,(rand(i*51)-.5)*.051,0,(rand(i*32)-.5)*.063);
  }
  for(const [i,x,y,w,h,z] of [
    [0,-.985,1.092,.274,.155,.304],[1,-.773,1.246,.198,.199,.311],[2,-.536,1.183,.285,.200,.306],
    [3,-.228,1.128,.299,.198,.297],[4,.067,1.287,.309,.157,.291],[5,.346,1.207,.270,.164,.280]
   ])block('Scraped irregular forge shoulder block',w,h,.122,x,y,z-.030,'stone',
    i%3===0?['#565649','#706f62','#827f70','#938e7d']:['#4b4d41','#666558','#787366','#878170'],.027,root,.017*Math.sin(i),0,.051*Math.sin(i*7));
  for(const [i,x,w,l,y] of [[0,-.96,.242,.22,1.278],[1,-.736,.23,.26,1.312],[2,-.482,.225,.225,1.32],[3,-.236,.27,.23,1.365],[4,.037,.274,.189,1.379],[5,.323,.271,.173,1.444],[6,.615,.285,.190,1.468],[7,.846,.228,.176,1.447]]){
   const z=.274+.016*(rand(i*59)-.5);
   block('Staggered face masonry behind the eave',w,l,.116,x,y,z-.056,'stone',i===1||i===6?stone:['#4f4c40','#6a6758','#807969','#8f8878'],.029,root,(rand(i*18)-.5)*.040,0,(rand(i*51)-.5)*.060);
  }
  beam('Broken brown front eave cover, seated across rafters',[-1.18,1.487,.369],[-.673,1.965,.397],.148,.155,'wood',wood);
  beam('Dark brown front floor of fascia',[-.68,1.926,.409],[.597,1.952,.399],.131,.148,'wood',wood);
  beam('Rear under-eave timber seat',[-1.19,1.372,-1.15],[-.66,1.87,-1.15],.122,.146,'wood',wood);
  beam('Long rear tie for the raised roof',[-.67,1.883,-1.14],[1.195,1.852,-1.14],.127,.151,'wood',wood);
  beam('Small diagonal rear brace bracing the exposed shoulder',[-1.181,1.153,-1.064],[-.961,1.394,-1.063],.116,.128,'wood',wood);
 }
 // Dark patch follows the shallow plane of the nearer plank apron.
 {
  const x=-1.052,z=-.580,J=group('Irregular nailed iron apron repair',root,x,roofPlane(x,z)+.039,z);
  J.rotation.z=Math.atan((profile(x+.04)-profile(x-.04))/.08);J.rotation.y=.098;J.scale.set(1.22,1,1.22);
  const A=[[-.140,-.134],[.099,-.177],[.167,-.114],[.134,.095],[.085,.159],[-.151,.106],[-.169,.038],[-.182,-.074]];
  loft('Flat hammered roof repair plate',[[0,lift(A,.946,.923)],[.021,A],[.041,lift(A,.989,.988).map((v,i)=>[...v,.014*(rand(i*6.1)-.5)])]],['#44544e','#65766e','#829089','#929e96'],'pale',J,18);
  if(detail){
   const chip=[[-.089,-.023],[-.038,-.054],[.023,-.042],[.036,-.007],[-.008,.016],[-.046,.011]];
   loft('Thin uneven rub in the repair plate',[[.033,lift(chip,.9,.91)],[.040,chip],[.044,lift(chip,.986,.948)]],['#596761','#76847b','#8f9b90'],'pale',J,31);
  }
  for(const [x,z,r] of [[-.128,-.107,.023],[.116,-.101,.030],[.136,.065,.026],[-.101,.088,.022]])puck('Unequal repair nail',r,.038,x,.021,z,'pale',rim,J,6);
 }
 // Chimney: a real continuous ring, beveled and darkened inward to a recessed tray.
 function rectRim(name,rows,pal,key,P,salt=0){
  const rr=rows.map(([w,d,b,y,off=0,dz=0])=>oct(w,d,b).map(([x,z],i)=>[x+off+.021*(rand(i*72.37+salt)-.5),y+.022*(rand(23.7*i+salt)-.5),z+dz+.018*(rand(i*56.71+salt)-.5)]));
  const colors=pal.map(C),p=[],c=[];
  function v(row,i,k){
   p.push(...rr[row][i]);const col=colors[Math.min(colors.length-1,row)];
   c.push(col.r*k,col.g*k,col.b*k);
  }
  for(let j=0;j<rows.length;j++)for(let i=0;i<8;i++){
    const n=(i+1)%8,k=(j+1)%rows.length,s=.92+.13*rand(salt+i*12+j*.3);
    v(j,i,s);v(k,i,s);v(k,n,s);
    v(j,i,s);v(k,n,s);v(j,n,s);
  }
  return make(name,p,c,key,P);
 }
 const stackX=-.108,stackZ=-.697,stackY=profile(stackX)+.019;
 const S=group('Ragged squat square masonry chimney',root,stackX,stackY,stackZ);
 S.rotation.y=.038;S.scale.set(1.153,1.837,1.183);
 block('Broad, notched chimney flashing',.651,.072,.594,0,.000,0,'stone',['#696c5d','#929685','#afb099','#c2c2ac'],.033,S);
 block('Deep floor seen inside square chimney throat',.417,.038,.356,0,.112,0,'stone',['#201e17','#26241b','#302e27','#312e24'],.013,S);
 rectRim('Closed hollow chimney shaft',[
    [.553,.485,.039,.049],[.530,.471,.038,.155],[.490,.437,.043,.281,.011],[.540,.458,.036,.372,.007],
    [.313,.257,.024,.362,.007],[.300,.244,.018,.205,.004],[.302,.242,.018,.065]
 ],['#788270','#9ba28e','#b1b29c','#c2c2ac','#696652','#3b362b','#2b291e'],'stone',S,6);
 for(const [x,z,w,y,h] of [[-.142,.235,.188,.092,.096],[.095,.232,.191,.202,.087],[.157,.220,.125,.112,.076],[-.188,.231,.125,.263,.049],[-.260,-.058,.151,.159,.071],[-.261,.112,.107,.262,.075],[-.236,-.171,.122,.097,.069],[.061,-.228,.189,.133,.102]]){
  if(x<-.22)block('Chimney side masonry discoloration and block relief',.074,h,w,x,y,z,'stone',y>.18?['#828779','#989e8d','#b5b7a6','#c6c9b8']:chalk,.027,S,0,0,.037);
  else block('Chimney face masonry discoloration and block relief',w,h,.075,x,y,z,'stone',y>.18?['#828779','#989e8d','#b5b7a6','#c6c9b8']:chalk,.027,S,0,0,-.044);
 }
 rectRim('Pale raised square cap with open throat',[
   [.581,.539,.058,.315],[.625,.568,.053,.347],[.626,.558,.046,.448,.006],
   [.558,.493,.018,.483,.008],[.347,.283,.017,.476,.009],[.305,.256,.016,.441,.009],[.311,.257,.017,.320]
 ],['#6b6c5d','#a3a895','#d4d3bf','#f9f9ea','#d6d6bd','#6d6a5b','#342f25'],'stone',S,9);
 const mainStructure=group('Canopy, genuine masonry walls and fireplace');
 for(const o of [...root.children])if(!startMain.has(o)&&o!==mainStructure)mainStructure.add(o);
 mainStructure.position.set(.47,.0,-.597);mainStructure.scale.set(1,.783,.88);
 // Foreground anvil: closed top plate, horn with broad shoulders, narrower waist and bolted base.
 const an=group('Anvil on the central inset plinth',root,.024,.086,1.262);an.rotation.y=.052;an.scale.set(1.13,1.15,1.11);
 const b=[[-.467,-.165],[-.285,-.288],[.255,-.304],[.452,-.209],[.445,.159],[.304,.306],[-.326,.265],[-.441,.162]];
 loft('Hard-packed brown inset under the anvil',[[.006,lift(b,.89,.87)],[.029,b],[.060,lift(b,.98,.94)]],['#372f23','#4e4332','#68604e','#786e5f'],'soil',an,7);
 block('Black square anvil mounting plate',.779,.066,.495,.019,.067,-.012,'iron',dark,.027,an);
 const body=[[-.370,-.183],[-.296,-.225],[.368,-.234],[.433,-.179],[.435,.172],[.358,.223],[-.268,.202],[-.365,.136]];
 loft('Anvil pedestal taper and mass',[[.128,lift(body,.954,.993)],[.17,lift(body,1.02,1.035)],
   [.222,lift(body,.787,.717)],[.310,lift(body,.798,.813)],[.405,lift(body,.969,.964)]],
   ['#282b2b','#373f40','#3f4b4c','#4e585b','#5a6468'],'iron',an,7);
 const head=[[-.363,-.131],[-.308,-.209],[-.249,-.240],[.366,-.241],[.434,-.198],[.448,.201],[.389,.224],[-.269,.219],[-.354,.145]];
 loft('Wide anvil top plate with solid swept horn',[[.299,lift(head,.967,.898)],[.359,head],[.524,lift(head,1.005,.994)],
   [.557,lift(head,.971,.898).map(([x,z],i)=>[x,z,.012*(rand(i*9)-.5)])]],
   ['#384242','#535f63','#667078','#7b8791'],'iron',an,5);
 const horn=[[-.647,-.024],[-.548,-.138],[-.402,-.146],[-.289,-.152],[-.287,.128],[-.400,.164],[-.547,.096],[-.629,.053]];
 loft('Blunt shaped horn socket with a clearly lower lip',
   [[.276,lift(horn,.945,.872).map(([x,z])=>[x,z,x<-.53?.034:0])],
    [.359,horn.map(([x,z])=>[x,z,x>-.43?.071:0])],
    [.411,lift(horn,.983,.946).map(([x,z],i)=>[x,z,Math.max(0,x+.50)*.33+.016*(rand(i*53)-.5)])]],
   ['#313d40','#515d61','#748088'],'iron',an,67);
 // Temper line beneath the broad striking face, left side horn folds downward.
 beam('Uneven strip on exposed anvil striking edge',[.353,.525,.245],[-.265,.521,.234],.033,.014,'iron',['#495358','#5d6a70','#6e7a81'],an);
 for(const [i,x,z] of [[0,-.336,.229],[1,.366,-.222],[2,.345,.217]])puck('Recessed square anvil mounting stud',.043,.021,x,.138,z,'iron',dark,an,detail?8:6);
 // At this angle the red strapped form meets the timber post; the apparent socket is an inference.
 const R=group('Red banded housing at foot of the right post',root,1.620,.113,-.287);
 R.rotation.y=-.41;R.scale.set(.991,1.19,1.05);
 block('Low dark plate at the banded housing foot',.590,.070,.425,0,.003,.002,'iron',dark,.020,R);
 block('Red painted base of the housing',.543,.105,.397,0,.071,0,'red',red,.031,R);
 rectRim('Solid banded red skirt wrapping the post',[
    [.531,.449,.038,.161],[.591,.485,.061,.209],[.574,.470,.051,.285],[.558,.462,.051,.437],
    [.500,.452,.036,.474],[.387,.381,.029,.472],[.384,.379,.025,.412],[.380,.367,.021,.171]
 ],['#552b25','#6f332d','#9c4436','#b55543','#c0604e','#884034','#572b24','#3e231e'],'red',R,9);
 rectRim('Pale folded rim around the inset top of the foot',[
   [.495,.448,.042,.423],[.511,.465,.039,.454],[.508,.467,.029,.483],[.480,.437,.023,.496],
   [.380,.379,.023,.485],[.376,.373,.020,.423]
 ],['#716a5d','#8f978b','#b5bcac','#c2c9bb','#859084','#626c60'],'pale',R,31);
 for(const [i,x] of [-.160,.153].entries()){
  const A=[[-.206,.421],[-.193,.475],[-.168,.501],[-.146,.475],[-.176,.449],
   [.157,.456],[.216,.446],[.245,.410],[.261,.197],[.239,.175],[.215,.182],
   [.231,.239],[.222,.393],[.178,.426],[-.164,.416]];
  extX('Two pale strips across the rim and down the red face',A.map(([z,y],j)=>[z+.012*(rand(i*7+j*14)-.5),y+.017*(rand(i*15+j*4)-.5)]),.097+i*.008,x,
    'pale',['#646f65','#909e90','#bcc8b6','#d5dcc9'],R);
  const F=[[-.048,-.008],[.043,.006],[.048,.075],[.043,.239],[.020,.251],[-.037,.236],[-.049,.194]];
  const strap=slabXY('Broad worn silver strap face',F,.029,x,.192,.245,'pale',
     ['#777e73','#a6b09f','#c1cabb','#c6ccbd'],R,.013);
  strap.rotation.x=-.055;
  for(const j of detail?[0,1,2]:[0,2]){
    const q=PuckXY('Flattened red housing strap peen',.017+.004*j,.019,x,.215+j*.085,.258-j*.010,'pale',rim,R,6);
    q.rotation.z=.11*j;
  }
 }
 block('Lower dark edge of bracket',.345,.050,.038,-.008,.112,.216,'iron',dark,.011,R);
 // Forge interior and reflected hot edges. Every flame is closed 3D geometry, not a facing billboard.
 function PuckXY(name,r,h,x,y,z,key,colors,P=root,n=detail?12:8){
  let p=puck(name,r,h,x,y,z,key,colors,P,n);p.rotation.x=Math.PI/2;return p;
 }
 const startFire=new Set(root.children);
 
 
 function fireBody(name,x,z,y,sections,pal,lean=1){
  const a=sections.map(([h,w,d,dx,dz],j)=>[h,oct(w,d,Math.min(w,d)*.32).map(([x,z],i)=>[x*(.85+.23*rand(j*37+i*93))+dx*lean,z*(.93+.13*rand(j*18+i*5))+dz,.017*(rand(j*17+i*31)-.5)])]);
  const p=loft(name,a,pal,'heat',root,31+x*6+z*90);p.position.set(x,y,z);p.castShadow=false;return p;
 }
 fireBody('Soot-orange lower fire glow',cx,.224,.293,[[0,.491,.247,0,0],[.083,.47,.261,-.037,.043],[.171,.362,.168,-.036,.009],[.279,.099,.077,.065,-.019]],
 ['#be6c2c','#ffaa45','#ffc85b','#ffbf55']);
 for(const [x,z,h,w,lean,j] of [[-.125,.192,.38,.22,-1,0],[-.007,.225,.414,.224,1,1],[.103,.184,.409,.212,-1,2],[-.104,.121,.492,.14,1,3],[.078,.074,.535,.132,-1,4]]) {
  fireBody('Jagged gold tongues of forge fire',x+.016,z+.030,.354,[[0,w*1.16,.166,0,.023],[h*.27,w*.91,.111,.003,.039],[h*.55,w*.64,.095,-.040,0],[h*.84,w*.39,.051,.007,-.008],[h*1.067,w*.12,.017,.036,-.028]],
   j%3===0?['#da641e','#ffc044','#ffe757','#fff28e','#ffd64c']:['#df7624','#ffc435','#ffde43','#ffe666','#ffd744'],lean);
 }
 const fuel=['#2b1e11','#412817','#5b3b1b','#815025'];
 for(const [a,b] of [[[-.184,.369,.304],[.114,.457,.329]],[[-.147,.458,.316],[.092,.381,.335]],[[-.117,.565,.317],[.141,.639,.297]],[[-.117,.565,.318],[-.062,.487,.297]]])beam('Charred uneven silhouettes in front of the fire',a,b,.034,.035,'wood',fuel);
 const glowStones=[[-.109,.124,.429,.162,-.07],[.031,.117,.472,.10,-.14],[-.278,.161,.310,.118,.0],[-.187,.152,.354,.105,.020],[.006,.137,.423,.173,-.1],[.144,.133,.378,.102,.03],[.206,.219,.289,.075,.04],[.219,.335,.280,.049,-.06],[-.246,.426,.292,.049,.16]];
 for(const [x,y,z,w,a] of glowStones){
  const k=blob('Scorch-softened stone in the orange reflection',x,z,w,.103,.013,a,['#7d4b28','#a46736','#c08243','#d39752'],y);
  k.castShadow=false;
 }
 for(const o of [...root.children])if(!startFire.has(o))mainStructure.add(o);
 // Low broad reflected highlight nearest the hearth opening, with irregular chipped edge.
 {
   const A=[[-.246,-.138],[-.092,-.167],[.121,-.154],[.237,-.091],[.257,.039],[.113,.092],[-.127,.081],[-.226,.021]];
   const B=loft('Low spread of forge-colored light on the stone sill',[[0,lift(A,.97,.96)],[.026,A],[.043,lift(A,.91,.88)]],
     ['#67553e','#996a47','#b88659'],'stone',mainStructure,55);
   B.position.set(.008,.168,.454); B.castShadow=false;
 }
 // Dark low tool/slag bucket, two side handles, and the slender tong silhouette beside the fire.
 const bucket=group('Small faceted dark bucket by the left jamb',root,-.355,.091,.221);
 bucket.rotation.y=.047;bucket.scale.set(1.27,1.27,1.20);
 const n=detail?8:6,a=oct(.340,.306,.069);
 loft('Bucket bottom',[[0,lift(a,.81,.81)],[.032,lift(a,.86,.86)],[.061,lift(a,.81,.81)]],dark,'iron',bucket,25);
 {
  const p=[],c=[],C0=dark.map(C),rows=[[.158,.025],[.188,.184],[.195,.220],[.168,.221],[.163,.179],[.137,.046]];
  const vs=rows.map(([r,y],k)=>(detail?oct(r*2,r*1.8,r*.41):XZ(r,n,.23,.91)).map(([x,z],i)=>[x,y+.014*(rand(i*13)-.5),z]));
  const put=(j,i)=>{p.push(...vs[j][i]);const z=C0[[0,1,2,2,1,0][j]],s=.87+.19*rand(i*19+j*.21);c.push(z.r*s,z.g*s,z.b*s);};
  for(let j=0;j<vs.length;j++)for(let i=0;i<n;i++){
   const k=(j+1)%vs.length,l=(i+1)%n;
   put(j,i);put(k,i);put(k,l);put(j,i);put(k,l);put(j,l);
  }make('Hollow dark tool bucket with recessed floor',p,c,'iron',bucket);
 }
 block('Uneven battered bright lip on small tool bin',.337,.061,.068,-.008,.194,.146,'iron',['#343d3b','#4f5f5e','#75817b'],.012,bucket,0,0,.025);
 for(const [a,b] of [
    [[-.086,.058,.018],[.061,.368,-.091]],[[.002,.085,-.038],[.129,.371,-.125]]
 ])beam('Two dark handle bars in the bucket',a,b,.051,.043,'iron',dark,bucket);
 beam('Reddish worn grip peeking left of the opening',[-.350,.349,.164],[-.312,.666,.182],.044,.049,'wood',['#3b2522','#603932','#744c46']);
 // Restrained repeated fasteners, seam wear, and a rough shallow bracket attached at the eave.
 if(detail){
  for(let i=0;i<14;i++){
   const x=(rand(32*i)-.5)*1.06,z=.48+rand(66*i)*.64;
   if((x>-.46&&z>.885)||z<.60)continue;
   const y=.090+.025*rand(i*21),s=.019+.036*rand(i*14.4);
   blob('Irregular dust/stone chip at porch edge',x,z,s*1.16,s,.011,rand(i+12)*2,slab,y);
  }
 }

 const assembly=new T.Group();assembly.name='Ground-centered tile space';
 for(const o of [...root.children])assembly.add(o);
 root.add(assembly);assembly.scale.set(.799,1.028,.785);assembly.position.set(-.087,0,.059);
 root.updateMatrixWorld(true);
 const bakeInv=root.matrixWorld.clone().invert(), bakeP=V(), source=V();
 mainStructure.getWorldPosition(source);mainStructure.localToWorld(source.set(-.005,.443,.328));source.applyMatrix4(bakeInv);
 for(const [o,key] of parts){
   if(key!=='stone'&&key!=='soil'&&key!=='wood')continue;
   const p=o.geometry.attributes.position,c=o.geometry.attributes.color, heat=o.geometry.attributes.smeltBounce, nm=new T.Matrix4().multiplyMatrices(bakeInv,o.matrixWorld);
   for(let i=0;i<p.count;i++){
     bakeP.fromBufferAttribute(p,i).applyMatrix4(nm);
     const diff=bakeP.clone().sub(source),dist=Math.hypot(diff.x*1.34,diff.y*.88,diff.z*1.4);
     let b=(1-smooth(.073,.526,dist))*smooth(-.228,-.121,diff.z)*.88;
     b*=key==='wood'?.67:1.0;
     const r=c.getX(i),g=c.getY(i),bl=c.getZ(i);
     const soot=key==='stone'?(1-smooth(.092,.292,Math.hypot(diff.x*1.42,diff.y-.227,diff.z*1.86)))*smooth(.044,.202,diff.y)*.37:0;
     c.setXYZ(i,r*(1-soot)+b*.159,g*(1-soot)+b*.073,bl*(1-b*.48-soot)+b*.018);
     heat.setX(i,b*.83);
   }
 }
 if(batch){
  const inv=root.matrixWorld.clone().invert(),matrix=new T.Matrix4(),nm=new T.Matrix3(),w=V(),N=V(),store=new Map();
  for(const [o,key] of parts){
   if(!store.has(key))store.set(key,{p:[],n:[],c:[],f:[],h:[],parts:[]});
   const d=store.get(key),p=o.geometry.attributes.position,n=o.geometry.attributes.normal,c=o.geometry.attributes.color,f=o.geometry.attributes.finishPoint;
   matrix.multiplyMatrices(inv,o.matrixWorld);nm.getNormalMatrix(matrix);
   for(let i=0;i<p.count;i++){
    w.fromBufferAttribute(f,i).toArray(d.f,d.f.length);w.fromBufferAttribute(p,i).applyMatrix4(matrix).toArray(d.p,d.p.length);
    N.fromBufferAttribute(n,i).applyNormalMatrix(nm).toArray(d.n,d.n.length);d.c.push(c.getX(i),c.getY(i),c.getZ(i));d.h.push(o.geometry.attributes.smeltBounce.getX(i));
   }
   d.parts.push(o.name);o.geometry.dispose();
  }
  root.clear();
  for(const [key,d] of store){const m0=make(key+' · Blacksmith 6 material batch',d.p,d.c,key,root,d.n,d.f); m0.userData.partNames=d.parts;m0.geometry.attributes.smeltBounce.array.set(d.h);if(key==='heat')m0.castShadow=false;}
  templates.set(detail,root);
 }
 return batch?root.clone():root;
}
export function instanceBlacksmith6(T,placements,{detail=true}={}){
 if(!Array.isArray(placements)||placements.some(x=>!x?.isMatrix4))throw new TypeError('Expected THREE.Matrix4 tile placements');
 const g=new T.Group();g.name='Blacksmith 6 · instanced tile placements';if(!placements.length)return g;
 const template=createBlacksmith6(T,{detail}),M=new T.Matrix4();template.updateMatrixWorld(true);
 for(const src of template.children){
  const o=new T.InstancedMesh(src.geometry,src.material,placements.length);o.name=src.name;o.castShadow=src.castShadow;o.receiveShadow=src.receiveShadow;
  placements.forEach((m,i)=>o.setMatrixAt(i,M.multiplyMatrices(m,src.matrixWorld)));o.instanceMatrix.needsUpdate=true;
  o.computeBoundingSphere();o.computeBoundingBox();g.add(o);
 }
 return g;
}
