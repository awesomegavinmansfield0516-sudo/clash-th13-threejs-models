// Original, reference-observed procedural Barracks 15 model. No game assets.
export const barracks15Spec=Object.freeze({id:'barracks-15',level:15,townHall:13,footprint:Object.freeze([3,3]),origin:Object.freeze([0,0,0]),front:'+Z',unitsPerTile:1,approximateDisplayHeight:3.13,state:'idle'});
const shared=new WeakMap();
function getCache(T){
 if(shared.has(T))return shared.get(T);
 const mat=(roughness,metalness=0)=>new T.MeshStandardMaterial({vertexColors:true,roughness,metalness});
 const m={stone:mat(.95),teal:mat(.82,.08),wood:mat(.94),roof:mat(.89),iron:mat(.755,.145),cloth:mat(.97),accent:mat(.79,.04),
 eye:new T.MeshBasicMaterial({vertexColors:true})};
 for(const [key,v] of Object.entries(m)){
  if(!v.isMeshStandardMaterial)continue;
  v.customProgramCacheKey=()=>`barracks15-patina-${key}`;
  v.onBeforeCompile=p=>{
   p.vertexShader=p.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 finishPoint; varying vec3 finishV;').replace('#include <begin_vertex>','#include <begin_vertex>\nfinishV=finishPoint;');
   p.fragmentShader=p.fragmentShader.replace('#include <common>',`#include <common>
      varying vec3 finishV;
      float b15H(vec3 p){return fract(sin(dot(p,vec3(81.17,37.31,57.57)))*23421.631);}
      float b15N(vec3 a){vec3 i=floor(a),f=fract(a);f=f*f*(3.0-2.0*f);
       return mix(mix(mix(b15H(i),b15H(i+vec3(1,0,0)),f.x),mix(b15H(i+vec3(0,1,0)),b15H(i+vec3(1,1,0)),f.x),f.y),
         mix(mix(b15H(i+vec3(0,0,1)),b15H(i+vec3(1,0,1)),f.x),mix(b15H(i+vec3(0,1,1)),b15H(i+vec3(1,1,1)),f.x),f.y),f.z);}`)
    .replace('#include <color_fragment>',`#include <color_fragment>
     vec3 pf=finishV*${key==='wood'?'vec3(144.0,10.0,94.0)':key==='roof'?'vec3(111.0,49.0,15.0)':'vec3(48.0,38.0,46.0)'};
     float aa=1.0-clamp(length(fwidth(pf))*.39,0.0,.90);
     float pat=b15N(finishV*vec3(8.0,7.0,7.0))-.50;
     float paint=pat*${key==='iron'?'.33':key==='stone'?'.32':'.28'} + (b15N(pf)-.50)*aa*${key==='wood'?'.375':key==='roof'?'.37':'.19'};
     diffuseColor.rgb*=1.0+paint;`)
    .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
     roughnessFactor=clamp(roughnessFactor+pat*${key==='iron'?'.29':'.125'},.35,.99);`);
  };
 }
 const cache={m,templates:new Map()};shared.set(T,cache);return cache;
}
export function createBarracks15(T,{detail=true,batch=true}={}){
 const {m,templates}=getCache(T);if(batch&&templates.has(detail))return templates.get(detail).clone();
 const root=new T.Group();root.name='Barracks · Level 15';root.userData={...barracks15Spec};
 const parts=[],C=h=>new T.Color(h),V=(...x)=>new T.Vector3(...x);
 const rand=x=>{const f=Math.sin(5.17+57.293*x)*45531.98;return f-Math.floor(f);};
 const group=(name,parent=root,x=0,y=0,z=0)=>{const n=new T.Group();n.name=name;n.position.set(x,y,z);parent.add(n);return n;};
 const oct=(w,d,q=Math.min(w,d)*.12)=>[[-w/2+q,-d/2],[w/2-q,-d/2],[w/2,-d/2+q],[w/2,d/2-q],[w/2-q,d/2],[-w/2+q,d/2],[-w/2,d/2-q],[-w/2,-d/2+q]];
 const lift=(shape,mx,mz,dx=0,dz=0)=>shape.map(([x,z])=>[x*mx+dx,z*mz+dz]);
 function make(name,p,c,key,parent=root,n=null,finish=p){
  const g=new T.BufferGeometry(),a=(k,v)=>g.setAttribute(k,new T.Float32BufferAttribute(v,3));a('position',p);a('color',c);
  if(finish===p&&key==='wood'&&/platform board|observation-deck|ladder step/.test(name)){
   finish=[];const lengthwise=/ladder step/.test(name)?0:2;
   for(let i=0;i<p.length;i+=3)finish.push(p[i+(lengthwise===0?2:0)],p[i+lengthwise],p[i+1]);
  }
  a('finishPoint',finish);
  if(n)a('normal',n);else g.computeVertexNormals();const o=new T.Mesh(g,m[key]);o.name=name;o.castShadow=key!=='eye';o.receiveShadow=key!=='eye';parent.add(o);parts.push([o,key]);return o;
 }
 function loft(name,rings,palette,key,parent=root,salt=0){
  const p=[],c=[],count=rings[0][1].length,colors=palette.map(C);
  const v=([x,z],y,s,k)=>{p.push(x,y,z);const t=colors[Math.min(k,colors.length-1)];c.push(t.r*s,t.g*s,t.b*s);};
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
 const rockPal=['#424249','#6A6766','#85807C','#9F9790'],timber=['#4B2A1B','#6F4127','#925C33','#A67143'];
 const teal=['#152328','#233743','#344B51','#405B60'],pink=['#703B60','#9F4C73','#BF6191','#CF7B9F'];
 const slate=['#363346','#514C65','#77728D','#837E9E'],dark=['#141820','#232933','#39434E','#555E67'];
 const metal=['#333846','#495263','#666C7A','#8C91A3'];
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
  if(key==='cloth'){
   const p=o.geometry.attributes.position,n=o.geometry.attributes.normal,h=new Map();
   const keyOf=i=>[p.getX(i),p.getY(i),p.getZ(i)].map(v=>Math.round(v*1e6)).join('/');
   for(let i=0;i<p.count;i++){const k=keyOf(i);if(!h.has(k))h.set(k,V());h.get(k).add(V().fromBufferAttribute(n,i));}
   for(let i=0;i<p.count;i++){const v=h.get(keyOf(i)).clone().normalize();n.setXYZ(i,v.x,v.y,v.z);}
  }
  return o;
 }
 const pl=group('Solid lower masonry and path');
 const sill=[[-.96,-.991],[.84,-1.008],[1.062,-.793],[1.024,.743],[.883,.971],[.387,1.029],[-.209,.984],[-.282,.938],[-.885,.958],[-1.092,.793],[-1.059,-.817]];
 const base=loft('Chipped irregular main stone plinth',[[.008,lift(sill,.918,.926)],[.068,lift(sill,1,1)],[.218,lift(sill,.968,.978,.008,.005)],[.279,lift(sill,.92,.935,.008,.005)]],
   ['#45434B','#66636A','#8A8584','#9C9890'],'stone',pl,15);base.position.set(.326,.015,-.08);
 for(const x of [-.619,1.248])block('Lower pink side-foot trim',.146,.112,1.94,x,.232,-.078,'accent',pink,.024,pl);
 block('Pink rear-foot trim',1.947,.112,.158,.33,.232,-.958,'accent',pink,.024,pl);
 for(const x of [-.48,1.042])block('Short pink porch-foot trim outside the entrance',.317,.112,.155,x,.232,.812,'accent',pink,.024,pl);
 for(const [i,x,z,w,d,Y] of [[0,.03,1.14,.42,.30,.132],[1,.43,1.17,.36,.32,.115],[2,.70,1.16,.29,.25,.123],[3,.27,1.34,.34,.24,.105],[4,.55,1.36,.32,.25,.098],[5,-.04,1.33,.25,.27,.073]]){
  const base=oct(w,d,Math.min(w,d)*(.17+.08*rand(i))).map(([u,v],j)=>[u+(rand(i*5.6+j)-.51)*.047,v+(rand(i*13+j)-.49)*.038]);
  const o=loft('Irregular gray entrance paving '+i,[[.001,lift(base,.90,.89)],[Y*.23,base],[Y*.81,lift(base,.97,.91,.003,.002)],[Y,lift(base,.888,.833,.008,-.005)]],
   ['#555459','#797477','#8B8785',['#8C8880','#99958E','#A19B91'][i%3]],'stone',pl,i*7.3);
  o.position.set(x+.005,.009,z-.047);o.rotation.y=(rand(i)-.48)*.48;
 }
 const cabin=group('Enclosed teal cabin and supported doorway',root,.094,.016,-.049);cabin.scale.set(.895,1.052,.963);
 block('Solid slate rear cabin wall',1.88,1.10,.22,.35,.302,-.952,'teal',teal,.059,cabin);
 for(let i=0;i<3;i++)block('Continued teal casing course on finished rear wall',1.70+.034*i,.047,.038,.342,.476+i*.225,-1.069,'teal',
   ['#192A30','#2D424B','#3A5159'],.010,cabin);
 block('Interior dark door backstop',1.33,.90,.18,.41,.282,.349,'teal',['#111718','#141C22','#1D2A2E','#283638'],.033,cabin);
 for(let i=0;i<3;i++)block('Deeply shaded inner wooden door plank',.105,.810,.038,.760-i*.082,.335,.460+i*.018,'wood',
    ['#392B26','#4D3629','#5B412F','#684B32'],.006,cabin,0,0,-.09);
 block('Interior threshold with actual depth',1.20,.111,.76,.52,.251,.696,'stone',['#323031','#47474C','#5B5859','#696360'],.032,cabin);
 for(const x of [-.58,1.16]){
  block('Side wall closing return',.233,1.15,1.79,x,.325,-.053,'teal',teal,.059,cabin);
  for(let i=0;i<3;i++)block('Dark molded teal side strap',.255,.093,1.79,x,.453+i*.239,-.042,'teal',teal,.026,cabin);
 }
 for(const x of [-.62,1.235])for(const z of [-.91,.825]){
  block('Wide corner column with cast edges',.35,1.165,.39,x,.30,z,'teal',teal,.066,cabin);
  block('Corner foot pink molding',.389,.106,.43,x,.299,z,'accent',pink,.038,cabin);
 }
 for(const x of [.298,.822])block('Upright brown rough doorway jamb',.11,1.09,.105,x,.331,.906,'wood',
  ['#4C3024','#654128','#885531','#9F6940'],.018,cabin);
 block('Doorway transverse brown header',.69,.149,.196,.55,1.304,.872,'wood',timber,.035,cabin);
 block('Deep solid teal support beside the walk-in opening',.556,1.061,.203,-.106,.310,.833,'teal',teal,.038,cabin);
 block('Framed teal side return at the outer corner of the door',.217,1.063,.223,1.027,.314,.837,'teal',teal,.036,cabin);
 for(let j=0;j<2;j++)block('Uneven deep teal course in the front frame',.526,.041,.024,-.104,.573+j*.254,.950,'teal',
    ['#1D292E','#2B414A','#3C535B'],.007,cabin);
 block('Upper teal lintel supporting roof',1.945,.20,.24,.34,1.283,.82,'teal',teal,.053,cabin);
 const roof=group('Red board roof with deep steel fascias',root,.023,0,0);
 const ridge=-.508,roofY=1.819,depthF=1.251,depthR=.587,frontLean=.189,backLean=-.495;
 function pitch(sign){
   const l=sign>0?depthF:depthR,angle=sign>0?frontLean:backLean,zc=ridge+sign*l*.50;
   const q=group(sign>0?'Front red roof pitch':'Rear red roof pitch',roof,.28,roofY-Math.sin(Math.abs(angle))*l*.51,zc);q.rotation.x=angle;
   block('Solid underside closing red roof pitch',2.10,.162,l,-.008,-.11,0,'teal',teal,.043,q);
   const N=detail?15:10;
   for(let i=0;i<N;i++){
    const w=2.05/N,x=-1.023+w*(i+.49),j=rand(i+5.8*sign);
    block('Individual red rough-sawn roof board '+i,w-.0025,.100+.016*j,l+.020+j*.037,x,-.014,(j-.5)*.031,
      'roof',j>.52?['#78312A','#A23A2D','#C14836','#D65643']:['#743128','#96382C','#B54632','#CC553D'],.019,q,0,0,(j-.5)*.017);
    if(detail){
      for(let k=0;k<(i%3===0?3:2);k++){
       const u=x-.038+k*.039+(rand(i*7+k)-.5)*.023,Y=.090+.016*j,
       a=-l*.42+rand(i*4+k)*l*.33,b=a+l*(.39+.28*rand(i*8+k)),w=.0045+.007*rand(i*3+k*1.3);
       const P=[u,Y,a,u+w*.81,Y,b,u+w,Y,a+.079,u+w*.78,Y,b,u+w*1.95,Y,b-.11,u+w,Y,a+.079];
       const aa=C((i+k)%4===0?'#9F3B2D':'#D9674B'),bb=C((i+k)%4===0?'#AE4432':'#CC573E');
       make('Broken painted grain streak across red roof board',P,[...aa.toArray(),...bb.toArray(),...bb.toArray(),...bb.toArray(),...aa.toArray(),...bb.toArray()],'roof',q);
      }
    }
   }
   for(const x of [-.947,1.079])block('Long dark gable edge metal cover',.139,.155,l+(x<0?-.052:.123),x,-.020,(x<0?.049:0),'teal',
      ['#18292C','#243C45','#3A5459','#496465'],.036,q);
   return q;
 }
 const front=pitch(1),rear=pitch(-1);roof.scale.x=.898;
 block('Dark ridge beam below the helmet',2.32,.148,.20,.32,1.718,ridge,'teal',teal,.046,roof);
 for(const q of [front,rear]){
   const z=q===front?.597:-.277;
   block('Dark eave substrate',2.41,.19,.202,0,-.079,z,'teal',teal,.046,q);
   for(let i=0;i<(q===front?4:0);i++){
    const x=-.755+.498*i,j=rand(i+1.7),o=block('Individual lavender slate eave shingle',.494-(j*.023),.164,.311,x,-.010+.018*(j-.5),z+.054*(q===front?1:-1),'iron',slate,.026,q,0,0,(j-.5)*.05);
    if(q===front&&detail&&i%2===0)for(let k=0;k<2;k++)block('Small faceted sunk slate fastener',.019,.006,.022,x+(k?-.033:.023),.154,z+.015*k,'iron',dark,.003,q);
   }
   if(q===front)for(const x of [-.765,.757])block('Saturated pink eave wrap',.151,.205,.377,x,.012,z+.068,'accent',['#793D64','#B65A84','#D273A5','#E490B8'],.034,q);
   if(q===front)for(const x of [-1.108,1.112]){
     block('Broad slate foundation of eave socket',.345,.152,.361,x,.010,z+.063,'iron',slate,.038,q);
     for(const u of [-1,1]){
      block('Solid raised slate socket rim flange',.081,.080,.350,x+u*.129,.152,z+.064,'iron',slate,.016,q);
      block('Solid raised slate socket rim flange',.219,.078,.080,x,.151,z+.064+u*.130,'iron',slate,.017,q);
     }
     block('Inset dark iron square socket floor',.177,.009,.177,x,.157,z+.065,'teal',['#1A2328','#24313B','#2E3C47'],.002,q);
   }
 }
 const deck=group('Shingled rock tower, suspended platform and ladder',root,-.031,0,-.253);
 const rF=[[-.417,-.292],[-.184,-.473],[.285,-.411],[.448,-.188],[.408,.228],[.305,.433],[-.075,.496],[-.391,.319]];
 const baseH=[.017,.382,.745,1.129,1.511];
 const rx=-1.040,rz=.075;
 for(let i=0;i<baseH.length-1;i++){
   const a=baseH[i],b=baseH[i+1],s=.978-i*.026;
   const p=rF.map(([x,z],k)=>[x*(s+.06)+(rand(i*13+k)-.5)*.109,z*(s+.07)+(rand(i*4+k)-.5)*.091]);
   const C=i%3===1?['#252D35','#454956','#606073','#737487']:['#252930','#353C45','#505768','#60657A'];
   const o=loft('Broad angular course of side-tower rubble',[[a,lift(p,1.02,.98)],[a+.081,p],[b-.038,lift(p,.974,.924,.008,-.021)],[b,lift(p,.933,.901,.005,.008)]],C,'iron',deck,15+i);
   o.position.set(rx,0,rz-.04);
   if(i<4)for(const z of [i%2?.117:-.052]){
    const top=lift(oct(.25,.24,.052),1.01,1.02,.004,.007);
    const o=loft('Angular offset slate plates in the tower courses',[[0,oct(.223,.311,.057)],[.084,oct(.329,.337,.092)],[.150,top]],['#333745','#586078','#828398'],'iron',deck,i*.7+z);
    o.position.set(rx-.236,a+.101,z+.058*i);o.rotation.set(i*.127,.11+(.082*i),-.25+i*.034);o.scale.set(1.11,1.32,1.08);
   }
 }
 block('Magenta timber-platform band',.992,.156,1.112,rx+.048,1.536,.069,'accent',pink,.042,deck);
 for(const x of [-1.365,-.765])beam('Structural wood deck bearer',[x,1.585,-.469],[x,1.585,.606],.127,.132,'wood',timber,deck);
 const plates=[
   {p:[[-.165,-.110],[.129,-.108],[.068,.032],[-.074,.147]],x:-1.289,y:.311,z:.234,s:.91},
   {p:[[-.139,-.098],[.090,-.116],[.083,.044],[-.107,.118]],x:-1.298,y:.658,z:.132,s:.96},
   {p:[[-.152,-.084],[.142,-.110],[.078,.070],[-.097,.094]],x:-1.289,y:1.025,z:.074,s:1.026}
 ];
 for(const {p,x,y,z,s} of plates){
   const poly=[[-.117,-.134],[.134,-.054],[.074,.061],[-.118,.146]];
   const o=loft('Broad chipped slate triangle on the tower shoulder',[[0,lift(p,.95,.99)],[.067,poly],[.189,lift(poly,.80,.76,.006,.003)]],
     ['#374051','#626D84','#80899E'],'iron',deck,13*s);
   o.position.set(x,y,z);o.rotation.set(.126*s,.091*s,Math.PI/2-.080*s);o.scale.set(s,1,s);
   if(detail)polyBar('Flush dull rivet in exposed tower armour',[[x-.127,y+.055,z+.082,.027],[x-.162,y+.055,z+.082,.032],[x-.171,y+.055,z+.082,.024]],
      'iron',['#4F586B','#758094','#8E93A5'],deck,7);
 }
 const pc=[.312,.310,.325];
 for(let i=0;i<pc.length;i++){
   const x=-1.327+i*.313,ww=pc[i],p=block('Three broad wooden observation-deck planks',ww,.145,1.193+rand(i)*.068,x,1.661,.028+(rand(i+8)-.5)*.024,'wood',
      i===2?['#5D3620','#7C482B','#965B34','#A96C3C']:timber,.024,deck,0,0,(rand(i+3)-.52)*.06);
   if(detail)for(let j=0;j<5;j++){
     const len=.32+rand(i*13+j)*.55,R=block('Long directional grain break in the platform board',.009,.006,len,x+(j-2)*.049,1.807,.034+(rand(i*.9+j)-.5)*.137,'wood',
       j%4===2?['#694325','#6F472B','#765035']:['#926137','#A66C3F','#B07A4D'],.003,deck,0,0,(rand(j+15)-.5)*.065);
   }
 }
 const ladder=group('Open timber ladder, attached below the deck',deck);
 const lz=y=>1.205-.330*y;
 for(const x of [-1.311,-.733])beam('Worn continuous sloping ladder rail',[x,.013,lz(0)],[x,1.775,lz(1.78)],.139,.133,'wood',timber,ladder);
 for(let j=0;j<4;j++){
  const y=.172+.354*j+[0,.012,-.016,.002][j],z=lz(y)+.015,q=rand(j+4);
  block('Thick uneven ladder step',.677+(q-.5)*.037,.164+(q-.5)*.026,.177,-1.025+(q-.5)*.014,y,z,'wood',
     j%2?timber:['#644126','#7F4E2E','#9B643D','#AB754B'],.026,ladder,(q-.5)*.065,-.163);
  if(detail)for(let k=0;k<2;k++)block('Wooden ladder-peg end',.028,.034,.036,k?-1.276:-.765,y+.050,z+.077,'wood',['#66462E','#895F3A','#92613A'],.007,ladder);
  if(detail)for(let k=0;k<2;k++){
    const x=-1.273+.098*rand(j*4+k),X=x+.288+.109*rand(j*9+k),v=y+.023+.042*k,Z=z+.096+(k?-.005:.008);
    const P=[x,v,Z,X,v+.005*k,Z+.009,x+.140,v+.008,Z+.005];
    const A=C(k?'#9D693F':'#6C4127'),B=C(k?'#A36E42':'#795335');
    make('Fine irregular split grain along tread face',P,[...A.toArray(),...B.toArray(),...A.toArray()],'wood',ladder);
  }
 }
 const helm=group('Dragon Rider horned steel crest',root,.238,1.736,-.088);
 helm.rotation.y=.216;helm.scale.set(.997,1.073,.928);
 loft('Stepped metal crest seat',[[0,oct(.921,.891,.175)],[.044,oct(1.002,.955,.184)],[.092,oct(.903,.893,.170)],[.148,oct(.802,.780,.144)]],
   ['#3D4655','#636D82','#7B8495','#9399AA'],'iron',helm,13);
 const sk=[[-.32,-.392],[.196,-.41],[.35,-.305],[.385,.057],[.307,.329],[.128,.43],[-.175,.428],[-.37,.267],[-.397,-.077]];
 loft('Closed sculpted underjaw and rear helm',[[.161,lift(sk,.96,.88)],[.248,lift(sk,1,1)],[.397,lift(sk,1.10,1.045,.005,-.009)],[.510,lift(sk,.99,1.01,-.014,-.028)]],
   ['#1D2630','#252F3B','#394554','#4F5969'],'iron',helm,11.4);
 const mask=[[-.344,-.301],[.192,-.327],[.357,-.229],[.381,.009],[.309,.276],[.148,.393],[-.10,.415],[-.337,.287],[-.406,-.004]];
 loft('Angular dragon helm with closed sculpted brow',[[.386,lift(mask,.91,.86,.006,-.012)],[.473,lift(mask,1.04,.972)],[.617,lift(mask,.992,.946,-.003,-.033)],[.702,lift(mask,.885,.827,-.010,-.054)],[.739,lift(mask,.728,.708,-.028,-.079)]],
   ['#465164','#5E687C','#748094','#818CA0','#9199AB'],'iron',helm,6.7);
 const crown=helm.getObjectByName('Angular dragon helm with closed sculpted brow');
 const aC=crown.geometry.attributes.position;
 for(let i=0;i<aC.count;i++){
   const X=aC.getX(i),Y=aC.getY(i),Z=aC.getZ(i),f=Math.max(0,Math.min(1,(Y-.47)*3.8));
   aC.setY(i,Y+f*(-.202*Z+.019*Math.max(0,1-Math.abs(X)*4)));
 }
 crown.geometry.computeVertexNormals();crown.geometry.setAttribute('finishPoint',aC.clone());
 block('Thin chipped steel slope above the eye',.443,.068,.237,-.012,.622,.219,'iron',
  ['#555C6D','#667184','#7B889A','#8D97A8'],.032,helm,.04,.384,-.06);
 loft('Oblique charcoal jaw guard joining the bright cheek seam',
    [[.182,lift(sk,.888,.687,.002,.073)],[.228,lift(sk,.874,.800,.006,.098)],[.305,lift(sk,.865,.868,.007,.119)],[.342,lift(sk,.761,.838,.002,.109)]],
   ['#282D38','#394250','#515A6E','#697383'],'iron',helm,41);
 const muzzle=group('Projecting faceted silver muzzle assembly',helm,.059,.439,.404);
 const mz=[[-.202,-.142],[.167,-.145],[.195,-.093],[.173,.124],[.093,.172],[-.081,.161],[-.175,.097],[-.215,-.029]];
 loft('Faceted snout and daylight edge',[[0,lift(mz,.83,.84,0,.02)],[.063,lift(mz,1.04,1.085)],[.129,lift(mz,1.008,.947,-.01,-.013)],[.160,lift(mz,.749,.637,-.017,-.029)]],
    ['#3D4556','#6A7588','#828B9F','#9EA6B6'],'iron',muzzle,3.96);
 for(const k of [-1,1]){
  const p=[[k*.336,.365,.338],[k*.279,.329,.418],[k*.210,.350,.478],[k*.152,.407,.531]];
  for(let i=0;i<3;i++){
    const A=p[i],B=p[i+1],w=i===2?.012:.018,c0=C(i===1?'#8790A1':'#6C778C'),c1=C(i===1?'#A4ABBA':'#8791A2');
    const lowA=[A[0],A[1]-w,A[2]+.003],lowB=[B[0],B[1]-w,B[2]+.003];
    const faces=[[A,B,lowA],[B,lowB,lowA]];
    const shades=[[c0,c1,c0],[c1,c0,c0]];
    const pos=[],pal=[];
    for(let f=0;f<2;f++)for(const j of k<0?[0,2,1]:[0,1,2]){
      pos.push(...faces[f][j]);pal.push(...shades[f][j].toArray());
    }
    make('Uneven bright wear on the cut helmet seam',pos,pal,'iron',helm);
  }
 }
 for(const k of [-1,1]){
  const x=k*.391;
  const eye=group('Separate recessed glowing yellow eye and brow',helm,x,.570,.183);
  eye.rotation.y=k*1.166;eye.rotateX(-.28);
  const S=[[-.161,.014],[-.122,-.033],[-.036,-.052],[.083,-.035],[.152,.014],[.061,.030],[-.014,.030]];
  const poly=(name,P,z,key,pal,o)=>{const p=[],c=[],co=C(pal);for(let i=1;i<P.length-1;i++)for(const j of [0,i,i+1]){p.push(P[j][0],P[j][1],z);c.push(co.r,co.g,co.b);}
    return make(name,p,c,key,o);};
  poly('Dark eye recess shape',S,.052,'iron','#20252D',eye);
  for(const [n,x,y,w,h,rz] of [['Upper iron highlight framing the left eye',.006,.022,.256,.035,-.092],['Lower chipped iron under the eye',-.008,-.041,.223,.023,.09]]){
    block(n,w,h,.035,x,y,.021,'iron',n[0]==='U'?['#363F50','#536172','#637181']:['#2A3341','#434C5E','#535D70'],.007,eye,rz);
  }
  const E=S.map(([a,b])=>[.87*a+.012,b*.74-.004]);poly('Broken bright yellow eye slit',E,.054,'eye','#F9DB4B',eye);
  const cheek=group('Angular lower cheek plate and bright chipped rim',helm,k*.306,.272,.311);
  cheek.rotation.y=k*.489;
  const wing=[[-.096,-.116],[.089,-.139],[.130,-.065],[.109,.123],[-.026,.164],[-.127,.043]];
  loft('Sculpted rising steel jaw plate',[[0,lift(wing,.87,.84)],[.048,wing],[.124,lift(wing,.915,.856,.016,.016)],[.170,lift(wing,.75,.650,.023,.037)]],
   ['#212936','#444B5C','#565F73','#777F93'],'iron',cheek,2+k);
  block('Angular downward iron brow dam',.255,.063,.062,0,.027,.011,'iron',metal,.016,eye,k*.09);
  if(k<0)polyBar('Riveted concentric steel temple disc',
    [[-.363,.422,.056,.113],[-.393,.425,.056,.126],[-.419,.425,.056,.088]],'iron',metal,helm,detail?11:7);
  // Faceted, bent plate horns: a thick root, swept rail, sharply raised fin, and bevels on each edge.
  const P=k<0?[[-.283,.663],[-.465,.666],[-.675,.683],[-.731,.749],[-.739,1.060],
          [-.707,1.092],[-.640,.892],[-.583,.791],[-.478,.766],[-.322,.770]]:
        [[.294,.631],[.451,.651],[.518,.708],[.531,.805],[.491,.931],[.372,.982],
          [.333,.953],[.419,.854],[.413,.769],[.307,.749]];
  const avg=P.reduce(([x,y],[u,v])=>[x+u/P.length,y+v/P.length],[0,0]);
  const Z=k<0?-.136:-.285;
  const hP=[],hC=[],col=[C('#45516A'),C('#66738A'),C('#7B899D'),C('#ACB3C1')];
  const zz=(v,l)=>Z+(Math.abs(v[0])-.42)*(k<0?-.28:-.18)+(v[1]-.73)*.11+l;
  const outer=(v,l)=>[v[0],v[1],zz(v,l)];
  const bevel=(v,l)=>{
    const t=[avg[0]+(v[0]-avg[0])*.928,avg[1]+(v[1]-avg[1])*.854];
    return outer(t,l);
  };
  const tri=(vs,c,seed)=>{const f=.92+.15*rand(seed);for(const p of vs){hP.push(...p);hC.push(c.r*f,c.g*f,c.b*f);}};
  const faces=T.ShapeUtils.triangulateShape(P.map(v=>new T.Vector2(...v)),[]);
  for(const [j,a] of faces.entries()){
    const [i,h,l]=a;const [A,B,D]=a.map(i=>P[i]);const s=(B[0]-A[0])*(D[1]-A[1])-(B[1]-A[1])*(D[0]-A[0]);
    for(const front of [true,false]){
      let q=(s>0)===front?[i,h,l]:[i,l,h];tri(q.map(i=>bevel(P[i],front?.047:-.089)),front?col[1]:col[0],j+k);
    }
  }
  const flip=P.reduce((n,p,i)=>{const b=P[(i+1)%P.length];return n+p[0]*b[1]-b[0]*p[1];},0)<0;
  for(let i=0;i<P.length;i++){
    const a=P[i],b=P[(i+1)%P.length],F=bevel(a,.047),G=bevel(b,.047),H=outer(a,.023),J=outer(b,.023),
      L=outer(a,-.067),M=outer(b,-.067),R=bevel(a,-.089),S=bevel(b,-.089);
    const c=a[1]>.707?col[3]:col[2];
    for(const [v,C0] of [[[F,H,G],c],[[H,J,G],c],[[H,L,J],col[1]],[[L,M,J],col[1]],[[R,M,L],col[0]],[[R,S,M],col[0]]]){
      tri(flip?v.reverse():v,C0,i+9*k);
    }
  }
  make('Swept faceted steel horn',hP,hC,'iron',helm);
  if(detail)for(let j=0;j<2;j++)polyBar('Riveted plate fastener',
     [[k*(.225+j*.062),.718+j*.025,-.108-j*.126,.027],[k*(.226+j*.062),.735+j*.026,-.110-j*.126,.023]],'iron',['#555A6B','#838992'],helm,6);
 }
 const pole=group('Supported roof windsock with red canvas and neck ring',root,1.147,1.655,-.420);pole.scale.set(.96,1.420,1.041);pole.rotation.y=-.67;
 polyBar('Dark teal flanged pole mount',[[0,0,0,.111],[0,.045,0,.119],[0,.10,0,.097],[0,.129,0,.063]],'teal',teal,pole,10);
 polyBar('Raised steel collar and exposed worn socket shoulder',[
   [0,.061,0,.105],[0,.099,0,.108],[0,.121,0,.090],[0,.142,0,.074]],
   'teal',['#30434F','#536675','#65788A','#627384'],pole,detail?11:8);
 polyBar('Mast with stronger collar and tapered shaft',[[0,.096,0,.050],[0,.197,0,.041],[0,.842,0,.036],[0,.958,0,.027]],'teal',teal,pole,10);
 polyBar('Cast silver spherical pole finial',[[0,.878,0,.026],[0,.918,0,.069],[0,.961,0,.085],[0,1.005,0,.059],[0,1.034,0,.023]],'iron',['#6F6776','#8D879B','#ACA6BB','#C9C2D5'],pole,12);
 beam('Windsock metal stand-off',[.015,.799,0],[.244,.799,.019],.026,.029,'teal',teal,pole);
 polyBar('Bent hollow canvas windsock, red cream red',[[.177,.795,.018,.152,1.06,.30],[.245,.779,.040,.166,1.04,.38],
  [.335,.713,.083,.145,1.05,.42],[.383,.645,.118,.140,1.03,.5],[.434,.563,.150,.132,.94,.43],
  [.465,.455,.176,.105,.85,.32],[.482,.371,.194,.095,.90,.2]],
  'cloth',['#E24937','#E8503A','#DCD0B9','#C7BAA3','#D74A36','#C8352D','#DB4B35'],pole,detail?18:10,true);
 const props=group('Static training clutter fixed to the entrance');
 const target=group('Red-rimmed wooden training target with pegs',props,-.351,.521,1.013);target.rotation.set(-.177,.173,.133);target.scale.set(1.065,1.065,1);
 const circle=(r,n=detail?17:11)=>Array.from({length:n},(_,i)=>[Math.cos(i*2*Math.PI/n)*r,Math.sin(i*2*Math.PI/n)*r]);
 function ringZ(name,R,r,w,zz,key,pal,parent){
  const n=detail?22:13,p=[],colors=[],A=circle(R,n),B=circle(r,n),a=C(pal[0]),b=C(pal[1]),d=C(pal[2]??pal[1]);
  const put=(s,z,C,f)=>{p.push(...s,z);colors.push(C.r*f,C.g*f,C.b*f);};
  for(let i=0;i<n;i++){const j=(i+1)%n,f=.91+.16*rand(i+3);
   for(const [s,k,z,t] of [[A,i,zz,d],[A,j,zz,d],[B,i,zz,b],[A,j,zz,d],[B,j,zz,b],[B,i,zz,b],
     [A,j,zz,a],[A,i,zz,d],[A,j,zz-w,a],[A,i,zz,d],[A,i,zz-w,a],[A,j,zz-w,a]])put(s[k],z,t,f);
  }
  return make(name,p,colors,key,parent);
 }
 polyBar('Closed wooden training target plank core',[[0,0,-.048,.234],[0,0,.019,.237],[0,0,.036,.224]],'wood',
  ['#70492B','#A36D40','#AE7248'],target,detail?18:12);
 ringZ('Raised worn red outer ring',.255,.211,.062,.035,'roof',['#823824','#A34F32','#963B28'],target);
 ringZ('Inset cream catch line',.218,.187,.024,.044,'accent',['#A68155','#D2BB86','#DED0AA'],target);
 ringZ('Secondary red strike ring',.125,.094,.018,.046,'roof',['#943728','#B44633','#BE5946'],target);
 if(detail)for(const k of [0,1,2]){
   const x=-.069+k*.070,b=.075+rand(14+k)*.054;
   beam('Small irregular cut in the wooden backboard behind the colored paint',[x,-b,.041],[x+.032,b,.041],.007,.004,'wood',
     ['#5F3726','#78462F','#9C603D'],target);
 }
 for(let j=0;j<(detail?4:3);j++){
   const x=(rand(j+6)-.5)*.24,y=(rand(j+81)-.58)*.23,dx=.032+.057*j,dy=-.054-.027*j,rz=.164+.037*j;
   beam('Short angled wooden peg in target',[x,y,.047],[x+dx,y+dy,rz],.019,.017,'wood',timber,target);
   const peg=block('Ragged red flagwood fletch strip',.084,.031,.063,x+dx,y+dy,rz,'roof',['#941F1A','#CA392B','#D64B35'],.006,target,dy,.32*j,dx*j);
 }
 const roller=group('Inert segmented dark prop by the right side of the door',props,1.179,.237,1.155);roller.rotation.y=.315;roller.scale.set(1.07,1.205,1.01);
 polyBar('Low multi-faceted barrel-shaped training weight',[
  [-.006,0,.249,.082],[-.003,.007,.186,.146],[.001,.014,.095,.162],[.006,.020,-.121,.165],[.004,.028,-.266,.128],[.003,.027,-.289,.087]],
  'iron',['#242B32','#414A56','#697481','#79828C','#38414A','#363D45'],roller,detail?12:8);
 if(detail){
   block('Broad scuffed gray facet on ground prop',.143,.021,.249,-.026,.160,-.026,'iron',
     ['#515B66','#646D79','#7F8791','#86909A'],.012,roller,.083,.042,-.045);
 }
 for(const z of [-.181,.140]){
  polyBar('Dark metal end ring on the training prop',[[.003,.014,z-.026,.178],[.006,.016,z-.019,.191],[.006,.016,z+.025,.191],[.003,.016,z+.033,.172]],
    'iron',['#242A32','#343B45','#444E58','#59616C'],roller,detail?12:8);
 }
 polyBar('Small dull iron ball by the prop',[[1.368,.019,1.307,.046],[1.368,.053,1.307,.074],[1.368,.112,1.307,.061],[1.368,.145,1.307,.027]],'iron',dark,props,detail?10:6);
 for(const [x,z,k] of [[-.242,1.278,0],[-.322,1.264,1]]){
   const o=block('Small chipped magenta foot by entry',.12,.123,.113,x,.014,z,'accent',pink,.028,props,k*.19,.12,k*.44);
 }
 const assembly=new T.Group();assembly.name='Ground centered tile-fit geometry';
 for(const o of [...root.children])assembly.add(o);
 root.add(assembly);assembly.scale.set(.950,1,.978);assembly.position.set(-.014,.010,-.007);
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
  for(const [key,d] of store)make(key+' · Barracks 15 material batch',d.p,d.c,key,root,d.n,d.f).userData.partNames=d.parts;
  templates.set(detail,root);
 }
 return batch?root.clone():root;
}
export function instanceBarracks15(T,placements,{detail=true}={}){
 if(!Array.isArray(placements)||placements.some(x=>!x?.isMatrix4))throw new TypeError('Expected THREE.Matrix4 tile placements');
 const g=new T.Group();g.name='Barracks 15 · instanced tile placements';if(!placements.length)return g;
 const template=createBarracks15(T,{detail}),M=new T.Matrix4();template.updateMatrixWorld(true);
 for(const src of template.children){
  const o=new T.InstancedMesh(src.geometry,src.material,placements.length);o.name=src.name;o.castShadow=src.castShadow;o.receiveShadow=src.receiveShadow;
  placements.forEach((m,i)=>o.setMatrixAt(i,M.multiplyMatrices(m,src.matrixWorld)));o.instanceMatrix.needsUpdate=true;
  o.computeBoundingSphere();o.computeBoundingBox();g.add(o);
 }
 return g;
}
