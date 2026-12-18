// War Base Lab original procedural Hero Hall 7. No external assets.
export const heroHall7Spec=Object.freeze({id:'hero-hall-7',level:7,townHall:13,footprint:Object.freeze([4,4]),origin:Object.freeze([0,0,0]),front:'+Z',unitsPerTile:1,state:'idle'});
const shared=new WeakMap();
function getCache(T) {
 if(shared.has(T))return shared.get(T);
 const mat=(roughness,metalness=0)=>new T.MeshStandardMaterial({vertexColors:true,roughness,metalness});
 const m={stone:mat(.94),wood:mat(.94),roof:mat(.91),gold:mat(.46,.125),iron:mat(.84,.17),red:mat(.89),lapis:mat(.72,.11),paper:mat(.96)};
 for(const [k,M] of Object.entries(m)){
  M.customProgramCacheKey=()=>`hero-hall-7-art-${k}`;
  M.onBeforeCompile=(p)=>{
   p.vertexShader=p.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 finishPoint; varying vec3 fpos;').replace('#include <begin_vertex>','#include <begin_vertex>\nfpos=finishPoint;');
   p.fragmentShader=p.fragmentShader.replace('#include <common>',`#include <common>
    varying vec3 fpos;
    float hashH(vec3 a){return fract(sin(dot(a,vec3(43.9,79.21,56.7)))*43758.5453);}
    float hnoise(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);
      return mix(mix(mix(hashH(i),hashH(i+vec3(1,0,0)),f.x),mix(hashH(i+vec3(0,1,0)),hashH(i+vec3(1,1,0)),f.x),f.y),
       mix(mix(hashH(i+vec3(0,0,1)),hashH(i+vec3(1,0,1)),f.x),mix(hashH(i+vec3(0,1,1)),hashH(i+vec3(1,1,1)),f.x),f.y),f.z);}
   `).replace('#include <color_fragment>',`#include <color_fragment>
     vec3 grain=fpos*${k==='roof'?'vec3(13.,41.,66.)':k==='wood'?'vec3(54.,8.,48.)':k==='red'?'vec3(38.,31.,21.)':'vec3(43.,45.,48.)'};
     float bake=hnoise(fpos*vec3(8.,12.,9.))-.50;
     float brush=(hnoise(grain)-.5)*(1.-clamp(length(fwidth(grain))*.32,0.,.97));
     diffuseColor.rgb*=1.+bake*${k==='wood'||k==='roof'?'.38':'.28'}+brush*${k==='wood'||k==='roof'?'.42':'.17'};
   `).replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
     roughnessFactor=clamp(roughnessFactor+bake*.19+brush*.12,.44,.99);
   `);
   if(k==='roof')p.fragmentShader=p.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
     vec3 longitudinal=vec3(fpos.x*5.7,fpos.y*29.,fpos.z*112.8);
     float grainSplit=hnoise(longitudinal+vec3(0.,hnoise(fpos*21.)*.18,0.));
     float wide=hnoise(vec3(fpos.x*7.8,fpos.y*13.,fpos.z*19.));
     float chip=smoothstep(.69,.91,grainSplit)*(1.-clamp(length(fwidth(longitudinal))*.3,0.,.93));
     diffuseColor.rgb*=vec3(1.013,1.021,1.038)*(.901+.206*wide-chip*.093);
   `);
   if(k==='gold')p.fragmentShader=p.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
     float burnish=smoothstep(.57,.82,hnoise(vec3(fpos.x*19.,fpos.y*23.,fpos.z*39.)));
     diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.10,1.079,1.025),burnish*.41);
   `);
  };
 }
 const cache={m,templates:new Map()};shared.set(T,cache);return cache;
}
export function createHeroHall7(T,{detail=true,batch=true}={}){
 const {m,templates}=getCache(T);if(batch&&templates.has(detail)) return templates.get(detail).clone();
 const root=new T.Group();root.name='Hero Hall · Level 7';root.userData={...heroHall7Spec};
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
   if(key==='iron'&&(name.includes('band')||name.includes('loop'))){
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
  const lighter=!detail&&(key==='wood'||key==='stone'||key==='iron')||/Rear irregular|Gable infill|Dark structural strip|under the hand-set|Endgrain strip|Flat timber runner|seam in weathered|Uneven book-page/.test(name);
  const r=loft(name,!lighter
    ?[[0,lift(A,(w-b*2)/w,(d-b*2)/d)],[b,A],[h-b,A],[h,lift(A,(w-b*2)/w,(d-b*2)/d)]]
    :[[0,A],[h-b,A],[h,lift(A,(w-b*2)/w,(d-b*2)/d)]],
    lighter&&colors.length===4?[colors[0],colors[2],colors[3]]:colors,
    key,parent,x*18+z*27+y*83);
  r.position.set(x,y,z);r.rotation.set(rx,ry,rz);return r;
 }
 const XZ=(r,n,rot=0,s=1)=>Array.from({length:n},(_,i)=>[r*Math.cos(i/n*Math.PI*2+rot),r*s*Math.sin(i/n*Math.PI*2+rot)]);
 function puck(name,r,h,x,y,z,key,colors,P=root,n=detail?14:10){
  const mini=!detail&&r<.155;const a=XZ(r,mini?Math.min(n,8):n,.09);
  const rings=mini?[[0,lift(a,.94,.94)],[h*.68,a],[h,lift(a,.87,.87)]]
    :[[0,lift(a,.86,.86)],[h*.22,a],[h*.76,lift(a,.98,.98)],[h,lift(a,.86,.86)]];
  const b=loft(name,rings,colors,key,P,x*5+y*14+z*33);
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



 // All measures are in planner tiles. The sign and stair are included in the 4×4 occupancy.
 const slate=['#1e2430','#323f4d','#4a5867','#616e7c'], stone=['#4d423e','#6c5e57','#88776d','#a08d80'],
 warm=['#625450','#857168','#a59083','#b9a496'], chimney=['#66554f','#8c7469','#b0998d','#d1b8aa'],
 maroon=['#47232a','#5d2d33','#75373f','#904751'], wine=['#42242b','#553039','#6b3741','#814650'],
 ridge=['#302330','#493040','#5e3c49','#754e5b'], red=['#702533','#8d3043','#ab3e54','#c14961'],
 gold=['#6e4010','#ba7824','#eeaf3b','#ffcf52'], iron=['#243449','#384c64','#516c88','#7797b2'],
 oak=['#4d2618','#754020','#99532a','#b37543'], walnut=['#372119','#503025','#704738','#8b5140'],
 purp=['#241551','#38237b','#5732a2','#9a56d9'], indigo=['#0a1031','#1b215d','#323783','#5254a0'],
 linen=['#726c54','#9c9376','#bdb498','#e5d4a9'];
 const yRoof=2.953,yEave=1.597,xRoof=1.396,zFront=1.075,zRear=-1.418,bodyZ=.850;
 const foundation=[[-1.823,-1.569],[-1.185,-1.659],[.987,-1.581],[1.677,-1.257],[1.876,-.54],[1.869,.653],[1.536,1.297],[.812,1.303],[.519,1.099],[-.636,1.111],[-.849,1.595],[-1.602,1.199],[-1.806,.414],[-1.876,-.872]];
 loft('Low broken-edged slate foundation with sealed underside',[[.004,lift(foundation,.97,.985)],[.074,foundation],[.179,lift(foundation,1,.995)],[.227,lift(foundation,.977,.964)]],slate,'stone',root,7);
 function flag(name,x,z,w,d,h,angle,pal=slate,y=.136){
  const p=group(name,root,x,y,z);p.rotation.y=angle;
  const A=oct(w,d,Math.min(w,d)*.18).map(([x,z],i)=>[x*(.88+.26*rand(i*11+w*49)),z*(.88+.23*rand(i*57+d*39))]);
  return loft(name,[[0,lift(A,.893,.9)],[h*.37,A],[h*.82,A],[h,lift(A,.91,.94).map((v,i)=>[...v,.014*(rand(i*9+y)-.52)])]],pal,'stone',p,x*53+z*32);
 }
 for(const [i,x,z,w,d,a] of [[0,-1.48,-1.04,.512,.55,.03],[1,-1.468,-.538,.491,.533,.17],[2,-1.51,.103,.449,.47,-.18],
  [3,-1.446,.751,.516,.509,.071],[4,-1.159,1.246,.517,.458,-.064],[5,-.717,1.430,.467,.432,.16],
  [6,-.843,1.434,.359,.374,-.224],[7,.931,1.089,.455,.501,.12],[8,1.421,.868,.529,.517,-.045],[9,1.655,.263,.461,.553,.20],
  [10,1.570,-.465,.473,.549,-.101],[11,1.371,-1.04,.518,.47,.133]]){
   flag('Separate weathered foundation flag '+i,x,z,w,d,.096+.023*rand(i*45),a,i%3?slate:['#293642','#414e5c','#596674','#727c88']);
 }
 if(detail){
  const grout=['#232633','#303745','#414c5b'];
  for(const [i,x,z,len,a] of [[0,-1.640,.487,.218,.22],[1,-1.322,1.286,.206,-.68],[2,-.977,1.507,.197,-.47],
    [3,1.352,.812,.222,1.01],[4,1.655,.487,.262,1.19],[5,.841,-1.222,.190,.84]]){
   const q=group('Short uneven cracks on border slate',root,x,.221,z);q.rotation.y=a;
   const C0=[[-.014,-len*.50],[.012,-len*.44],[.019,-.042],[.011,.012],[.022,len*.38],[.008,len*.50],
    [-.001,.113],[-.013,.051],[-.010,-.038]];
   loft('Recessed-tone seam in weathered paving',[[0,lift(C0,.95,.96)],[.013,C0],[.019,lift(C0,.876,.904)]],grout,'stone',q,i*37);
  }
 }
 // Both slopes and both gables are continuous volumes. No one-sided planes.
 const outline=[[-1.12,.199],[1.105,.199],[1.111,1.623],[.011,2.779],[-1.12,1.617]];
 slabXY('Closed masonry and timber gable body',outline,1.844,0,0,-.364,'stone',stone,root,.041);
 const leftZ=[-1.12,-.739,-.371,.069,.475,.758];
 for(const side of [-1,1])for(let i=0;i<4;i++)for(let j=0;j<leftZ.length;j+=side>0&&!detail?2:1){
  const z=leftZ[j]-(j>=4?.092:.0)+(rand(i*43+j*8)-.5)*.127+(i%2?.059:-.041);
  const y=.239+i*.328+.039*(rand(j*27+i*51)-.50);
  let x=side*(1.075+.016*rand(i*34+j));
  const A=i%4===2&&j%3!==1?warm:j%4===3?['#493f3a','#66574e','#897769','#a38d7e']:stone;
  block('Irregular long side masonry course',.224,.301+.042*rand(i*21+j),.354+.056*rand(i*5+j*72)+(side>0&&!detail?.365:0),x,y,z+(side>0&&!detail?.163:0),'stone',A,.037,root,0,.034*(rand(j*88+i)-.5),.047*(rand(j*16+i)-.5));
 }
 for(const side of [-1,1])for(let i=0;i<5;i++){
  const x=side*(.861+.065*rand(i*31+side*27)),y=.227+i*.280+.028*(rand(i*31+3)-.5);
  block('Heavy individual facade stone course', .433+.061*rand(i*47+side*.9),.257+.055*rand(side*6+i*59),.271+.044*rand(i*73+side),x,y,.590+.037*(rand(i*63+side)-.5),'stone',side>0?i%3===1?chimney:warm:i%3===1?warm:stone,.047,root,.039*(rand(i*22)-.5),0,.066*(rand(i*43+side)-.5));
 }
 for(let row=0;row<4;row++)for(let i=0;i<5;i+=detail?1:2){
  const x=-.86+i*.43+(row%2?.049:-.041)+(!detail&&i<4?.196:0);
  block('Rear irregular stone facing',.412+.026*rand(row*77+i)+(!detail&&i<4?.387:0),.259+.016*rand(row*73+i),.184,x,.229+row*.281,-1.273,'stone',row%2?stone:warm,.038);
 }
 for(const [z,back] of [[.616,false],[-1.307,true]]){
  for(let j=0;j<8;j++){
   const x=-1.037+.259*j;
   const h=(1.0-Math.abs(x)/1.15)*1.32-.07;
   if(h<.03)continue;
   block('Gable infill, upright end-grain boards',.245,h,.119,x,1.455,z,'wood',back?walnut:j%3===1?oak:walnut,.018);
  }
  for(const side of [-1,1])beam('Heavy raked timber gable edge',[0,2.866,z+.014],[side*1.282,1.511,z+.016],.137,.144,'wood',walnut);
 }
 // The six panels and displaced overlaid slats on the visible roof are made as physical joined planks.
 for(const side of [-1,1]){
  const W=side<0?1:0.845,L=zFront-zRear;
  const P=group(side<0?'Steep near burgundy roof slope':'Steep rear-facing burgundy roof slope',root,0,yRoof,(zFront+zRear)*.5);
  P.rotation.z=side<0?Math.atan2(yRoof-yEave,xRoof):-Math.atan2(yRoof-1.813,1.296);

  block('Closed dark wine-colored backing under the hand-set boards',1.923*W,.050,L-.147,side*(.970*W),-.139,-.011,'roof',
    ['#412026','#552a31','#65323a','#703941'],.016,P);
  const lane=[0,.155,.302,.478,.637,.815,1];
  for(let j=0;j<6;j++){
   const trimR=side<0?.087:.043; const z0=zRear+(L-trimR)*lane[j]-(zFront+zRear)*.5+.004*rand(j*61+side),z1=zRear+(L-trimR)*lane[j+1]-(zFront+zRear)*.5-.006+.009*rand(j*13);
   const length=([[.371,1.200,1.973],[.63,1.509,1.968],[.435,.982,1.971],[.805,1.529,1.981],[.555,1.366,1.982],[.962,1.525,1.965]][j]).map(a=>a*W);
   let start=0;
   for(let k=0;k<length.length;k++){
    const end=length[k]+(k<length.length-1?.165*(rand(j*33+k*13)-.5):.041*(rand(j*16)-.5));
    if(detail||k>0){
     const w=end-start-.007,sz=z1-z0;
     const x=side*(end+start)*.5;
     const A=oct(w,sz,.025).map(([x,z],i)=>[x*(1.0+.028*(rand(i*29+j*45+k)-.5)),z*(1.0+.033*(rand(i*31+k*42)-.5))]);
     const basePts=(M,N)=>lift(A,M,N,x,(z0+z1)/2).map(([x,z],i)=>[x+.014*(rand(j*45+k*31+i*57)-.5),z+.019*(rand(k*61+i*49)-.5)]);
     const rings=[[-.108,basePts(.982,.97)],[-.033,basePts(1,1)],
       [.019+rand(k*77+j*15)*.017,basePts(.987,.969).map((v,i)=>[...v,.019*(rand(j*15+k*35+i*37)-.5)])]];
     const far=side>0?['#4c272a','#613039','#7c3b44','#9b5057']:null;
     loft('Burgundy shingle-board with staggered join',rings,far??((j+k)%5===1?wine:(j===5?['#63323a','#703946','#814653','#a05c67']:maroon)),'roof',P,19+j*31+k*47);start=end;
    }
   }
  }
  // Shared axes: roof group local x runs along the pitch; its z axis runs along the gable ridge.
  for(const [x,z,w,d,h,a] of side<0?[[-1.214,-.961,1.242,.257,.066,-.008],[-1.455,.767,1.199,.293,.088,-.013],[-1.728,-.516,.497,.321,.076,.169],[-.851,.530,.48,.174,.057,-.042]]:
     (detail?[[.923,-.818,1.13,.252,.05,.031],[1.480,.796,.89,.233,.060,-.018]]:[[.923,-.818,1.08,.233,.05,.031]])){
    const tm=(side<0&&x< -1.60&&z<-.5)?['#4f2c35','#653c47','#7d4a55','#885462']:wine;
    block('Raised wine-colored repair plank',w,h,d,x,.019,z,'roof',tm,.025,P,0,0,a);
    if(detail&&side<0&&x<-1.6&&z<-.5)for(let i=0;i<3;i++){
     const D0=(i-1)*.072;
     beam('Dark split inside the worn patch board',[x-w*.384,.093,z+D0],[x+w*.272,.094,z+D0+.035],.009,.003,'roof',wine,P);
    }
  }
  if(side<0){
   const S=group('Thick three-point golden roof crown',P,-.936,.054,-.074);
   S.scale.set(.950,.978,.954);
   // Crown lies flush to the slope; +Z is toward the door end, +X is upslope.
   const shape=[[-.547,-.316],[-.537,.524],[-.476,.568],[-.347,.561],[-.309,.525],[-.295,.176],
   [-.238,.089],[-.128,.089],[-.078,.123],[-.075,.287],[-.020,.337],[.106,.324],[.148,.115],[.213,.071],
   [.289,.084],[.314,.259],[.351,.306],[.484,.297],[.524,.241],[.530,-.272],[.508,-.284],[.467,-.279],[.447,-.324],[.420,-.346],[-.465,-.354]];
   const orient=poly=>poly.map(([u,v])=>[v,u]);
   const crown=orient(shape);if(T.ShapeUtils.area(crown.map(([x,z])=>new T.Vector2(x,z)))<0)crown.reverse();
   loft('Dark brass seating directly beneath the crown',[[0,lift(crown,.83,.85)],[.027,lift(crown,.920,.93)],[.044,lift(crown,.93,.939)]],['#674018','#864d1a','#a26b24'],'gold',S,16);
   const plaque=loft('Raised cast gold three-tooth insignia',[[.016,lift(crown,.966,.974)],[.044,crown],[.136,lift(crown,.983,.962)],[.178,lift(crown,.928,.899).map((v,i)=>[...v,.013*(rand(i*20.3)-.5)])]],gold,'gold',S,22);
   {
    const G=plaque.geometry,A=G.attributes.position,K=G.attributes.color,N=G.attributes.normal;
    for(let j=0;j<K.count;j++){
     const x=A.getX(j),z=A.getZ(j),t=Math.max(0,N.getY(j)),Y=A.getY(j);
     const amber=(1.-t)*(.64+.21*rand(x*9+z*12));
     const glint=(1.-t)*Math.max(0,N.getX(j))*(.37+.12*rand(z*31+x*15));
     const cap=Y>.125&&x>.23?.059:0;
     K.setXYZ(j,K.getX(j)*(1.-amber+glint)+cap,K.getY(j)*(1.-amber*.88+glint*.92)+cap*.71,K.getZ(j)*(1.-amber*.85+glint*.90)+cap*.24);
    }
   }
   if(detail){
    const chip=[[.061,.426],[.116,.413],[.149,.402],[.125,.434],[.150,.454],[.088,.439]];
    loft('Tiny patinated edge break on the third crown tooth',[[.165,lift(chip,.941,.972)],
     [.179,chip],[.184,lift(chip,.94,.966)]],['#875019','#a96e25','#c48b35'],'gold',S,81);
   }
   for(const [j,z] of [[0,-.282],[1,.214]]){
    const A=[[-.090,-.231],[.008,-.239],[.027,-.186],[.014,.193],[-.026,.233],[-.102,.216],[-.114,-.176]];
    loft('Two unequal strokes under the crown',[[.001,lift(A,.96,.968,-.442,z)],[.044,lift(A,1,1,-.442,z)],[.096,lift(A,.91,.947,-.442,z)]],gold,'gold',S,53+j*19);
   }
  }
 }
 // The near and far ends resolve to continuous, weathered fascia with no disconnected board ends.
 for(const [z,end] of [[.994,1],[-1.391,-1]]){
  for(const [side,x,y] of [[-1,-1.387,1.612],[1,1.262,1.840]]){
   beam('Painted fascia tied to each visible gable edge',[0,2.938,z],[x,y,z-.014*end],.135,.100,'roof',
    side<0?['#3d2228','#573139','#713b46','#884957']:['#4d2728','#623334','#7c4145','#9e545a']);
   beam('Dark structural strip immediately behind fascia',[0,2.897,z-.075*end],[x*.975,y-.045,z-.073*end],.127,.147,'wood',walnut);
  }
 }
 block('Continuous dark bedding under the ridge sections',.207,.071,2.442,.003,2.901,-.169,'roof',ridge,.025);
 for(const [i,z,len] of [[0,-1.167,.509],[1,-.616,.574],[2,-.063,.501],[3,.452,.513],[4,.829,.239]]){
  const cap=oct(.283,len,.022).map(([x,z],j)=>[x*(.96+.10*rand(j*53+i*43)),z*(.969+.053*rand(j*31+i*31))]);
  loft('Broad notched charcoal-wine ridge cap '+i,[[2.926,lift(cap,.96,.983,0,z)],[2.970,lift(cap,1,1,0,z)],
   [3.012,lift(cap,.976,.982,.008,z)],[3.054,lift(cap,.811,.967,.011,z)]],ridge,'roof',root,54+i*67);
  if(detail)for(const [x,y] of [[-.101,3.026],[-.131,2.991]]){
   beam('Thin worn striation on ridge cap',[x,y,z-len*.456],[x+.004,y+.005,z+len*.440],.014,.021,'roof',
     ['#3d2934','#543944','#755462'],root);
  }
 }
 // Open chimney, individually irregular square rings and recessed inner throat.
 function rectRim(name,rows,pal,key,P,salt=0){
  const rr=rows.map(([w,d,b,y,off=0,dz=0])=>oct(w,d,b).map(([x,z],i)=>[x+off+.021*(rand(i*72.37+salt)-.5),y+.023*(rand(23.7*i+salt)-.5),z+dz+.018*(rand(i*56.71+salt)-.5)]));
  const colors=pal.map(C),p=[],c=[];
  const v=(j,i,s)=>{p.push(...rr[j][i]);const q=colors[Math.min(colors.length-1,j)];c.push(q.r*s,q.g*s,q.b*s);};
  for(let j=0;j<rr.length;j++)for(let i=0;i<8;i++){
   const k=(j+1)%rr.length,n=(i+1)%8,s=.90+.142*rand(salt+i*12+j*.3);
   v(j,i,s);v(k,i,s);v(k,n,s);v(j,i,s);v(k,n,s);v(j,n,s);
  }
  return make(name,p,c,key,P);
 }
 const ch=group('Tall masonry chimney and open throat',root,-.930,0,-1.338);ch.rotation.y=-.051;ch.scale.set(.880,1.144,.942);
 block('Chimney abuts left rear masonry',.400,2.488,.405,0,.217,0,'stone',['#3d3431','#58504b','#766a60'],.037,ch);
 rectRim('Open hollow square chimney top',[[.455,.461,.058,2.788],[.482,.484,.059,2.916],[.482,.472,.061,3.112],[.456,.451,.043,3.166],
 [.345,.328,.017,3.152],[.279,.274,.017,3.085],[.247,.241,.019,2.814]],
 ['#5f514b','#857166','#c8aa9e','#e1c5ba','#b49c90','#5d5049','#2e2827'],'stone',ch,12);
 block('Recessed stone floor beneath chimney throat',.289,.072,.272,0,2.755,0,'stone',['#1c191a','#2c2523','#3b322e'],.012,ch);
 for(let i=0;i<10;i++){
  const y=.245+i*.245+(rand(i*57)-.5)*.046,w=.414+.083*rand(i*71),d=.424+.072*rand(i*74),h=.226+.031*rand(i*36);
  const A=oct(w,d,.039).map(([x,z],j)=>[x*(.91+.144*rand(i*13+j*64))+.033*(rand(i*3)-.5),z*(.93+.11*rand(i*45+j*9))]);
  const sharp=.018+.010*rand(i*38);
  const p=i>7?chimney:i<5?['#31292b','#493e3c','#645552','#796660']:i%3===1?warm:stone;
  loft('Alternating hand-set chimney stone',
   [[y,lift(A,.94,.94)],[y+sharp,A],[y+h-sharp,lift(A,.989,1.018)],[y+h,lift(A,.926,.958).map((p,k)=>[...p,.020*(rand(k*18+i*62)-.5)])]],
   p,'stone',ch,74+i*91);
 }
 block('Projecting rough chimney shoulder',.505,.142,.497,-.032,2.073,.018,'stone',['#473c36','#716258','#998575','#a89486'],.032,ch,.046,-.023,.013);
 if(detail){
  const tie=[[-.067,-.073],[.034,-.085],[.071,-.017],[.055,.098],[-.013,.119],[-.067,.048]];
  for(const [x,y,z,a] of [[-.174,2.505,.223,-.15],[.161,2.318,.220,.226],[-.166,2.246,.232,-.06]]){
   const G=group('Small scuffed lip where chimney masonry courses meet',ch,x,y,z);G.rotation.z=a;
   slabXY('Worn projecting stone edge',tie,.045,0,0,0,'stone',
    ['#655650','#867268','#a98e82','#bca192'],G,.013);
  }
 }
 for(const [x,z,y] of [[-.173,-.163,3.121],[.153,-.154,3.118],[-.166,.173,3.122],[.154,.166,3.123]])
  block('Raised irregular stone lip corner',.128,.075,.129,x,y,z,'stone',chimney,.033,ch,.036*(rand(x*17)-.5),.03,.03);
 for(const o of ch.children){
  if(!o.isMesh)continue;
  const g=o.geometry,c=g.attributes.color,n=g.attributes.normal,pos=g.attributes.position;
  const N=V();
  for(let j=0;j<c.count;j++){
   N.fromBufferAttribute(n,j).applyQuaternion(o.quaternion);
   const y=pos.getY(j)+o.position.y,depth=Math.max(0,-N.x), lit=Math.max(0,N.z);
   const a=(1.-depth*(y>2.80?.27:.45))*(.971+lit*.131);
   c.setXYZ(j,c.getX(j)*a,c.getY(j)*a,c.getZ(j)*a);
  }
 }
 // Recessed double door with two pointed leaves and continuous enclosing brass.
 function strip(name,line,w,z,d,key,colors,P=root){
  for(let i=0;i<line.length-1;i++){
   const [[x,y],[a,b]]=line.slice(i,i+2);
   beam(name,[x,y,z],[a,b,z],w,d,key,colors,P);
  }
 }
 const D=group('Recessed gold-trimmed double door',root,-.167,.586,.654);
 D.scale.set(.999,.878,1.0);
 const portal=[[-.64,.001],[.64,.001],[.642,1.552],[.358,1.969],[0,2.188],[-.356,1.964],[-.643,1.568]];
 slabXY('Recessed dark reveal, enclosed opening',portal,.124,0,0,.007,'wood',['#211419','#2e171c','#47272d'],D,.028);
 for(const side of [-1,1]){
  let a=side*-1; const edge=portal.slice(3);
  const leaf=[[side*.018,.053],[side*.576,.053],[side*.579,1.545],[side*.361,1.883],[side*.022,2.119]];
  const woodpal=side<0?['#371f1a','#542823','#6c3330','#82403c']:['#341d1a','#4f2621','#68302a','#7e3c35'];
  slabXY('Pointed maroon door leaf',leaf,.071,0,0,.064,'roof',woodpal,D,.022);
  for(let j=0;j<4;j++){
    const x=side*(.102+j*.121),h=2.060-(Math.abs(x)-.103)*1.024;
    block('Inlaid tapered upright door stave',.105,h-.098,.044,x,.097,.103,'roof',j%2?woodpal:wine,.011,D);
  }
  strip('Exterior oak door trim',[[side*.646,.025],[side*.647,1.568],[side*.370,1.984],[0,2.193]],.115,.109,.094,'wood',walnut,D);
  strip('Narrow burnished gold door outline',[[side*.611,.028],[side*.609,1.568],[side*.339,1.967],[0,2.175]],.052,.169,.072,'gold',gold,D);
  strip('Fine inset brass edge beside seam',[[side*.031,.008],[side*.028,1.987],[side*.019,2.122]],.042,.144,.063,'gold',gold,D);
  strip('Worn tapered inner brass rail on each leaf',[[side*.545,.089],[side*.534,1.453],[side*.321,1.776],[side*.081,1.959]],.034,.151,.061,'gold',
    ['#765021','#a7762f','#cb9949','#ebbf64'],D);
  block('Heavy gold lower kick plate',.533,.093,.075,side*.318,.047,.159,'gold',gold,.016,D,0,0,.011*side);
  const H=group('Gold ring latch assembly',D,side*.245,.801+.023*side,.160);
  H.rotation.z=side*.047;
  const shield=[[-.097,.023],[-.082,.105],[-.005,.146],[.073,.119],[.101,.046],[.063,-.031],[-.073,-.029]];
  slabXY('Cast gold faceted latch escutcheon',shield,.065,0,0,.023,'gold',gold,H,.013);
  function ringZ(name,a,b,h,x,y,z,key,pal,P=root,n=detail?16:10){
   const g=group(name,P,x,y,z);g.rotation.x=Math.PI/2;
   ann(name,a,b,h,0,key,pal,g,n);return g;
  }
  puckZ('Worn pivot pin in dark backing recess',.049,.043,0,.061,.049,'iron',
   ['#2c251d','#584537','#786348'],H,detail?9:7);
  const knot=[[-.079,.016],[-.069,.071],[-.038,.103],[-.016,.096],[.009,.126],[.046,.125],[.062,.093],[.084,.077],
    [.087,.033],[.052,.016],[.035,.016],[.021,-.006],[-.008,-.020],[-.035,.008]];
  slabXY('Asymmetric raised ornamental latch crest',knot,.053,0,.047,.060,'gold',
    ['#734711','#a86e23','#dba246','#ffe083'],H,.011);
  if(detail){
    for(const [i,x,y] of [[0,-.056,.102],[1,.057,.104],[2,.021,.135]])
      puckZ('Unequal stamped point in crest',.022+.005*(i===2),.017,x,y,.110,'gold',gold,H,6);
  }
  const loop=ringZ('Hanging gold door loop',.103,.062,.042,0,-.031,.095,'gold',gold,H,detail?13:9);
  loop.scale.set(.90,1,1.136);loop.rotateOnWorldAxis(V(0,0,1),-.095*side);
  if(detail)for(const [i,t] of [[0,.096],[1,.282],[2,.514]])puckZ('Tiny brass kick plate stud',.017,.02,side*t,.085,.209,'gold',gold,D,6);
 }
 function puckZ(name,r,h,x,y,z,key,colors,P=root,n=detail?18:12){
  const g=puck(name,r,h,x,y,z,key,colors,P,n);g.rotation.x=Math.PI/2;return g;
 }
 function ringZ(name,a,b,h,x,y,z,key,pal,P=root,n=detail?18:12){
  const g=group(name,P,x,y,z);g.rotation.x=Math.PI/2;
  ann(name,a,b,h,0,key,pal,g,n);return g;
 }
 const startStair=new Set(root.children);
 // The real three-tread stair is one continuous carved solid, with an independent thin folded runner.
 const stair=[[.851,.117],[1.670,.117],[1.670,.287],[1.411,.287],[1.411,.447],[1.151,.447],
   [1.151,.610],[.863,.610]];
 const stairStone=slabXY('Solid individual stair tread stone',stair,1.247,0,0,0,'stone',warm,root,.023);
 stairStone.rotateOnWorldAxis(V(0,1,0),-Math.PI/2);
 for(const side of [-1,1]){
  const cheek=[[-.324,.047],[.332,.006],[.379,.059],[.346,.142],[.258,.206],[-.039,.481],
    [-.255,.507],[-.350,.449],[-.356,.248]];
  const P=group('Worn low stone cheek of front stair',root,side*.581,.130,1.371);P.rotation.y=side*.032;
  const rail=slabXY('Sloped stone stair cheek',cheek,.231,0,0,0,'stone',side>0?warm:['#6d5f57','#8e796f','#ac9486','#c4ac9e'],P,.032);
  rail.rotateOnWorldAxis(V(0,1,0),-Math.PI/2);
  const foot=[[-.141,.027],[.131,-.001],[.140,.067],[.113,.146],[.036,.153],[-.119,.141],[-.158,.093]];
  slabXY('Chipped cap at foot of stone stair cheek',foot,.104,0,.021,.372,'stone',warm,P,.017);
 }
 const carpet=[[.848,.630],[1.146,.633],[1.169,.605],[1.168,.468],[1.407,.469],[1.430,.436],[1.427,.311],
  [1.662,.310],[1.687,.281],[1.688,.078],[1.744,.057],[1.944,.050],[1.945,.027],[1.732,.034],[1.667,.057],
  [1.667,.277],[1.403,.278],[1.398,.437],[1.141,.437],[1.135,.608],[.852,.608]];
 const CAR=slabXY('Continuous deep-red folded runner over three stair treads',carpet,.874,.001,0,0,'red',red,root,.009);
 CAR.rotateOnWorldAxis(V(0,1,0),-Math.PI/2);
 {
  const G=CAR.geometry,c=G.attributes.color,n=G.attributes.normal,pos=G.attributes.position;
  const N=V(),q=CAR.quaternion;
  for(let i=0;i<c.count;i++){
    N.fromBufferAttribute(n,i).applyQuaternion(q);
    const a=Math.max(0,N.y)**2.35,b=1-a,k=.026*(rand(pos.getX(i)*25+pos.getY(i)*36)-.5);
    c.setXYZ(i,c.getX(i)*(.86+b*.04+a*.31)+a*.069+k,c.getY(i)*(.74+a*.88)+a*.020,c.getZ(i)*(.85+a*.62)+a*.025);
  }
 }
 const ST=group('Integrated entry stairs, settled into base');
 for(const o of [...root.children])if(!startStair.has(o)&&o!==ST)ST.add(o);
 ST.position.set(-.079,.005,-.144);ST.scale.set(.952,1,.905);
 // Circular crimson target and the little lodged fantasy prop. Purely decorative.
 const Tgt=group('Crimson and ivory gable target',root,-.103,2.655,.978);Tgt.rotation.set(.037,.061,.043);Tgt.scale.set(.976,1.034,1.0);
 puckZ('Wood backing spacer behind target',.390,.121,0,0,-.065,'wood',walnut,Tgt,detail?24:15);
 puckZ('Faceted red outer target plate',.405,.139,0,0,.021,'red',['#722a28','#a93c3f','#cf4e4d','#e2645d'],Tgt,detail?26:16);
 puckZ('Inset ivory target ring field',.291,.028,0,0,.150,'paper',['#968967','#c5b187','#decea5','#e9dcbb'],Tgt,detail?25:16);
 puckZ('Crimson inner target bullseye',.154,.029,0,0,.169,'red',['#4d1419','#8b2529','#ab3037','#c14348'],Tgt,detail?20:14);
 puckZ('Small shaded target center',.071,.022,0,0,.188,'red',['#451619','#591719','#782429','#932a2d'],Tgt,detail?14:10);
 beam('Decorative shaft lodged across target',[-.016,.005,.176],[.564,-.300,.367],.030,.031,'wood',oak,Tgt);
 slabXY('Paired green fletching at the target',[[.349,-.019],[.479,-.081],[.576,-.091],[.557,-.038],[.605,.025],[.510,.048],[.429,.026]],.039,0,-.217,.343,'stone',['#34421f','#4e652a','#659242','#90aa54'],Tgt,.014);
 // Closed barrel on a timber skid, set into the shade of the lower side eave.
 const B=group('Low iron-banded side barrel on timber skid',root,-1.159,.635,-.239);B.rotation.z=Math.PI/2;B.rotation.y=.118;B.scale.set(1.04,1.06,1.046);
 const dr=detail?14:12,ar=Array.from({length:dr},(_,i)=>{
  let a=i*2*Math.PI/dr;return [.437*Math.cos(a),.433*Math.sin(a)];});
 loft('Solid barrel core behind the staved side',[[0,lift(ar,.952,.958)],[.149,lift(ar,1.094,1.087)],[.482,lift(ar,1.062,1.054)],[.517,lift(ar,.929,.936)]],oak,'wood',B,11);
 for(let i=0;i<dr;i+=detail?1:2){
  const ang=2*Math.PI*i/dr;const b=group('One slightly displaced oak barrel stave',B,Math.cos(ang)*.430,.082,Math.sin(ang)*.430);
  b.rotation.y=-ang;block('Beveled oak stave', .034,.462,.151,-.013,0,0,'wood',i%3===1?walnut:oak,.016,b,.012,0,0);
 }
 for(const [y,r,h] of [[.071,.454,.084],[.392,.490,.183]]){
  ann('Blued iron barrel band',r,r-.060,h,y,'iron',
   ['#303a4a','#414e66','#596b8b','#7387a6'],B,dr);
  for(const a of detail?[.41,1.97,3.7,5.27]:[.41,3.7]){
   const Q=group('Small brass boss on round band',B,(r-.010)*Math.cos(a),y+h*.42,(r-.010)*Math.sin(a));
   Q.rotation.z=-Math.PI/2;Q.rotateOnWorldAxis(V(0,1,0),-a);
   puck('Hammered round barrel-band rivet',.044,.031,0,0,0,'gold',gold,Q,detail?9:7);
  }
 }
 ann('Thick warm end rim in front of the barrel',.434,.350,.117,.548,'wood',oak,B,detail?16:12);
 puck('Recessed dark timber head of barrel',.350,.035,0,.543,0,'wood',['#2b180f','#3c2618','#4f3424','#5a3e29'],B,detail?16:12);
 for(const [i,z] of [[0,-.199],[1,-.047],[2,.091],[3,.211]]){
  const w=2*Math.sqrt(Math.max(.01,.326*.326-z*z));
  block('Horizontal split across the recessed barrel head',w,.023,.124,0,.562,z,'wood',i%2?['#291b14','#39251b','#4e3120','#67462d']:['#322017','#422819','#4e2f20','#5f3c28'],.007,B);
 }
 for(const z of [-.485,.116])block('Flat timber runner beneath the barrel',.712,.118,.392,-1.398,.181,z,'wood',oak,.035,root,0,0,.02);
 if(detail){
  const n=detail?14:10;
  for(const [z,y,a] of [[.177,.588,.162],[-.162,.589,-.301],[.021,.587,.09]]){
    const G=group('Shallow irregular scoring on the barrel head',B,0,y,z);G.rotation.y=a;
    const A=[[-.159,-.004],[-.114,-.008],[.023,-.012],[.106,-.009],[.162,.003],[.090,.008],[-.094,.006]];
    loft('Dark hand-set barrel seam',[[.002,lift(A,.970,.94)],[.008,A],[.012,lift(A,.947,.963)]],
      ['#2d2119','#37261a','#3f2c1e'],'wood',G,43+z*67);
  }
 }
 for(const [i,z] of [[0,-.857],[1,.307]]){
   const a=[[-.292,0],[.256,0],[.289,.120],[.245,.278],[-.143,.942],[-.307,.878],[-.322,.302]];
   const P=group('Two stone buttress shoulders flanking the barrel',root,-1.214,.191,z);
   const Q=slabXY('Chipped projecting buttress stone',a,.295,0,0,0,'stone',i?warm:stone,P,.048);
   Q.rotation.z=-.113;
 }
 block('Weathered flat side skirting at the barrel plinth',.620,.095,.968,-1.401,.157,-.359,'wood',oak,.031,root,0,.019,.026);
 // Angular dark-blue ore group, entirely solid with individually painted facets.
 function rock(name,x,y,z,w,h,d,pal,P=root,turn=0){
  const A=oct(w,d,Math.min(w,d)*.24).map(([x,z],i)=>[x*(.85+.25*rand(i*17+y)),z*(.84+.25*rand(i*23+w))]);
  const g=group(name,P,x,y,z);g.rotation.set(.038,turn,-.055*rand(w*24+x));
  loft(name,[[0,lift(A,.68,.72)],[h*.35,A],[h*.75,lift(A,.81,.89,-w*.034,d*.12).map((p,i)=>[...p,(rand(i*17+26*w)-.5)*h*.26])],
   [h,lift(A,.287,.350,w*.17,-d*.115).map((p,i)=>[...p,(rand(i*53+d*37)-.5)*h*.26])]],pal,'lapis',g,34+w*37+z*25);
  return g;
 }
 rock('Tall angular deep-blue ore at left rear corner',-1.622,.283,-1.617,.467,.655,.383,indigo,root,.28);
 rock('Small split blue ore at the base',-1.742,.270,-1.276,.348,.386,.334,indigo,root,-.18);
 rock('Third offset blue ore facet',-1.462,.288,-1.413,.362,.397,.293,indigo,root,.75);
 // The display props in the exact level look: book, big blue fantasy blade and spear.
 const PB=group('Leather-bound book with purple cabochon',root,-1.638,.246,1.010);
 PB.rotation.set(-.153,-.491,.121);PB.scale.set(1.071,1.057,1.020);
 block('Closed stack of cream page edges',.450,.524,.181,0,.006,.0,'paper',linen,.031,PB);
 block('Brown leather front cover',.479,.551,.055,0,.002,.122,'wood',['#412417','#663b27','#805234','#996744'],.038,PB);
 block('Back cover wraps onto the dusty ground',.467,.545,.059,0,.008,-.109,'wood',walnut,.031,PB);
 block('Book spine',.082,.516,.223,-.235,.010,.002,'wood',['#4b2c21','#633926','#865333','#a96f47'],.025,PB);
 for(const [x,y,a] of [[-.197,.025,0],[.193,.024,1],[-.193,.476,2],[.196,.478,3]]){
   const F=[[-.049,.012],[.047,-.002],[.054,.036],[.011,.050],[-.019,.102],[-.057,.090]];
   const Q=group('Gold corner folding over leather binding',PB,x,y,.158);Q.rotation.z=a*Math.PI*.5;
   slabXY('Faceted gold corner protector',F,.049,0,0,0,'gold',['#735020','#9e702d','#d19b43','#e5b555'],Q,.011);
 }
 puckZ('Octagonal gold socket on the Book cover',.153,.052,0,.283,.160,'gold',gold,PB,8);
 puckZ('Purple octagonal center on leather cover',.122,.047,0,.284,.207,'lapis',['#35215b','#593299','#914cd3','#b060f2'],PB,8);
 if(detail)for(let i=0;i<6;i++)block('Uneven book-page ruled edge',.316+.014*rand(i*9),.006,.079,.015+.012*(rand(i*8)-.5),.516+i*.004,-.001,'paper',i%2?linen:chimney,.001,PB);
 const Sw=group('Blue fantasy blade on the front display',root,-1.123,.217,1.211);
 Sw.rotation.set(-.105,-.301,.065);Sw.scale.set(.854,.974,.965);
 slabXY('Solid blunt display blade with angular blue bevels',[[0,0],[.150,.163],[.130,.757],[.067,.822],[-.096,.813],[-.138,.685],[-.170,.139]],.122,0,0,0,'iron',
 ['#244563','#416888','#638cb0','#75a1c3'],Sw,.035);
 strip('Pale central facet of decorative blade',[[.006,.097],[.019,.727]],.038,.063,.030,'iron',['#4f81a8','#6b9bbd','#8db0cb'],Sw);
 slabXY('Rounded cast ornamental hilt',[[.246,-.041],[.201,-.092],[.054,-.082],[-.111,-.068],[-.244,-.026],[-.228,.032],[-.181,.070],[-.076,.043],[.119,.066],[.213,.066]],.158,0,.802,0,'gold',['#5f431c','#906332','#ae824b','#c99b59'],Sw,.032);
 beam('Short warm leather wrapped grip',[0,.82,0],[0,1.163,0],.093,.107,'wood',walnut,Sw);
 puck('Worn brass pommel',.104,.087,0,1.132,0,'gold',['#685022','#8c6739','#b78a53','#c69b65'],Sw,9);
 const Sp=group('Tall blue spear-shaped display prop',root,-.965,.210,1.352);
 Sp.rotation.set(-.131,-.133,.062);Sp.scale.set(.97,1.071,.97);
 beam('Orange wooden display shaft',[0,.025,0],[.012,1.317,0],.075,.075,'wood',['#6e381d','#995127','#bb723e','#ce9256'],Sp);
 puck('Blue collar under decorative finial',.075,.146,.012,1.261,0,'iron',iron,Sp,9);
 slabXY('Crisp faceted blue display finial',[[0,0],[.115,.119],[.034,.383],[-.054,.412],[-.104,.100]],.101,.014,1.385,0,'iron',
 ['#416987','#5a86a8','#84b4d5','#a4cbe5'],Sp,.027);
 // Free-standing wooden hanging plaque. Two genuine closed chain links per short strap.
 const Hs=group('Freestanding orange sign with two hanging links',root,1.503,.215,.852);
 Hs.rotation.y=-.742;Hs.scale.set(1.105,.951,1);
 block('Single square stone sign socket',.331,.208,.339,0,.001,0,'stone',warm,.041,Hs);
 block('Vertical sign timber',.179,1.002,.188,0,.172,0,'wood',oak,.026,Hs);
 block('Horizontal sign timber',.729,.146,.181,.286,1.110,0,'wood',['#603822','#8d512e','#b96e3d','#d58c57'],.028,Hs,0,0,-.009);
 const brace=[[-.024,-.029],[.084,-.011],[.223,.190],[.225,.251],[.148,.242],[.008,.117],[-.028,.057]];
 slabXY('Short wooden brace underneath the sign beam',brace,.146,.034,.916,.009,'wood',
   ['#5b321e','#8c4e2c','#a65f36','#bc784d'],Hs,.017);
 block('Blue square joinery cap around top of post',.244,.180,.243,-.007,1.094,0,'iron',iron,.036,Hs);
 block('Warm exposed end grain on sign timber',.135,.129,.034,-.006,1.120,.117,'wood',['#824b2d','#a65f37','#d18050','#e9a478'],.021,Hs);
 block('Pale warm inset on outward-facing end of sign cap',.026,.136,.137,-.119,1.118,.020,'wood',
   ['#814b2b','#a76137','#d38151','#e6a277'],.014,Hs);
 const plaque=group('Hanging wooden plaque and elixir-style purple relief',Hs,.466,.609,.017);plaque.scale.set(1.069,1.023,1);
 const sh=[[-.257,-.225],[.261,-.223],[.261,.141],[.237,.173],[-.243,.166],[-.262,.135]];
 slabXY('Rounded live-edge wood of hanging plaque',sh,.135,0,0,0,'wood',oak,plaque,.018);
 for(let i=0;i<3;i++)block('Endgrain strip on the hanging plaque',.484,.021,.037,0,-.141+i*.103,.067,'wood',i%2?walnut:oak,.009,plaque,0,0,.014*(i-1));
 const emblem=[[-.122,-.062],[-.149,-.020],[-.118,.049],[-.059,.090],[-.011,.121],[.009,.156],[.046,.142],[.056,.092],[.109,.058],[.139,-.032],[.092,-.085],[.028,-.099],[-.054,-.095]];
 const badge=group('Purple droplet relief seated on painted wood',plaque,-.006,.004,.087);badge.rotation.z=-.13;
 const drop=slabXY('Raised purple droplet badge on sign',emblem,.103,0,0,0,'lapis',
    ['#321967','#43268f','#6333b0','#8150d0'],badge,.029);
 if(detail){
  slabXY('Slanted reflected plane on purple droplet',[[.008,.118],[.035,.131],[.017,.071],[-.038,.037],[-.077,.022]],.018,0,0,.050,'lapis',
    ['#4e2b92','#683da8','#8051c9','#986be2'],badge,.005);
 }
 for(const x of [.264,.553]){
  block('Dark wrap over sign beam',.037,.193,.189,x,1.079,0,'iron',iron,.008,Hs,0,0,.023);
  for(let i=0;i<3;i++){
   const L=ringZ('Hanging blue-black chain link',.047,.025,.026,x+.008*Math.sin(i*2.4),1.027-i*.077,.026,'iron',iron,Hs,detail?10:8);
   L.scale.set(.85,1,1.22);L.rotateOnWorldAxis(V(0,1,0),i*Math.PI*.454);
  }
  block('Cast hanger tie into top of sign plaque',.057,.074,.064,x-.466,.149,0,'iron',iron,.014,plaque);
 }
 // Constrain the complete footprint without losing source-visible sign and stair clearances.
 const assembly=new T.Group();assembly.name='Hero Hall 7 tile-fit assembly';
 for(const o of [...root.children])assembly.add(o);
 root.add(assembly);assembly.scale.set(.873,1.0,.950);assembly.position.set(-.133,0,-.015);
 root.updateMatrixWorld(true);

 // Material-color occlusion for the mass below the near eaves and the chip faces near the foundation.
 // Baked onto original vertex colors, one pass; it introduces neither a texture nor another draw call.
 const shadeM=new T.Matrix4(),Ainv=assembly.matrixWorld.clone().invert(),q0=V();
 const fade=(a,b,x)=>{const t=T.MathUtils.clamp((x-a)/(b-a),0,1);return t*t*(3.-2.*t);};
 for(const [o,key] of parts){
  if(key!=='stone'&&key!=='wood')continue;
  if(/chimney|sign|book|Chimney|Sign|Book/.test(o.name))continue;
  shadeM.multiplyMatrices(Ainv,o.matrixWorld);
  const a=o.geometry.attributes.position,c=o.geometry.attributes.color;
  for(let i=0;i<a.count;i++){
   q0.fromBufferAttribute(a,i).applyMatrix4(shadeM);
   const {x,y,z}=q0;
   const under=(1.-fade(-1.29,-.66,x))*fade(.837,1.577,y)*(1.-fade(.67,.982,z));
   const barrel=(1.-fade(.192,.593,Math.hypot((x+1.248)*1.43,(z+.212)*1.32)))*(1.-fade(.170,.406,y));
   const warm=fade(.462,.996,x)*fade(.519,.895,z)*fade(.24,.79,y);
   const v=(1.-under*.247-barrel*.183);
   c.setXYZ(i,c.getX(i)*v+warm*.025,c.getY(i)*v+warm*.011,c.getZ(i)*v+warm*.004);
  }
 }
 function compact(g){
  const entries=Object.entries(g.attributes),data=entries.map(()=>[]),index=[],used=new Map(),p=g.attributes.position;
  for(let i=0;i<p.count;i++){
   const groups=entries.map(([,a])=>{const o=i*a.itemSize;const out=[];for(let j=0;j<a.itemSize;j++)out.push(a.array[o+j]);return out;});
   const signature=groups.map(v=>v.join(',')).join(';');
   let k=used.get(signature);
   if(k===undefined){k=used.size;used.set(signature,k);groups.forEach((a,j)=>data[j].push(...a));}
   index.push(k);
  }
  for(let i=0;i<entries.length;i++){
   const [name,a]=entries[i];g.setAttribute(name,new T.Float32BufferAttribute(data[i],a.itemSize,a.normalized));
  }
  g.setIndex(index);return g;
 }
 if(batch){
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
  for(const [key,d] of store){const m0=make(key+' · Hero Hall 7 material batch',d.p,d.c,key,root,d.n,d.f); m0.userData.partNames=d.parts;compact(m0.geometry);}
  templates.set(detail,root);
 }
 return batch?root.clone():root;
}
export function instanceHeroHall7(T,placements,{detail=true}={}){
 if(!Array.isArray(placements)||placements.some(x=>!x?.isMatrix4))throw new TypeError('Expected THREE.Matrix4 tile placements');
 const g=new T.Group();g.name='Hero Hall 7 · instanced tile placements';if(!placements.length)return g;
 g.userData={...heroHall7Spec,detail,instanced:true};
 const template=createHeroHall7(T,{detail}),M=new T.Matrix4();template.updateMatrixWorld(true);
 for(const src of template.children){
  const o=new T.InstancedMesh(src.geometry,src.material,placements.length);o.name=src.name;o.castShadow=src.castShadow;o.receiveShadow=src.receiveShadow;
  placements.forEach((m,i)=>o.setMatrixAt(i,M.multiplyMatrices(m,src.matrixWorld)));o.instanceMatrix.needsUpdate=true;
  o.computeBoundingSphere();o.computeBoundingBox();g.add(o);
 }
 return g;
}
