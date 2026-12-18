// Barracks 15 far-distance companion; original procedural construction, no game assets.
// Separate from the released Barracks 15 module. Axis, scale and Matrix4 API are unchanged.
export const barracks15FarSpec=Object.freeze({id:'barracks-15',level:15,townHall:13,footprint:Object.freeze([3,3]),origin:Object.freeze([0,0,0]),front:'+Z',unitsPerTile:1,approximateDisplayHeight:3.13,state:'idle',lod:'far'});
const shared=new WeakMap();
// Vertex-color calibration was tested against the immutable v1 under the same key and hemisphere.
const tint={wood:[1.054,1.056,1.038],roof:[1.058,1.174,1.199],frontSlope:[1.093,1.204,1.207],backSlope:[1.031,1.159,1.178]};
const surfaces={stone:[.95,0,0],teal:[.82,.08,0],wood:[.94,0,0],roof:[.89,0,0],iron:[.755,.145,0],cloth:[.97,0,0],accent:[.79,.04,0],eye:[1,0,1]};
function makeMaterial(T){
 const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:1,metalness:0});
 mat.name='Barracks 15 · shared far material';
 // Per-zone v1 BRDF values, in one triangle batch. Keep the yellow eye unlit.
 // Only the broad face palette is modeled here: no texture reads or procedural noise.
 mat.customProgramCacheKey=()=> 'barracks15far-surface-v1';
 mat.onBeforeCompile=shader=>{
  shader.vertexShader=shader.vertexShader
   .replace('#include <common>','#include <common>\nattribute vec3 surface; varying vec3 b15Surface;')
   .replace('#include <begin_vertex>','#include <begin_vertex>\nb15Surface=surface;');
  shader.fragmentShader=shader.fragmentShader
   .replace('#include <common>','#include <common>\nvarying vec3 b15Surface;')
   .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=b15Surface.x;')
   .replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nmetalnessFactor=b15Surface.y;')
   .replace('#include <opaque_fragment>','outgoingLight=mix(outgoingLight,diffuseColor.rgb,b15Surface.z);\n#include <opaque_fragment>');
 };
 return mat;
}
function makeGeometry(T){
 const root=new T.Group();root.name='Barracks · Level 15 (far)';root.userData={...barracks15FarSpec};
 const parts=[],solid=[],closedLofts=[],C=h=>new T.Color(h),V=(...x)=>new T.Vector3(...x);
 const rand=x=>{const f=Math.sin(5.17+57.293*x)*45531.98;return f-Math.floor(f);};
 const group=(name,parent=root,x=0,y=0,z=0)=>{const n=new T.Group();n.name=name;n.position.set(x,y,z);parent.add(n);return n;};
 const oct=(w,d,q=Math.min(w,d)*.12)=>[[-w/2+q,-d/2],[w/2-q,-d/2],[w/2,-d/2+q],[w/2,d/2-q],[w/2-q,d/2],[-w/2+q,d/2],[-w/2,d/2-q],[-w/2,-d/2+q]];
 const lift=(shape,mx,mz,dx=0,dz=0)=>shape.map(([x,z])=>[x*mx+dx,z*mz+dz]);
 function make(name,p,c,key,parent=root){
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.computeVertexNormals();
  // These assembly nodes only hold transforms. No temporary render materials are allocated.
  const o=new T.Object3D();o.geometry=g;o.name=name;parent.add(o);parts.push([o,key]);return o;
 }
 function loft(name,rings,palette,key,parent=root,salt=0,openTop=false){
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
  for(const j of openTop?[0]:[0,rings.length-1]){
   const [y,a]=rings[j];for(const t of T.ShapeUtils.triangulateShape(a.map(([x,z])=>new T.Vector2(x,z)),[])){
     const [i,k,l]=t.map(x=>a[x]),sgn=(k[0]-i[0])*(l[1]-i[1])-(k[1]-i[1])*(l[0]-i[0]);
     if((sgn>0&&j)||(sgn<0&&!j))t.reverse();
     for(const q of t)v(a[q],y,.939+.10*rand(salt+4.67*q),j?colors.length-1:0);
   }
  }
  const node=make(name,p,c,key,parent);
  if(!openTop&&/Chipped irregular main stone plinth|Closed sculpted underjaw|Angular dragon helm|Oblique charcoal jaw guard|Faceted snout and daylight edge|Stepped metal crest seat|Stepped angular tower stone|Sculpted rising steel jaw plate/.test(name))closedLofts.push(node);
  return node;
 }
 function block(name,w,h,d,x,y,z,key,colors,bevel=.04,parent=root,rz=0,rx=0,ry=0){
  const b=Math.min(w*.16,h*.28,d*.16,bevel);
  const P=[[-w/2,-d/2],[w/2,-d/2],[w/2,d/2],[-w/2,d/2]];
  const cast=/Wide corner|eave shingle/i.test(name);
  const facetedEave=/eave shingle/i.test(name);
  const cut=cast?Math.max(b,Math.min(w,d)*.04):0,A=cast?oct(w,d,cut):P;
  const rings=facetedEave?[[0,A],[h-b,A],[h,lift(A,(w-b*1.6)/w,(d-b*1.6)/d)]]:[[0,A],[h,A]];
  const tones=facetedEave?[colors[1],colors[2],colors.at(-1)]:[colors[1]??colors[0],colors.at(-1)];
  const r=loft(name,rings,tones,key,parent,x*18+z*27+y*83);
  r.position.set(x,y,z);r.rotation.set(rx,ry,rz);solid.push({mesh:r,w:w/2,d:d/2,h:facetedEave?h-b:h,cut});return r;
 }
 const timber=['#4B2A1B','#6F4127','#925C33','#A67143'];
 const teal=['#152328','#233743','#344B51','#405B60'],pink=['#703B60','#A04A72','#BD5D8F','#CF7B9F'];
 const slate=['#363346','#514C65','#77728D','#837E9E'];
 function colorPlane(name,w,d,height,parent,x,y,z,key,baseHue,paint){
  const edge=Math.min(.024,height*.24);
  const slab=(ww,dd)=>[[-ww/2,-dd/2],[ww/2,-dd/2],[ww/2,dd/2],[-ww/2,dd/2]];
  const body=loft(name,[[0,slab(w*.98,d*.98)],[edge,slab(w,d)],[height-edge,slab(w,d)],[height,slab(w-edge*2,d-edge*2)]],baseHue,key,parent,16,true);
  body.position.set(x,y,z);
  const p=[],c=[],f=w-edge*2,D=(d-edge*2)/2;
  const v=(X,Z,hex,fade)=>{p.push(X,height,Z);const q=C(hex).multiplyScalar(fade);c.push(...q.toArray());};
  for(let i=0;i<paint.length-1;i++){
   const [u,u0,u1]=paint[i],[k,k0,k1]=paint[i+1],a=(u-.5)*f,b=(k-.5)*f;
   for(const [X,Z,H,F] of [[a,-D,u0,.933],[a,D,u1,1.011],[b,D,k1,.984],[a,-D,u0,.933],[b,D,k1,.984],[b,-D,k0,.948]])v(X,Z,H,F);
  }
  const plane=make(name+' · painted face',p,c,key,parent);plane.position.copy(body.position);
  return body;
 }
 function beam(name,a,b,w,d,key,palette,parent=root){
  const av=V(...a),bv=V(...b),dir=bv.clone().sub(av),h=dir.length();
  const o=block(name,w,h,d,...av.toArray(),key,palette,Math.min(.029,w*.145),parent);o.quaternion.setFromUnitVectors(V(0,1,0),dir.normalize());return o;
 }
 function polyBar(name,nodes,key,colors,parent=root,sides=6,hollow=false){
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
  return o;
 }
 const pl=group('Solid lower masonry and path');
 const sill=[[-.96,-.991],[.84,-1.008],[1.062,-.793],[1.024,.743],[.883,.971],[.387,1.029],[-.209,.984],[-.282,.938],[-.885,.958],[-1.092,.793],[-1.059,-.817]];
 const base=loft('Chipped irregular main stone plinth',[[.008,lift(sill,.918,.926)],[.068,lift(sill,1,1)],[.218,lift(sill,.968,.978,.008,.005)],[.279,lift(sill,.92,.935,.008,.005)]],
   ['#45434B','#66636A','#8A8584','#9C9890'],'stone',pl,15);base.position.set(.326,.015,-.08);
 for(const x of [-.619,1.248])block('Lower pink side-foot trim',.146,.112,1.94,x,.232,-.078,'accent',pink,.024,pl);
 block('Pink rear-foot trim',1.947,.112,.158,.33,.232,-.958,'accent',pink,.024,pl);
 for(const x of [-.48,1.042])block('Short pink porch-foot trim outside the entrance',.317,.112,.155,x,.232,.812,'accent',pink,.024,pl);
 // Five closed, broad ground stones. No micro paving grain or chipped flakes.
 for(const [i,x,z,w,d,Y] of [[0,.03,1.14,.42,.30,.132],[1,.43,1.17,.36,.32,.115],[2,.70,1.16,.29,.25,.123],[3,.27,1.34,.34,.24,.105],[4,.55,1.36,.32,.25,.098],[5,-.04,1.33,.25,.27,.073]]){
  if(i===5)continue; // stays occluded behind magenta foot and gray stone at working scale.
  const a=oct(w,d,Math.min(w,d)*(.17+.08*rand(i))).map(([u,v],j)=>[u+(rand(i*5.6+j)-.51)*.047,v+(rand(i*13+j)-.49)*.038]);
  const q=loft('Simplified entrance stone',[[.001,a],[Y,lift(a,.901,.891,.007,-.005)]],
     ['#66636A',['#938F88','#99958E','#A19B91'][i%3]],'stone',pl,i*7.3);
  q.position.set(x+.005,.009,z-.047);q.rotation.y=(rand(i)-.48)*.48;
 }
 const cabin=group('Enclosed teal cabin and supported doorway',root,.094,.016,-.049);cabin.scale.set(.895,1.052,.963);
 block('Solid slate rear cabin wall',1.88,1.10,.22,.35,.302,-.952,'teal',teal,.059,cabin);
 for(const [n,h] of [[.47,.045],[.704,.058],[.932,.048]])block('Rear teal casing course',1.69,h,.042,.342,n,-1.069,'teal',['#192A30','#2A3D46','#344954'],.010,cabin);
 block('Interior dark door backstop',1.33,.90,.18,.41,.282,.349,'teal',['#111718','#141C22','#1D2A2E','#283638'],.033,cabin);
 // One dark warm jamb plane with thickness, substituting for the original three interior boards.
 block('Recessed warm door reveal',.203,.79,.042,.711,.355,.466,'wood',
    ['#342721','#433128','#573C2E','#61432F'],.006,cabin,0,0,-.09);
 block('Interior threshold with actual depth',1.20,.111,.76,.52,.251,.696,'stone',['#2B292C','#39383F','#4A474B','#595555'],.032,cabin);
 for(const x of [-.58,1.16]){
  block('Side wall closing return',.233,1.15,1.79,x,.325,-.053,'teal',teal,.059,cabin);
  block('One continuous dark side strap',.255,.079,1.779,x,.687,-.042,'teal',['#16252C','#283C43','#344B51'],.019,cabin);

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
 block('Upper teal lintel supporting roof',1.945,.20,.24,.34,1.283,.82,'teal',teal,.053,cabin);
 const roof=group('Red board roof with deep steel fascias',root,.023,0,0);
 const ridge=-.508,roofY=1.819,depthF=1.251,depthR=.587,frontLean=.189,backLean=-.495;
 function pitch(sign){
   const l=sign>0?depthF:depthR,angle=sign>0?frontLean:backLean,zc=ridge+sign*l*.50;
   const q=group(sign>0?'Front red roof pitch':'Rear red roof pitch',roof,.28,roofY-Math.sin(Math.abs(angle))*l*.51,zc);q.rotation.x=angle;
   block('Solid underside closing red roof pitch',2.10,.162,l,-.008,-.11,0,'teal',teal,.043,q);
   // Continuous roof plate spanning the original boards; oversized grain and seams are omitted.
   colorPlane('Continuous red roof slope',2.049,l+.054,.114,q,-.002,-.016,0,'roof',['#742E28','#98392D','#AE4234','#BF4B39'],[
    [0,'#C54B38','#D3533E'],[.174,'#C34C3A','#CA4F38'],[.204,'#A43E32','#AC3F31'],
    [.239,'#C9513C','#CE5440'],[.417,'#CC4E3B','#CA503A'],[.449,'#A74034','#AE4234'],
    [.491,'#C54B39','#CD513C'],[.665,'#C14A36','#C84C39'],[.707,'#AA4033','#AE4132'],
    [.746,'#C14A37','#C94F3A'],[.861,'#C34A38','#C9503C'],[.897,'#AC4133','#AC4335'],
    [.937,'#C94D3A','#D25340'],[1,'#C64B39','#CB513D']]);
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
    const x=-.755+.498*i,j=rand(i+1.7);block('Individual lavender slate eave shingle',.494-(j*.023),.164,.311,x,-.010+.018*(j-.5),z+.054*(q===front?1:-1),'iron',slate,.026,q,0,0,(j-.5)*.05);
   }
   if(q===front)for(const x of [-.765,.757])block('Saturated pink eave wrap',.151,.205,.377,x,.012,z+.068,'accent',['#793D64','#BF638E','#D576A8','#E593B9'],.034,q);
   if(q===front)for(const x of [-1.108,1.112]){
     const outer=oct(.345,.361,.042), inner=oct(.177,.175,.017);
     const g=loft('Chipped slate socket body',[[.010,outer],[.218,outer]],slate,'iron',q,x,true);
     g.position.set(x,0,z+.063);
     const p=[],c=[],rim=C('#64667E'),innerC=C('#242C39'),well=C('#222C35');
     const v=(a,y,col,f=1)=>{p.push(x+a[0],y,z+.063+a[1]);c.push(col.r*f,col.g*f,col.b*f);};
     for(let i=0;i<outer.length;i++){
      const j=(i+1)%outer.length,A=outer[i],B=outer[j],a=inner[i],b=inner[j],light=.91+rand(i+x)*.105;
      // Shallow well punched into the top; the lip and its floor share edges.
      v(A,.218,rim,light);v(a,.218,rim,light*.826);v(B,.218,rim,light);
      v(B,.218,rim,light);v(a,.218,rim,light*.826);v(b,.218,rim,light*.826);
      v(a,.218,rim,light*.826);v(a,.158,innerC);v(b,.218,rim,light*.826);
      v(b,.218,rim,light*.826);v(a,.158,innerC);v(b,.158,innerC);
     }
     for(let i=1;i<inner.length-1;i++){v(inner[0],.158,well);v(inner[i+1],.158,well);v(inner[i],.158,well);}
     make('Real low-poly eave socket lip and floor',p,c,'iron',q);
   }
 }
 const deck=group('Shingled rock tower, suspended platform and ladder',root,-.031,0,-.253);
 const rF=[[-.417,-.292],[-.184,-.473],[.285,-.411],[.448,-.188],[.408,.228],[.305,.433],[-.075,.496],[-.391,.319]];
 const rx=-1.040,rz=.075;
 // Tapered, interlocking bands keep the original ladder-side rock silhouette.
 // The rear is closed like the v1 reconstruction. Tiny slate overlays are omitted.
 const high=[.017,.382,.745,1.129,1.536];
 for(let i=0;i<4;i++){
  const a=high[i],b=high[i+1],scale=.978-i*.026;
  const q=rF.map(([x,z],k)=>[x*(scale+.06)+(rand(i*13+k)-.5)*.109,z*(scale+.07)+(rand(i*4+k)-.5)*.091]);
  const o=loft('Stepped angular tower stone',[[a,lift(q,1.02,.98)],[a+.067,q],
    [b,lift(q,.939,.915,.006,.002)]],
    i===1?['#252D35','#454956','#737487']:['#252930','#353C45','#60657A'],'iron',deck,15+i);
  o.position.set(rx,0,rz-.04);
 }
 block('Magenta timber-platform band',.992,.156,1.112,rx+.048,1.536,.069,'accent',pink,.042,deck);
 const plates=[
   {p:[[-.165,-.110],[.129,-.108],[.068,.032],[-.074,.147]],x:-1.289,y:.311,z:.234,s:.91},
   {p:[[-.139,-.098],[.090,-.116],[.083,.044],[-.107,.118]],x:-1.298,y:.658,z:.132,s:.96},
   {p:[[-.152,-.084],[.142,-.110],[.078,.070],[-.097,.094]],x:-1.289,y:1.025,z:.074,s:1.026}
 ];
 for(const {p,x,y,z,s} of plates){
   // Broad jagged triangles only. Their recessed bases anchor to the side-tower.
   const poly=[[-.117,-.134],[.134,-.054],[.074,.061],[-.118,.146]];
   const o=loft('Broad chipped slate triangle on the tower shoulder',[[0,lift(p,.95,.99)],[.067,poly],[.189,lift(poly,.80,.76,.006,.003)]],
     ['#313747','#566277','#69758A'],'iron',deck,13*s);
   o.position.set(x,y,z);o.rotation.set(.126*s,.091*s,Math.PI/2-.080*s);o.scale.set(s,1,s);

 }
 colorPlane('Continuous board deck',.960,1.249,.145,deck,-1.008,1.661,.030,'wood',['#4B2A1B','#694025','#8C5835','#926039'],[
  [0,'#9C693E','#9F6A3E'],[.286,'#A36C41','#A06A3F'],[.316,'#744C2B','#764B2E'],[.348,'#A36C3D','#9D6B3C'],
  [.611,'#9C663C','#9F693E'],[.647,'#75492D','#7C4B2E'],[.691,'#A3693E','#A4693F'],[1,'#A66C41','#A16A40']]);
 const ladder=group('Open timber ladder, attached below the deck',deck);
 const lz=y=>1.205-.330*y;
 for(const x of [-1.311,-.733])beam('Worn continuous sloping ladder rail',[x,.013,lz(0)],[x,1.775,lz(1.78)],.139,.133,'wood',timber,ladder);
 for(let j=0;j<4;j++){
  const y=.172+.354*j+[0,.012,-.016,.002][j],z=lz(y)+.015,q=rand(j+4);
  block('Thick uneven ladder step',.677+(q-.5)*.037,.164+(q-.5)*.026,.177,-1.025+(q-.5)*.014,y,z,'wood',
     j%2?timber:['#644126','#7F4E2E','#9B643D','#AB754B'],.026,ladder,(q-.5)*.065,-.163);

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
   ['#465164','#5B667A','#717C91','#7E889D','#8D96A7'],'iron',helm,6.7);
 const crown=helm.getObjectByName('Angular dragon helm with closed sculpted brow');
 const aC=crown.geometry.attributes.position;
 for(let i=0;i<aC.count;i++){
   const X=aC.getX(i),Y=aC.getY(i),Z=aC.getZ(i),f=Math.max(0,Math.min(1,(Y-.47)*3.8));
   aC.setY(i,Y+f*(-.202*Z+.019*Math.max(0,1-Math.abs(X)*4)));
 }
 crown.geometry.computeVertexNormals();
 block('Thin chipped steel slope above the eye',.443,.068,.237,-.012,.622,.219,'iron',
  ['#555C6D','#667184','#7B889A','#8D97A8'],.032,helm,.04,.384,-.06);
 loft('Oblique charcoal jaw guard joining the bright cheek seam',
    [[.182,lift(sk,.888,.687,.002,.073)],[.228,lift(sk,.874,.800,.006,.098)],[.305,lift(sk,.865,.868,.007,.119)],[.342,lift(sk,.761,.838,.002,.109)]],
   ['#282D38','#353D4C','#4E566B','#666F81'],'iron',helm,41);
 const muzzle=group('Projecting faceted silver muzzle assembly',helm,.059,.439,.404);
 const mz=[[-.202,-.142],[.167,-.145],[.195,-.093],[.173,.124],[.093,.172],[-.081,.161],[-.175,.097],[-.215,-.029]];
 loft('Faceted snout and daylight edge',[[0,lift(mz,.83,.84,0,.02)],[.063,lift(mz,1.04,1.085)],[.129,lift(mz,1.008,.947,-.01,-.013)],[.160,lift(mz,.749,.637,-.017,-.029)]],
    ['#3D4556','#6A7588','#828B9F','#9EA6B6'],'iron',muzzle,3.96);
 for(const k of [-1,1]){
  const a=[k*.347,.371,.335],b=[k*.262,.333,.429],d=[k*.181,.374,.509],width=.013;
  const vertices=[],colors=[];
  const emit=(x,y,i)=>{const c0=C(i?'#8A95A7':'#69768A');
   for(const v of k<0?[x,[y[0],y[1]-width,y[2]+.005],y]:[x,y,[y[0],y[1]-width,y[2]+.005]]){
    vertices.push(...v);colors.push(...c0.toArray());
   }
  };
  emit(a,b,0);emit(b,d,1);make('Subtle cold cheek edge',vertices,colors,'iron',helm);
 }
 for(const k of [-1,1]){
  const x=k*.391;
  const eye=group('Separate recessed glowing yellow eye and brow',helm,x,.570,.183);
  eye.rotation.y=k*1.166;eye.rotateX(-.28);
  const S=[[-.161,.014],[-.122,-.033],[-.036,-.052],[.083,-.035],[.152,.014],[.061,.030],[-.014,.030]];
  const poly=(name,P,z,key,pal,o)=>{const p=[],c=[],co=C(pal);for(let i=1;i<P.length-1;i++)for(const j of [0,i,i+1]){p.push(P[j][0],P[j][1],z);c.push(co.r,co.g,co.b);}
    return make(name,p,c,key,o);};
  poly('Dark eye recess shape',S,.052,'iron','#20252D',eye);
  const E=S.map(([a,b])=>[.87*a+.012,b*.74-.004]);poly('Broken bright yellow eye slit',E,.054,'eye','#F9DB4B',eye);
  const cheek=group('Angular lower cheek plate and bright chipped rim',helm,k*.306,.272,.311);
  cheek.rotation.y=k*.489;
  const wing=[[-.096,-.116],[.089,-.139],[.130,-.065],[.109,.123],[-.026,.164],[-.127,.043]];
  loft('Sculpted rising steel jaw plate',[[0,lift(wing,.87,.84)],[.048,wing],[.124,lift(wing,.915,.856,.016,.016)],[.170,lift(wing,.75,.650,.023,.037)]],
   ['#212936','#444B5C','#565F73','#777F93'],'iron',cheek,2+k);
  // Faceted, bent plate horns: a thick root, swept rail, sharply raised fin, and bevels on each edge.
  const P=k<0?[[-.283,.663],[-.465,.666],[-.675,.683],[-.731,.749],[-.739,1.060],
          [-.707,1.092],[-.640,.892],[-.583,.791],[-.478,.766],[-.322,.770]]:
        [[.294,.631],[.451,.651],[.518,.708],[.531,.805],[.491,.931],[.372,.982],
          [.333,.953],[.419,.854],[.413,.769],[.307,.749]];
  const avg=P.reduce(([x,y],[u,v])=>[x+u/P.length,y+v/P.length],[0,0]);
  const Z=k<0?-.136:-.285;
  const hP=[],hC=[],col=[C('#45516A'),C('#647087'),C('#79879A'),C('#A7AFBD')];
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

 }
 const pole=group('Supported roof windsock with red canvas and neck ring',root,1.147,1.655,-.420);pole.scale.set(.96,1.420,1.041);pole.rotation.y=-.67;
 polyBar('Stepped mounting collar',[[0,0,0,.11],[0,.045,0,.118],[0,.102,0,.091],[0,.142,0,.058]],'teal',teal,pole,6);
 polyBar('Tapered mast',[[0,.106,0,.050],[0,.958,0,.034]],'teal',teal,pole,5);
 polyBar('Silver pole finial',[[0,.891,0,.030],[0,.963,0,.084],[0,1.033,0,.024]],'iron',['#706876','#A49DB1','#C9C2D5'],pole,7);
 beam('Windsock stand-off',[.015,.799,0],[.225,.793,.019],.026,.029,'teal',teal,pole);
 polyBar('Open windsock with original red–cream–red bands',[[.177,.795,.018,.152,1.06,.30],[.262,.767,.048,.164,1.04,.38],[.352,.695,.091,.145,1.03,.43],[.434,.563,.150,.132,.94,.43],[.482,.371,.194,.095,.90,.2]],'cloth',['#E24937','#D34C3A','#DCD0B9','#D74A36','#C8352D'],pole,7,true);
 const props=group('Static training clutter fixed to the entrance');
 const target=group('Red-rimmed wooden training target',props,-.351,.521,1.013);target.rotation.set(-.177,.173,.133);target.scale.set(1.065,1.065,1);
 function targetFace(){
  const p=[],c=[],n=8;
  const pt=(i,r,z)=>[Math.cos(i*2*Math.PI/n)*r,Math.sin(i*2*Math.PI/n)*r,z];
  const tri=(P,h)=>{const C0=C(h);for(const a of P){p.push(...a);c.push(...C0.toArray());}};
  const bands=[[0,.147,'#A86443'],[.147,.192,'#CBB07D'],[.192,.255,'#A5432D']];
  for(let i=0;i<n;i++){
    for(const [lo,hi,h] of bands){const a=pt(i,hi,.044),b=pt(i+1,hi,.044),d=pt(i,lo,.044),e=pt(i+1,lo,.044);tri([a,b,d],h);if(lo)tri([b,e,d],h);}
    const a=pt(i,.255,.044),b=pt(i+1,.255,.044),d=pt(i,.244,-.029),e=pt(i+1,.244,-.029);
    tri([b,a,d],'#783C2F');tri([b,d,e],'#713E30');tri([e,d,[0,0,-.029]],'#67452F');
  }
  make('Low-facet target and baked-in rings',p,c,'wood',target);
 }
 targetFace();
 const roller=group('Inert segmented dark prop by the right side of the door',props,1.179,.237,1.155);roller.rotation.y=.315;roller.scale.set(1.07,1.205,1.01);
 polyBar('Dark faceted training weight by the door',[[-.006,0,.240,.082],[-.003,.008,.178,.170],[.003,.016,.078,.158],[.004,.022,-.145,.165],[.004,.024,-.190,.175],[.003,.027,-.289,.087]],'iron',['#282F3A','#3B4555','#5C6676','#4F596A','#343D4B','#3A414C'],roller,7);
 for(const [x,z,k] of [[-.243,1.277,0],[-.321,1.264,1]])block('Tiny but visible magenta toe',.119,.115,.107,x,.014,z,'accent',pink,.022,props,k*.19,.12,k*.44);
 const assembly=new T.Group();assembly.name='Ground centered tile-fit geometry';
 for(const o of [...root.children])assembly.add(o);
 root.add(assembly);assembly.scale.set(.950,1,.978);assembly.position.set(-.014,.010,-.007);
 {
  root.updateMatrixWorld(true);
  const pos=[],nrm=[],col=[],modes=[],idx=[],lookup=new Map(),N=V(),nm=new T.Matrix3();
  const roles={};let hiddenTriangles=0;
  const interior=solid.map(b=>({...b,worldToLocal:b.mesh.matrixWorld.clone().invert(),
   bounds:new T.Box3(V(-b.w,0,-b.d),V(b.w,b.h,b.d)).applyMatrix4(b.mesh.matrixWorld)}));
  const A=V(),B=V(),C3=V(),Q=V(),epsilon=.003;
  // A closed loft can hide a triangle only if all its points are strictly inside
  // its half-space kernel. Concave courses with no stable kernel are skipped.
  const kernels=[];
  for(const mesh of closedLofts){
   const g=mesh.geometry,p=g.attributes.position,planes=[],seen=new Set();
   g.computeBoundingBox();const midpoint=g.boundingBox.getCenter(V());
   let valid=true;
   for(let k=0;k<p.count;k+=3){
    A.fromBufferAttribute(p,k);B.fromBufferAttribute(p,k+1);C3.fromBufferAttribute(p,k+2);
    const plane=new T.Plane().setFromCoplanarPoints(A,B,C3);
    if(plane.normal.lengthSq()<.8||plane.distanceToPoint(midpoint)>-epsilon){valid=false;break;}
    const sig=[...plane.normal.toArray(),plane.constant].map(x=>Math.round(x*1e5)).join(':');
    if(!seen.has(sig)){planes.push(plane);seen.add(sig);}
   }
   if(valid)kernels.push({mesh,planes,worldToLocal:mesh.matrixWorld.clone().invert(),bounds:g.boundingBox.clone().applyMatrix4(mesh.matrixWorld)});
  }
  function isInsideSolid(a,b,c,owner){
   for(const region of interior){
    if(region.mesh===owner||!region.bounds.containsPoint(a)||!region.bounds.containsPoint(b)||!region.bounds.containsPoint(c))continue;
    let inside=true;
    for(const point of [a,b,c]){
     Q.copy(point).applyMatrix4(region.worldToLocal);
     if(Q.y<=epsilon||Q.y>=region.h-epsilon||Math.abs(Q.x)>=region.w-epsilon||Math.abs(Q.z)>=region.d-epsilon||
        Math.abs(Q.x)+Math.abs(Q.z)>=region.w+region.d-region.cut-epsilon){
      inside=false;break;
     }
    }
    if(inside)return true;
   }
   for(const region of kernels){
    if(region.mesh===owner||!region.bounds.containsPoint(a)||!region.bounds.containsPoint(b)||!region.bounds.containsPoint(c))continue;
    let inside=true;
    for(const point of [a,b,c]){
     Q.copy(point).applyMatrix4(region.worldToLocal);
     if(region.planes.some(plane=>plane.distanceToPoint(Q)>-epsilon)){inside=false;break;}
    }
    if(inside)return true;
   }
   return false;
  }
  for(const [o,key] of parts){
   const p=o.geometry.attributes.position,n=o.geometry.attributes.normal,c=o.geometry.attributes.color;
   nm.getNormalMatrix(o.matrixWorld);
   const S=surfaces[key].map(i=>Math.round(i*255));
   const zone=/Continuous red roof slope/.test(o.name)?o.parent.name.startsWith('Front')?'frontSlope':'backSlope':key;
   const gain=tint[zone]??[1,1,1];
   roles[o.name]??=0;
   for(let t=0;t<p.count;t+=3){
    A.fromBufferAttribute(p,t).applyMatrix4(o.matrixWorld);
    B.fromBufferAttribute(p,t+1).applyMatrix4(o.matrixWorld);
    C3.fromBufferAttribute(p,t+2).applyMatrix4(o.matrixWorld);
    // Drop only triangles strictly buried inside some other convex solid block.
    // This does not remove an exterior facet, a seam edge or an underside skin.
    if(isInsideSolid(A,B,C3,o)){hiddenTriangles++;continue;}
    roles[o.name]++;
    for(let j=0;j<3;j++){
     const i=t+j;
     const P=j===0?A:j===1?B:C3;
     N.fromBufferAttribute(n,i).applyNormalMatrix(nm);
     const xyz=[P.x,P.y,P.z].map(x=>Math.round(x*1e6)/1e6);
     const normal=[N.x,N.y,N.z].map(x=>Math.round(32767*x));
     const color=[c.getX(i),c.getY(i),c.getZ(i)].map((x,i)=>Math.round(65535*Math.max(0,Math.min(1,x*gain[i]))));
     const cacheKey=[...xyz,...normal,...color,...S].join('/');
     let id=lookup.get(cacheKey);
     if(id===undefined){
      id=pos.length/3;lookup.set(cacheKey,id);
      pos.push(...xyz);nrm.push(...normal);col.push(...color);modes.push(...S);
     }
     idx.push(id);
    }
   }
   o.geometry.dispose();
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  g.setAttribute('normal',new T.Int16BufferAttribute(nrm,3,true));
  g.setAttribute('color',new T.Uint16BufferAttribute(col,3,true));
  g.setAttribute('surface',new T.Uint8BufferAttribute(modes,3,true));
  g.setIndex(idx);g.computeBoundingBox();g.computeBoundingSphere();
  g.userData.partTriangles=roles;g.userData.hiddenTrianglesRemoved=hiddenTriangles;
  return g;
 }
}
function cache(T){
 if(!shared.has(T))shared.set(T,{geometry:makeGeometry(T),material:makeMaterial(T)});
 return shared.get(T);
}
function shadowProps(mesh,options){
 mesh.castShadow=options.castShadow??true;
 mesh.receiveShadow=options.receiveShadow??true;
}
/** Build the one-mesh idle far variant. The caller supplies its existing Three.js namespace. */
export function createBarracks15Far(T,options={}){
 const root=new T.Group();root.name='Barracks · Level 15 (far)';root.userData={...barracks15FarSpec};
 const {geometry,material}=cache(T),m=new T.Mesh(geometry,material);
 m.name='Barracks 15 far · merged';shadowProps(m,options);root.add(m);
 return root;
}
/** Build one shared batch from the same Matrix4 placements accepted by Barracks 15 v1. */
export function instanceBarracks15Far(T,placements,options={}){
 if(!Array.isArray(placements)||placements.some(x=>!x?.isMatrix4))throw new TypeError('Expected THREE.Matrix4 tile placements');
 const root=new T.Group();root.name='Barracks 15 far · instanced tile placements';root.userData={...barracks15FarSpec};
 if(!placements.length)return root;
 const {geometry,material}=cache(T),m=new T.InstancedMesh(geometry,material,placements.length);
 m.name='Barracks 15 far · merged instances';shadowProps(m,options);
 placements.forEach((p,i)=>m.setMatrixAt(i,p));m.instanceMatrix.needsUpdate=true;
 m.computeBoundingBox();m.computeBoundingSphere();root.add(m);return root;
}
