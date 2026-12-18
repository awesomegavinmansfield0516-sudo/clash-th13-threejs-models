// Workshop 5: entirely original procedural three.js scenery; no reference pixels in the model.
export const workshop5Spec=Object.freeze({id:'workshop-5',level:5,townHall:13,footprint:Object.freeze([4,4]),origin:Object.freeze([0,0,0]),front:'+Z',unitsPerTile:1,state:'idle'});
const shared=new WeakMap();
function getCache(T){
 if(shared.has(T))return shared.get(T);
 const mat=(roughness,metalness=0)=>new T.MeshStandardMaterial({vertexColors:true,roughness,metalness});
 const m={stone:mat(.94),wood:mat(.93),roof:mat(.92),iron:mat(.77,.17),gold:mat(.83,.09),rope:mat(.96),balloon:mat(.76,.015),paper:mat(.92),dust:mat(.98)};
 for(const [key,M] of Object.entries(m)){
  M.customProgramCacheKey=()=>`workshop5-vary-${key}`;
  M.onBeforeCompile=p=>{
   p.vertexShader=p.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 finishPoint; varying vec3 finishV;').replace('#include <begin_vertex>','#include <begin_vertex>\nfinishV=finishPoint;');
   p.fragmentShader=p.fragmentShader.replace('#include <common>',`#include <common>
     varying vec3 finishV;
     float wh(vec3 p){return fract(sin(dot(p,vec3(35.8,78.21,63.5)))*41258.61);}
     float wn(vec3 a){vec3 i=floor(a),f=fract(a);f=f*f*(3.0-2.0*f);
      return mix(mix(mix(wh(i),wh(i+vec3(1,0,0)),f.x),mix(wh(i+vec3(0,1,0)),wh(i+vec3(1,1,0)),f.x),f.y),
       mix(mix(wh(i+vec3(0,0,1)),wh(i+vec3(1,0,1)),f.x),mix(wh(i+vec3(0,1,1)),wh(i+vec3(1,1,1)),f.x),f.y),f.z);}`)
    .replace('#include <color_fragment>',`#include <color_fragment>
      vec3 paint=finishV*${key==='wood'?'vec3(48.,9.,40.)':key==='roof'?'vec3(30.,19.,11.)':key==='balloon'?'vec3(37.,35.,40.)':key==='paper'?'vec3(22.,34.,29.)':'vec3(41.,32.,37.)'};
      float roughMix=wn(finishV*vec3(9.,11.,8.))-.5;
      float grain=(wn(paint)-.5)*(1.-clamp(length(fwidth(paint))*.41,0.,.91));
      diffuseColor.rgb*=1.0+roughMix*${key==='balloon'?'.26':key==='paper'?'.13':key==='wood'?'.43':'.35'}+grain*${key==='wood'?'.48':key==='roof'?'.27':'.19'};`)
    .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
     roughnessFactor=clamp(roughnessFactor+roughMix*.22,.3,.995);`);
   if(key==='dust')p.fragmentShader=p.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
     float streak=wn(vec3(finishV.x*5.4,finishV.y*15.0,finishV.z*1.83));
     float warm=wn(finishV*vec3(5.3,15.0,6.4));
     float scatter=wn(finishV*vec3(30.0,22.0,37.0));
     float blur=smoothstep(.21,.78,streak*.54+warm*.46);
     float dirt=mix(.671,1.013,blur)+.055*(scatter-.5);
     float edge=smoothstep(.80,.97,max(abs(finishV.x),abs(finishV.z)));
     diffuseColor.rgb*=mix(dirt,1.095,edge)*vec3(1.021,.987,.940);
    `);
   if(key==='roof')p.fragmentShader=p.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
      diffuseColor.rgb*=vec3(1.051,.746,.750);
     `);
   if(key==='paper')p.fragmentShader=p.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
      float ink=smoothstep(.68,.87,diffuseColor.r)*smoothstep(.70,.82,diffuseColor.g);
      totalEmissiveRadiance+=vec3(.18,.17,.22)*ink;`);
   if(key==='balloon')p.fragmentShader=p.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
     float subsurface=smoothstep(-.25,.25,finishV.y);
     totalEmissiveRadiance+=vec3(.083,.011,.002)*subsurface*(.65+.42*wn(19.*finishV));`);
  };
 }
 const v={m,templates:new Map()};shared.set(T,v);return v;
}
export function createWorkshop5(T,{detail=true,batch=true}={}){
 const {m,templates}=getCache(T);if(batch&&templates.has(detail)) return templates.get(detail).clone();
 const root=new T.Group();root.name='Workshop · Level 5';root.userData={...workshop5Spec};
 const parts=[],C=h=>new T.Color(h),V=(...x)=>new T.Vector3(...x);
 const rand=x=>{const f=Math.sin(5.17+57.293*x)*45531.98;return f-Math.floor(f);};
 const group=(name,parent=root,x=0,y=0,z=0)=>{const n=new T.Group();n.name=name;n.position.set(x,y,z);parent.add(n);return n;};
 const oct=(w,d,q=Math.min(w,d)*.12)=>[[-w/2+q,-d/2],[w/2-q,-d/2],[w/2,-d/2+q],[w/2,d/2-q],[w/2-q,d/2],[-w/2+q,d/2],[-w/2,d/2-q],[-w/2,-d/2+q]];
 const lift=(shape,mx,mz,dx=0,dz=0)=>shape.map(([x,z,dy])=>dy===undefined?[x*mx+dx,z*mz+dz]:[x*mx+dx,z*mz+dz,dy]);
 function make(name,p,c,key,parent=root,n=null,finish=p){
  const g=new T.BufferGeometry(),a=(k,v)=>g.setAttribute(k,new T.Float32BufferAttribute(v,3));a('position',p);a('color',c);
  if(name.includes('Square oak boom') && finish===p){
   finish=[];for(let i=0;i<p.length;i+=3)finish.push(p[i],p[i+2],p[i+1]);
  }
  a('finishPoint',finish);
  if(n)a('normal',n);else{
   g.computeVertexNormals();
   // Use crease-aware corner normals on cast gold, stone and rounded fittings.
   // Interior planes and sharp cut corners stay angular.
   if(key==='balloon'||key==='iron'){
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

 const stone=['#514C43','#77756A','#99978B','#B0AD9C'];
 const pale=['#7B7467','#A29A8C','#BBB3A6','#C9C1B5'];
 const wood=['#432D1C','#634824','#826332','#9B7442','#AF8A55'];
 const warm=['#5E3C22','#876039','#A57D4D','#C29861','#D4AD76'];
 const straw=['#82601D','#A78335','#CCA853','#E9C980','#F3D685'];
 const black=['#161C23','#2B333C','#3D4650','#565D66'];
 const trim=['#7A4D16','#A47225','#BF8D32','#D7AA4A','#E5BB5E'];
 const red=['#8B281D','#BA3F28','#DC5335','#E56549','#F07654'];
 const cobalt=['#2420A0','#382BC3','#5942E8','#7769FB'];
 const silver=['#444851','#5C6068','#797E86','#999AA0'];
 const home=group('Closed timber crane-house with coral roof',root,-1.605,0,-.967);
 const B=oct(1.075,1.099,.101);
 loft('Stone sill beneath the timber building',[[.013,lift(B,.92,.93)],[.041,B],[.096,lift(B,.96,.97)],[.116,lift(B,.89,.88)]],
  ['#78746B','#A29A8B','#B4AB9E','#C2B7A3'],'stone',home,9);
 // Closed frame and rear. The front entrance is a real recess, not a painted black square.
 for(const [x,z] of [[-.436,-.422],[.431,-.425],[-.434,.421],[.429,.424]]){
  const upright=block('Square rough-cut oak corner post',.154,1.118,.159,x,.09,z,'wood',['#4E3622','#6B4E2F','#927245','#AD8958','#BC9869'],.024,home,.011*Math.sign(z),0,-.018*Math.sign(x));
  upright.rotation.z+=.015*Math.sign(x);
 }
 block('Structural dark skin behind the continuous rear boards',.760,1.112,.084,0,.104,-.414,'wood',
   ['#3C2C1F','#51412B','#635137','#7A6343'],.019,home);
 for(let i=0;i<5;i++){
  const x=(i-2)*.157;
  block('Separate grained rear wall board, fitted between the corner studs',.158,
    1.080+.034*rand(i+27),.084,x,.115,-.450,'wood',
    i%2?['#47331E','#5F4B33','#766046','#98794D']:['#423321','#5D4B33','#726347','#8E784E'],
    .013,home,0,.010*Math.sin(i*2),.012*Math.sin(i*3));
 }
 block('Thin weathered rail on the back of the shed',.764,.067,.095,0,.394,-.465,'wood',
   ['#493521','#694E32','#81613D','#987552'],.011,home,0,.0022,.004);

 block('Shadowed interior partition far back in the recess',.791,1.103,.106,0,.109,-.204,'wood',['#251B12','#3D2A19','#523721','#6B4930'],.021,home);
 for(let i=0;i<5;i++){
  const z=-.316+i*.169;
  block('Weathered infill plank on the left',.102,1.058+(.012*(i%2)),.177,-.403,.115,z,'wood',['#423A2B','#5B5143','#786C58','#8D806A'],.017,home);
  block('Dark inset timber planking on the right',.102,1.083,.174,.402,.114,z,'wood',wood,.016,home,.003*Math.sin(i*6));
 }
 block('Lintel above the sheltered doorway',.758,.171,.144,0,1.026,.418,'wood',wood,.024,home);
 block('Low threshold of the timber entrance',.700,.075,.316,-.021,.106,.274,'stone',stone,.015,home);
 const window=group('Dark side window, framed in worn gray timber',home,-.466,.838,.093);
 window.rotation.y=-Math.PI*.5;
 block('Pale gray-green wall inset around the window',.445,.753,.066,0,-.259,-.013,'stone',['#4E5652','#696F67','#80857B','#8C8E82'],.025,window);
 block('Deep, dark opening under lintel',.220,.221,.072,.016,.026,.024,'iron',['#212527','#2B2926','#3E3D39'],.018,window);
 for(let i of [-1,1])block('Side of the weathered window frame',.058,.226,.074,i*.137,.007,.030,'wood',
 ['#5F5B4E','#7E7663','#979480','#AAA38F'],.011,window);
 block('Pale sloping sill below window',.302,.048,.082,.011,.013,.074,'stone',stone,.012,window);
 // Low-pitched coral plank canopy, with the nearly planar face visible in the reference.
 const roof=group('Broad low-pitched coral plank canopy on the crane house',home,.008,1.281,-.019);
 roof.rotation.set(.039,-.010,.020);
 block('Dark red timber underlay visible only in the plank cuts',1.194,.042,1.163,0,-.035,0,'roof',
   ['#7B2B21','#9E382B','#B03E2B'],.009,roof);
 const nRoof=detail?7:6;
 for(let i=0;i<nRoof;i++){
   const x=(i/(nRoof-1)-.5)*1.076,salt=(i+1)*12.79;
   const len=1.167+.137*(rand(salt)-.5),wide=1.076/(nRoof-1)+.006;
   const P=oct(wide,len,.030).map(([x,z],k)=>[x+(rand(salt+k*.51)-.5)*.018,z+(rand(salt+k*1.91)-.5)*.029]);
   const o=loft('Single hard-edged vermilion board with a chipped end',[
    [-.077,lift(P,.904,.955)],[-.033,P],[.056,lift(P,.995,.989)], [.080,lift(P,.921,.979)]],
     ['#8F2C1E','#BF3A24','#DF482D','#F85F41'],'roof',roof,salt);
   o.position.set(x,.001*Math.sin(i),.009*Math.cos(i*1.8));
   if(detail&&i%2===0){
    const length=.26+.26*rand(salt+10);
    block('A split red-grain mark within the canopy board',.009,.006,length,x+.026,.077,.232-.178*rand(salt+5),
     'roof',['#AC402D','#C84B35','#D15440'],.002,roof,0,0,.0045*i);
   }
 }
 for(const [x,z] of [[-.379,.363],[-.349,-.370],[.361,.345],[.365,-.328]]){
  const C=group('Charcoal screw head in the roof',roof,x,.086,z);
  puck('Beveled black fastening disc',.064,.031,0,0,0,'iron',black,C,detail?11:8);
 }
 // Vertical turntable and large decorative nonfunctional crane assembled on the roof.
 const swivel=group('Dark iron crane foot and round collar',home,.478,1.385,-.432);
 const H=detail?13:10;
 puck('Dark faceted foot seated on the ridge',.317,.140,0,-.098,0,'iron',black,swivel,H);
 puck('Tinted band around the turntable',.273,.071,0,.036,0,'iron',['#343741','#474A51','#505664','#6D7178'],swivel,H);
 puck('Deep metal casing concealing the decorative swivel',.189,.248,0,.084,0,'iron',
      ['#171C22','#2B3139','#444A50','#575B5F'],swivel,H);
 puck('Weathered bronze ring only just visible below the pivot bracket',.195,.071,0,.135,0,'gold',trim,swivel,H);
 puck('Iron throat seated into the base of the boom',.145,.255,0,.307,0,'iron',black,swivel,H);
 puck('Deep upper bearing underneath the boom',.158,.084,0,.522,0,'iron',silver,swivel,H);
 for(let j=0;j<8;j++){
  const a=j*Math.PI/4;
  block('Irregular block on the cast swivel rim',.089,.105,.106,.280*Math.sin(a),-.022+.010*Math.cos(a*2),.280*Math.cos(a),'iron',
    ['#252C33','#3B4248','#505760','#697079'],.017,swivel,.027*Math.sin(j),0,a);
 }
 const crane=group('Long red-roof workshop gantry',root,-1.071,2.039,-1.283);
 crane.rotation.y=.279;crane.rotation.x=.008;
 const arm=oct(.376,2.050,.074);
 loft('Square oak boom, weathered longitudinally',[
  [-.144,lift(arm,.936,.974,0,.327)],[-.112,lift(arm,1,1,0,.334)],[.131,lift(arm,.983,1.008,0,.340)],[.163,lift(arm,.885,.968,0,.342)]],
  wood,'wood',crane,39);
 for(const [i,z] of [-.448,-.240,.586,.746,1.226].entries()){
  const width=i===2?.337:i===3?.276:.137;
  const k=i===1||i===0||i===4?'iron':'gold';
  const palette=k==='gold'?trim:black;
  if(i===3)continue;
  block(i===2?'Wide ochre binding around the middle of the boom':'Dark narrow strap around the boom',i===2?.433:.398,.330,width,0,-.155,z,k,palette,.028,crane);
 }
 // Irregular cool stone counterweight with a visible deep slate cuff.
 const cw=group('Chiseled stone counterweight at the back end',crane,-.096,.035,-.735);
 cw.rotation.y=-.067;cw.rotation.z=-.151;
 const S=oct(.786,.608,.149);
 loft('Solid ash stone counterweight with chipped corners',[
   [-.245,lift(S,.764,.800,.023,-.024)],[-.157,lift(S,.991,.972,0,0)],[.160,lift(S,1,1,-.012,0)],
   [.235,lift(S,.886,.843,-.026,.018)],[.278,lift(S,.700,.708,-.052,.019)]],
 ['#68665B','#8E8777','#B0A696','#C9BCAB','#DDD0BC'],'stone',cw,48);
 block('Heavy angled dark saddle over the back of the beam',.426,.229,.296,.001,.120,-.220,'iron',black,.054,crane,.026,.085,.014);
 block('Near black bracket on the counterweight shaft',.405,.349,.139,.001,-.170,-.570,'iron',black,.036,crane);
 block('Burgundy seam behind the counterweight cuff',.390,.313,.042,.002,-.152,-.496,'roof',
     ['#40303A','#59404C','#734D56'],.011,crane);
 for(const xa of [-1,1]){
  const J=group('Large cheek-plate rising above the boom',crane,xa*.213,-.170,-.171);
  J.rotation.y=xa*Math.PI*.5;
  const shape=[[-.135,.026],[.107,.020],[.160,.142],[.130,.294],[.015,.384],[-.117,.351],[-.164,.257]];
  slabXY('Heavy slate pivot bracket with cut corners',shape,.115,0,0,0,'iron',black,J,.021);
  const stud=group('Round steel bolt at the pivot',J,.028,.192,.065);
  stud.rotation.x=Math.PI*.5;
  puck('Bluish bolt on the outside of the bracket',.072,.035,0,0,0,'iron',silver,stud,detail?12:9);
 }
 if(detail){
  for(const [x,y,z,d] of [[-.192,.047,.298,.127],[-.192,-.018,.295,.171],[-.192,.109,.810,.197],[-.192,-.004,.918,.114]]){
   block('Sparse dark wood gouge visible on the oak boom',.006,.011,d,x,y,z,
      'wood',['#6C4B27','#836034','#926D3A'],.002,crane,0,0,.022);
  }
 }
 // A small mint triangle set into the upper black hardware.
 const badge=group('Inset mint face on top of the ochre boom wrap',crane,-.045,.178,.591);
 block('Slate square socket',.249,.051,.212,0,0,0,'iron',black,.020,badge);
 loft('Mint-painted triangular inset',[ [.044,[[-.076,-.068],[.073,-.068],[-.033,.075]]],
 [.053,[[-.072,-.064],[.071,-.064],[-.031,.068]]] ],
 ['#557A72','#84A49D','#B9D6BE'],'paper',badge,30);
 // Exposed dark pulley outlines at the front and two real dangling bands.
 for(let i=-1;i<=1;i++){
  const wheel=group('Front loop around decorative pulley',crane,i*.094,-.046,1.352);
  wheel.rotation.z=Math.PI*.5;
  const n=detail?16:12;
  ann('Gunmetal pulley flange with shaded channel',.231-(i===0?.023:0),.174,.048,0,'iron',i===0?black:silver,wheel,n);
  puck('Solid wheel core on crane arm',.172,.049,0,-.004,0,'iron',black,wheel,n);
 }
 for(const i of [-1,1]){
  round('Flat black descending belt follows the face of the pulley',[
   [i*.116,-.046,1.499,.034,.62],[i*.121,-.246,1.484,.037,.58],
   [i*.110,-.535,1.436,.038,.60],[i*.104,-1.046,1.367,.038,.62]],
   'iron',['#343B42','#24282D','#14191C','#1B2022'],crane,detail?9:7);
 }
 const blockHook=group('Slate suspended ornamental lifting block and hook',crane,-.012,-1.127,1.372);
 const Q=oct(.402,.311,.067);
 loft('Dark shield-shaped suspended casing',[[-.138,lift(Q,.530,.654)],[-.062,lift(Q,.787,.838)],[.104,Q],[.161,lift(Q,.930,.937)]],
      black,'iron',blockHook,31);
 block('Worn rim along upper edge of the hanging casing',.381,.063,.279,0,.102,.003,'iron',silver,.019,blockHook);
 const shoulder=group('Worn dark-blue edge plate on the outside of the suspended casing',blockHook,-.012,.023,.133);
 const plate=[[-.146,.051],[-.050,.131],[.125,.105],[.138,-.010],[.046,-.091],[-.103,-.050]];
 slabXY('Crisp shield face with an uneven polished lower corner',plate,.035,0,0,0,'iron',
  ['#24313C','#343F4D','#46515D','#535D68'],shoulder,.006);
 
 const boltH=group('Silver pin on suspended shield',blockHook,.001,.024,.128);boltH.rotation.x=Math.PI*.5;
 puck('Battered hanging block pin',.050,.032,0,0,0,'iron',silver,boltH,10);
 round('Heavy tapered ornamental hook curled underneath the shield',[
  [0,-.089,0,.052],[0,-.190,.005,.057],[.003,-.274,.027,.050],[.038,-.372,.048,.058],
  [.108,-.394,.055,.067],[.162,-.353,.052,.056],[.177,-.294,.041,.046],[.130,-.268,.033,.032]
 ],'iron',['#252D37','#333B49','#464F58','#565D66'],blockHook,detail?12:8);
 // Slender safety-fence stanchions with sagging, knotted yellow rope.
 function cord(name,points,r,parent=root,pal=straw,seg=detail?17:10){
  const c=new T.CatmullRomCurve3(points.map(v=>V(...v)),false,'centripetal');
  const ns=Array.from({length:seg+1},(_,i)=>{
   const q=c.getPoint(i/seg);
   return [...q.toArray(),r*(.959+.068*rand(i*8.1)),.91];
  });round(name,ns,'rope',pal,parent,detail?7:5);
 }
 function winding(name,center,r,rise,loops,parent,scale=.018){
  const [x,h,z]=center;
  const p=Array.from({length:10*loops+1},(_,i)=>{
   const a=.19+i*Math.PI*.2;
   return [x+r*Math.cos(a),h+rise*i/(10*loops),z+r*.963*Math.sin(a)];
  });
  cord(name,p,scale,parent,straw,detail?loops*9:loops*6);
 }
 const posts=[[-.510,0,-1.220,.855],[.950,0,-.250,.691]];
 for(const [x,y,z,h] of posts){
  const P=group('Bollard at end of sagging workshop rope',root,x,y,z);
  block('Square ochre wooden bollard',.178,h,.171,0,.017,0,'wood',warm,.025,P,.019,0,-.041);
  puck('Rounded end grain on bollard head',.088,.035,-.005,h-.012,0,'wood',warm,P,detail?10:7);
  winding('Two yellow turns of knotted safety rope',[0,h-.115,0],.106,.073,2,P,.026);
 }
 cord('Sagging rope from left bollard to the middle',[
  [-.516,.752,-1.218],[-.419,.616,-.831],[-.268,.517,-.506],[-.017,.488,-.197]
 ],.033,root,straw);
 cord('Visible rising rope run to the right bollard',[
  [-.020,.480,-.195],[.181,.490,-.184],[.445,.526,-.169],[.677,.628,-.205],[.950,.644,-.250]
 ],.032,root,straw);
 // A tan jumble of sharp-edged workshop timbers behind the side rope.
 const rack=group('Rear oak trestle with open space underneath',root,1.514,0,-.910);
 rack.scale.set(1.052,.883,1.033);
 rack.rotation.y=-.172;
 for(const [x,z,k] of [[-.30,-.320,0],[.304,-.303,1],[-.302,.237,2],[.321,.239,3]]){
  const o=block('Stout, unevenly cut trestle leg',.152,.781+(k%2)*.047,.153,x,.010,z,'wood',warm,.019,rack,
              .138*Math.sign(x),.130*Math.sign(z),.012*k);
 }
 for(const [i,z] of [-.406,-.213,.056,.262].entries()){
  const slab=oct(.840+(rand(62+i)-.5)*.131,.209,.043).map(([x,z],j)=>[x+(rand(13.2*i+j*7.1)-.5)*.035,z+(rand(i*.9+j*9.6)-.5)*.027]);
  const q=loft('Tan block-cut timber with split ends',[[0,lift(slab,.901,.893)],[.029,slab],
    [.121,lift(slab,.999,.985)],[.151,lift(slab,.873,.871)]],
    ['#614329','#82592E','#A27341','#C59156'],'wood',rack,i+13.5);
  q.position.set((rand(i+64)-.5)*.077,.772+(i%2)*.041-z*.15,z);
  q.rotation.set(-.172+.065*Math.sin(i*1.7),.037*Math.sin(i*3.1),.043*Math.sin(i*1.7));
 }
 for(const [x,z] of [[-.29,-.24],[.03,-.20],[.25,.034],[-.22,.11],[.13,.246]]){
  const s=group('Small geometric iron stub seated in the rear timber',rack,x,.894-z*.15,z);s.rotation.y=x*1.3;
  const outline=oct(.129,.132,.023);
  loft('Dark clipped square fastening wedge',[[.0,outline],[.053,lift(outline,.90,.92)],[.105,lift(outline,.573,.560,.018,.002)]],
    ['#30343B','#414750','#535A60','#6D7172'],'iron',s,x*41+z*21);
 }
 for(const [x,z,rz] of [[-.437,.117,.18],[.372,.318,-.10],[.447,-.188,.20],[-.258,.281,-.11],[.112,.335,.14]]){
  const G=group('Toothy ash-gray support under the timber',rack,x,.05,z);G.rotation.z=rz;G.rotation.y=rz*.51;
  const q=[[-.196,.025],[.168,.009],[.171,.126],[.091,.187],[.038,.262],[-.104,.318],[-.181,.245]];
  slabXY('Closed irregular ash-gray wooden-rack stone',q,.155,0,0,0,'stone',pale,G,.019);
 }
 // Support mast and three orange balloon forms, all independently capped.
 const mast=group('Tied mast of the orange balloons',root,1.206,0,-1.527);
 block('Single worn wooden tether mast',.158,1.060,.161,0,.006,0,'wood',wood,.024,mast,.028,0,.04);
 winding('Ochre knot wrapping the balloon mast',[0,.842,0],.106,.201,4,mast,.028);
 cord('Visible folded loop on the balloon knot',[[-.075,.915,.080],[-.149,1.013,.064],[-.124,1.116,.054],
        [-.058,1.057,.076],[.043,.931,.062]],.022,mast,['#654A22','#8C6B30','#B7964F','#C7A665'],detail?12:8);
 const balloons=[
   [-.085,2.266,-.399,.396,.409,.364,.13],
   [-.371,1.927,-.423,.377,.399,.349,.57],
   [.347,1.751,.112,.398,.423,.376,.91]
 ];
 for(const [i,[x,y,z,sx,sy,sz,a]] of balloons.entries()){
  const balloon=group('Orange balloon '+(i+1),mast,x,y,z);
  balloon.rotation.set(.11*Math.cos(a),.57+a,-.11+a*.13);
  const n=detail?21:16, nY=detail?10:8;
  const geometry=new T.SphereGeometry(1,n,nY).toNonIndexed();
  const P=geometry.attributes.position,N=geometry.attributes.normal,p=[],norm=[],c=[];
  const base=C(i===0?'#FA4517':i===1?'#FB3511':'#FE3812');
  for(let k=0;k<P.count;k++){
    const X=P.getX(k),Y=P.getY(k),Z=P.getZ(k);
    const q=1.0+.032*Math.sin(Z*15.+X*7.9+i)*Math.cos(Y*12.3);
    const taper=1.+Math.max(0.,-Y)*-.125;
    p.push(X*sx*q*taper,Y*sy*(1.+.013*Math.sin(X*5.+Z*7.)),Z*sz*q*taper);
    norm.push(N.getX(k),N.getY(k),N.getZ(k));
    const k0=.87+.166*(Y+.95)*.52+.059*Math.sin(X*29+Z*16+Y*7);
    c.push(base.r*k0,base.g*k0,base.b*k0);
  }
  make('Sewn orange skin over an irregular inflated closed surface',p,c,'balloon',balloon,norm);
  geometry.dispose();
  const tail=[[-.035,-sy-.049,0,.030],[0,-sy-.023,0,.044],[.008,-sy+.015,0,.054]];
  round('Little pointed tied end of balloon',tail,'balloon',['#AB3612','#CC4216','#ED511C'],balloon,9);
  cord('Tether descends independently from orange balloon',[
   [x-.015,y-sy-.036,z],[x*.78-.023,(y-sy-1.01)*.73+1.01,z*.77],
   [x*.52+.023,(y-sy-1.01)*.42+1.01,z*.49],[.006,.972,-.006]
  ],.028,mast,['#70501D','#92702A','#C2A052','#E5C57A'],detail?16:10);
 }
 // Blueprint station. It is a stylized prop, not a functional construction diagram.
 const desk=group('Front oak blueprint crate and violet roll',root,-2.071,0,.198);
 desk.rotation.y=.071;desk.scale.set(.919,1.041,.961);
 const ds=oct(.877,.675,.065);
 loft('Closed warm wood crate with repeated rim slats',[
   [.015,lift(ds,.930,.947)],[.052,ds],[.430,lift(ds,.986,.986)],[.489,lift(ds,.926,.938)]],
   ['#55421F','#73592A','#9D7942','#C1A16B'],'wood',desk,20);
 for(const x of [-.368,.369])for(const z of [-.278,.282]){
  block('Worn oak crate corner runner',.119,.477,.106,x,.013,z,'wood',wood,.013,desk);
 }
 for(const z of [-.321,.326])for(const y of [.071,.202,.358,.435]){
  block('Horizontal crate plank turned around rear',.813,.074,.060,0,y,z,'wood',warm,.017,desk,0,.015*Math.sin(y*6),0);
 }
 for(let i=0;i<3;i++)block('Dark thin seam on warm oak crate face',.779,.017,.020,0,.170+i*.098,.357,'wood',
 ['#4E381C','#654821','#745427'],.003,desk,0,.013*Math.sin(i*4),.008*Math.cos(i*3));
 const sheet=group('Unrolled periwinkle inspection sketch',desk,.069,.574,-.037);
 sheet.rotation.set(.809,-.508,-.035,'YXZ');sheet.scale.set(1.041,1,1.029);
 const paper=[[ -.353,-.276],[.356,-.291],[.379,.233],[.329,.320],[-.350,.278]];
 loft('Thick blue paper with an uneven free corner',[[0,paper],[.013,paper],[.025,lift(paper,.983,.993)]],
  ['#3627BD','#4735D9','#6C5BFD'],'paper',sheet,49);
 function line(x,z,X,Z,r=.011){
  const S=new T.BoxGeometry(r,.010,Math.hypot(X-x,Z-z)).toNonIndexed(),p=[],n=[],c=[];
  const col=C('#FFFAFF');
  for(let i=0;i<S.attributes.position.count;i++){
   V().fromBufferAttribute(S.attributes.position,i).toArray(p,p.length);
   V().fromBufferAttribute(S.attributes.normal,i).toArray(n,n.length);c.push(col.r,col.g,col.b);
  }
  const M=make('Fictional white drawing mark on the sketch',p,c,'paper',sheet,n);
  M.position.set((x+X)*.5,.031,(z+Z)*.5);M.rotation.y=Math.atan2(X-x,Z-z);S.dispose();
 }
 const sx=.11,sz=.02;
 for(const [x,z,X,Z] of [[-.16,-.103,.125,-.103],[.125,-.103,.125,.180],[.125,.180,-.16,.180],[-.16,.180,-.16,-.103],
 [-.112,-.031,.080,-.031],[.080,-.031,.080,.104],[.080,.104,-.112,.104],[-.112,.104,-.112,-.031],
 [-.121,-.090,-.092,.154],[.079,-.081,.103,.168],[-.160,.050,.126,.051],[-.07,.130,.075,.129],[-.18,.174,-.11,.221],[.105,.171,.17,.207],
 [-.216,-.187,.207,-.187],[-.271,-.143,-.195,-.146],[.18,-.141,.282,-.146],[.20,.202,.263,.202]]){
  line(x+sx*.35,z+sz*.4,X+sx*.35,Z+sz*.4,detail?.017:.019);
 }
 if(detail)for(let i=0;i<6;i++){
  const x=-.232+i*.088;line(x,-.219,x+.047,-.220,.014);
 }
 const rolls=[
   [[ -.340,.492,.002,.071],[-.314,.572,-.016,.074],[-.265,.662,-.057,.075],[-.203,.763,-.091,.073]],
   [[ -.509,.075,.431,.085],[-.518,.152,.365,.083],[-.533,.284,.278,.077],[-.481,.410,.231,.073]]
 ];
 for(const c of rolls)round('Curled violet-blue paper roll',c,'paper',cobalt,desk,detail?15:10);
 // Pale empty square flagged on the Southeast side; all tread stones sit on the ground plane.
 const pad=group('Empty rectangular chalk-outlined workshop plot',root,.218,0,1.406);
 pad.scale.set(.965,1,.976);pad.rotation.y=-.113;
 // Ground apron has a longer depth projection than its width in the observed display.
 pad.updateMatrix();
 const r0=V(Math.cos(-.90757),0,-Math.sin(-.90757)),d0=V(Math.sin(-.90757),0,Math.cos(-.90757));
 const warp=new T.Matrix4().set(
  .992*r0.x*r0.x+1.216*d0.x*d0.x,0,.992*r0.x*r0.z+1.216*d0.x*d0.z,0,
  0,1,0,0,
  .992*r0.z*r0.x+1.216*d0.z*d0.x,0,.992*r0.z*r0.z+1.216*d0.z*d0.z,0,
  0,0,0,1);
 const local=new T.Matrix4().compose(V(),pad.quaternion,pad.scale);
 pad.matrix.copy(new T.Matrix4().makeTranslation(pad.position.x+.013,pad.position.y,pad.position.z+.006).multiply(warp).multiply(local));
 pad.matrixAutoUpdate=false;;
 const D=oct(1.920,1.958,.041);
 loft('Very shallow pale dust slab in the vacant area',[[.009,lift(D,.969,.975)],[.013,D],[.025,lift(D,.989,.990)]],
     ['#AEA79E','#C4BDB3','#D2CDC5'],'dust',pad,11);
 const Patch=0;
 for(let i=0;i<Patch;i++){
  const x=-.716+i*(1.431/(Patch-1));const z=.04*Math.sin(i*1.2);
  const O=group('Subtle pale dust patch on empty area',pad,x,.023,z);
  O.rotation.y=(rand(i*4.2)-.5)*.39;
  block('Shallow uneven pale dust strip',.202,.006,1.532+.177*rand(32+i),0,0,0,'stone',
    i%2?['#C0B7AA','#C7BDB1','#CAC1B6']:['#C8C1B7','#D4CDC4','#D9D3C9'],.002,O);
 }
 for(let j=0;j<4;j++){
  const edge=group('Chalk stone border on work pad side',pad);edge.rotation.y=j*Math.PI*.5;
  const n=detail?14:8;
  for(let i=0;i<n;i++){
   const x=(i/(n-1)-.5)*1.795,s=rand(j*8+i*3.1);
   const ox=x+(s-.5)*.039,z=.955+(rand(i*17+j*4)-.5)*.054,h=.030+.018*rand(i*6+j);
   const lw=.094+.057*s,ld=.067+.050*rand(i*2+j);
   const c=[[-lw*.42,-ld*.49],[lw*.28,-ld*.46],[lw*.49,-ld*.13],[lw*.33,ld*.47],[-lw*.36,ld*.50],[-lw*.49,ld*.12]];
   const chip=loft('Broken chalk-gray marking fragment',[[0,lift(c,.856,.865)],[h*.64,c],[h,lift(c,.889,.908)]],
     ['#AEA79B','#C4BDAE','#E1D9CB','#F3EBDD'],'stone',edge,j*17+i);
   chip.position.set(ox,.015,z);chip.rotation.y=.19*(s-.5);
  }
 }
 for(const [x,z,a] of [[-.767,.269,-.188],[-1.229,-.510,.073],[.956,-.453,.429]]){
  const P=group('One irregular grounding flagstone at edge',root,x,0,z);P.rotation.y=a;
  const A=oct(.412,.383,.063);
  loft('Thin worn ground flag',[[.012,lift(A,.93,.96)],[.029,A],[.048,lift(A,.954,.955)]],
      ['#9E9688','#B8AE9C','#CEC3B0'],'stone',P,x*5+z*3);
 }

 const assembly=new T.Group();assembly.name='Ground centered tile-fit geometry';
 for(const o of [...root.children])assembly.add(o);
 root.add(assembly);assembly.scale.set(.817,.896,.805);assembly.position.set(.149,.009,-.071);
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
  for(const [key,d] of store)make(key+' · Workshop 5 material batch',d.p,d.c,key,root,d.n,d.f).userData.partNames=d.parts;
  templates.set(detail,root);
 }
 return batch?root.clone():root;
}
export function instanceWorkshop5(T,placements,{detail=true}={}){
 if(!Array.isArray(placements)||placements.some(x=>!x?.isMatrix4))throw new TypeError('Expected THREE.Matrix4 tile placements');
 const g=new T.Group();g.name='Workshop 5 · instanced tile placements';if(!placements.length)return g;
 const template=createWorkshop5(T,{detail}),M=new T.Matrix4();template.updateMatrixWorld(true);
 for(const src of template.children){
  const o=new T.InstancedMesh(src.geometry,src.material,placements.length);o.name=src.name;o.castShadow=src.castShadow;o.receiveShadow=src.receiveShadow;
  placements.forEach((m,i)=>o.setMatrixAt(i,M.multiplyMatrices(m,src.matrixWorld)));o.instanceMatrix.needsUpdate=true;
  o.computeBoundingSphere();o.computeBoundingBox();g.add(o);
 }
 return g;
}
