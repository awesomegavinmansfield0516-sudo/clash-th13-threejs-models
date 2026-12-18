// Scratch-made display asset. All profiles and surface details are generated here.
export const darkElixirDrill9Spec=Object.freeze({id:'dark-elixir-drill-9',townHall:13,level:9,footprint:Object.freeze([3,3]),front:'+Z',origin:Object.freeze([0,0,0]),unitsPerTile:1,state:'idle'});
export function createDarkElixirDrill9(T,{detail=true,batch=true}={}){
 const g=new T.Group();g.name='Dark Elixir Drill 9';g.userData={...darkElixirDrill9Spec};
 const cache=new Map(),unit=new T.BoxGeometry(1,1,1);
 // Engine-native finishes, evaluated in each casting's own coordinates.
 const finishes=new WeakMap();
 function wear(base,type){
   let f=finishes.get(base);if(!f){f=new Map();finishes.set(base,f);}if(f.has(type))return f.get(type);
   const m=base.clone(),kind=type==='stone'?[.10,22,.096]:type==='gold'?[.053,40,.105]:[.072,31,.121];
   m.userData.finishKind=type;m.customProgramCacheKey=()=>`drill9-wear-${type}`;
   m.onBeforeCompile=s=>{
     s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n varying vec3 dw;')
       .replace('#include <begin_vertex>','#include <begin_vertex>\n dw=position;');
     s.fragmentShader=s.fragmentShader.replace('#include <common>',
       '#include <common>\n varying vec3 dw;\n float dHash(vec3 q){return fract(sin(dot(q,vec3(37.45,89.15,101.33)))*4531.54);}'
       +'\n float dNoise(vec3 s){vec3 i=floor(s),f=fract(s);f=f*f*(3.0-2.0*f);return mix(mix(mix(dHash(i),dHash(i+vec3(1,0,0)),f.x),mix(dHash(i+vec3(0,1,0)),dHash(i+vec3(1,1,0)),f.x),f.y),mix(mix(dHash(i+vec3(0,0,1)),dHash(i+vec3(1,0,1)),f.x),mix(dHash(i+vec3(0,1,1)),dHash(i+vec3(1,1,1)),f.x),f.y),f.z);}')
       .replace('#include <color_fragment>',`#include <color_fragment>\n
       vec3 field=dw*${kind[1].toFixed(1)};
       float gridFalloff=1.0-clamp(length(fwidth(field))*.62,0.0,.94);
       float scuff=dNoise(field), casting=dNoise(dw*vec3(10.1,5.6,10.1));
       diffuseColor.rgb*=1.0+${kind[0].toFixed(3)}*gridFalloff*(scuff-.50)+${kind[2].toFixed(3)}*(casting-.51);`);
   };
   f.set(type,m);return m;
 }
 const mat=(color,r=.78,m=0,e=0)=>{const k=[color,r,m,e].join(':');if(!cache.has(k))cache.set(k,new T.MeshStandardMaterial({color,roughness:r,metalness:m,emissive:e?color:0,emissiveIntensity:e}));return cache.get(k);};
 const add=(n,geo,m,p,x=0,y=0,z=0)=>{const o=new T.Mesh(geo,m);o.name=n;p.add(o);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;return o;};
 const box=(n,w,h,d,x,y,z,c,p=g)=>{const o=add(n,unit,mat(c),p,x,y,z);o.scale.set(w,h,d);return o;};
 const oct=(w,d,c)=>[[-w/2+c,-d/2],[w/2-c,-d/2],[w/2,-d/2+c],[w/2,d/2-c],[w/2-c,d/2],[-w/2+c,d/2],[-w/2,d/2-c],[-w/2,-d/2+c]];
 const V=q=>q.map(a=>new T.Vector2(...a));
 function profile(n,pts,depth,b,material,x=0,y=0,z=0,p=g,holes=[]){
   const s=new T.Shape(V(pts));for(const q of holes)s.holes.push(new T.Path(V(q).reverse()));
   const shape=new T.ExtrudeGeometry(s,{depth,bevelEnabled:b>0,bevelThickness:b,bevelSize:b,bevelSegments:1,steps:1,curveSegments:5});
   const m=typeof material==='string'?mat(material):material;
   return add(n,shape,n.includes('paver')?wear(m,'stone'):n.includes('brace')?wear(m,'iron'):m,p,x,y,z);
 }
 function slab(n,w,d,h,x,y,z,b,c,p=g){
   const o=profile(n,oct(w,d,Math.min(.16,Math.min(w,d)*.18)),h,b,c,x,y,z,p);o.rotation.x=-Math.PI/2;return o;
 }
 function loft(n,levels,colors,p=g){
   const poly=levels[0][1];
   const winding=poly.reduce((acc,[x,z],i)=>{const [xx,zz]=poly[(i+1)%poly.length];return acc+x*zz-z*xx;},0);
   if(winding<0)levels=levels.map(([y,pts])=>[y,pts.slice().reverse()]);
   const vs=[], cs=[];const push=(v,c,q=1)=>{vs.push(...v);const col=new T.Color(c).multiplyScalar(q);cs.push(col.r,col.g,col.b);};
   for(let j=0;j<levels.length-1;j++){
    const [y,l]=levels[j], [h,u]=levels[j+1];
    for(let i=0;i<l.length;i++){
     const k=(i+1)%l.length,c=colors[j],q=n==='Heavy tapering charcoal upright'?
        [.87,.98,1.15,.97,.98,.86,.93,.94][i%8]:
        [.82,.94,1.10,.92,1.01,.89,.98,.87][i%8];
     const a=[l[i][0],y,l[i][1]],b=[u[i][0],h,u[i][1]],d=[l[k][0],y,l[k][1]],e=[u[k][0],h,u[k][1]];
     for(const v of [a,b,e,a,e,d])push(v,c,q);
    }
   }
   for(const index of [0,levels.length-1]){
    const [y,poly]=levels[index];const tris=T.ShapeUtils.triangulateShape(V(poly),[]);
    for(const tri of tris){
     const [a,b,c]=tri.map(i=>poly[i]);const area=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
     if((index>0&&area>0)||(index===0&&area<0))tri.reverse();
     for(const i of tri)push([poly[i][0],y,poly[i][1]],colors[index]);
    }
   }
   const geom=new T.BufferGeometry();geom.setAttribute('position',new T.Float32BufferAttribute(vs,3));geom.setAttribute('color',new T.Float32BufferAttribute(cs,3));geom.computeVertexNormals();
   const m=new T.MeshStandardMaterial({vertexColors:true,roughness:n.includes('bronze')?.49:.74,metalness:n.includes('bronze')?.12:.03});
   const finish=n.includes('bronze')||n.includes('gold')?'gold':n.includes('slate')?'stone':n.includes('charcoal')?'iron':'';
   return add(n,geom,finish?wear(m,finish):m,p);
 }
 const iron='#45444A',slate='#57555D',bronze='#A27442',gold='#BF9429',glint='#E8B74B',dark='#2D2D2D';
 const X=.115,Z=.620,HX=.021,HZ=.553;
 const cyl=(n,t,b,h,x,y,z,c,p=g,N=detail?24:14,metal=.10)=>add(n,new T.CylinderGeometry(t,b,h,N),typeof c==='string'?mat(c,.56,metal):c,p,x,y,z);
 const fastener=(n,r,h,x,y,z,c,p=g)=>cyl(n,r*.86,r,h,x,y,z,c,p,6,.13);
 const ringed=(n,w,d,c,iw,id,depth,cut,y,x,z,shade,p=g)=>{
   const o=profile(n,oct(w,d,c),depth,cut,shade,x,y,z,p,[oct(iw,id,Math.min(.083,iw*.18))]);
   o.rotation.x=-Math.PI/2;return o;
 };
 const direction=(o,x,y,z)=>{o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(x,y,z).normalize());return o;};
 function goldLug(n,r,h,x,y,z,axis,p=g) {
   const o=cyl(n,r*.105,r,h,x,y,z,glint,p,4,.18);
   direction(o,...axis);o.rotateY(Math.PI*.25);return o;
 }
 // Square slate paving around an angular recessed opening; the bore itself sits above the layout plane.
 const pit=new T.Group();pit.name='Recessed extraction well and masonry surround';pit.position.set(X,0,Z);pit.scale.set(.850,1,.825);g.add(pit);
 ringed('Stone foundation ring with an actual opening',1.424,1.385,.059,1.16,1.102,.070,.016,.026,0,0,'#373439',pit);
 const stoneColors=['#74695D','#877B6E','#70665D','#84786A','#726962','#8A7E73','#766B64','#787169'];
 for(let side=0;side<4;side++){
   const shelf=new T.Group();shelf.rotation.y=side*Math.PI/2;pit.add(shelf);
   for(let j=0;j<3;j++){
     const x=(j-1)*.462+(j===1?.007:-.004),z=.598;
     const o=slab('Individually worn lip paver',j===1?.437:.420,.222,.071+(j%2)*.009,x,.119,z,.021,stoneColors[(j+2*side)%8],shelf);
     o.rotateZ(.018*Math.sin(j*3+side));
   }
 }
 const wall=new T.Group();wall.name='Sloped faceted interior of the well';pit.add(wall);
 const A=oct(1.081,1.030,.135),B=oct(.852,.838,.205),C=oct(.63,.55,.183);
 const floor=new T.Shape(V(C)),basin=add('Solid dark floor at the bottom of the inset pit',new T.ShapeGeometry(floor),mat('#2B282B',.90),wall,0,.018,0);
 basin.rotation.x=-Math.PI/2;
 const bevel=(cx,cz,rad,turn,shade)=>{
   const o=add('Dark faceted contour of the excavation',new T.IcosahedronGeometry(rad,detail?1:0),mat(shade,.81),wall,cx,rad*.33+.011,cz);
   o.rotation.y=turn;o.scale.set(1.21,.33,1.08);
 };
 bevel(.173,-.114,.242,.41,'#2A282C');
 bevel(.005,.138,.162,.86,'#2B282A');
 bevel(-.260,.108,.111,-.17,'#554B46');
 bevel(.255,-.231,.123,.68,'#49474B');
 const vv=[],cc=[];const l=(q,k)=>q.map(([x,z])=>[x,k,z]);
 for(const [step,a,b] of [[0,l(A,.146),l(B,.090)],[1,l(B,.090),l(C,.024)]]){
   for(let i=0;i<8;i++){
     const k=(i+1)%8,raw=step===0?['#5E5957','#989286','#6B6461','#4B4747','#403E42','#82766E','#6B6760','#56535B']:[
      '#2B2728','#594D4A','#474249','#26252B','#232128','#4B4248','#393439','#302F34'];
     const c=new T.Color(raw[i]);
     for(const q of [a[i],a[k],b[k],a[i],b[k],b[i]]){vv.push(...q);cc.push(c.r,c.g,c.b);}
   }
 }
 const well=new T.BufferGeometry();well.setAttribute('position',new T.Float32BufferAttribute(vv,3));well.setAttribute('color',new T.Float32BufferAttribute(cc,3));well.computeVertexNormals();
 add('Continuous dark inward-sloping stone surfaces',well,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.94}),wall);
 for(const [x,y,z,r,shade] of [[-.374,.101,-.280,.084,'#57514B'],[-.279,.120,-.376,.070,'#8D847B'],[.359,.089,-.231,.091,'#4B4849'],[-.393,.087,.210,.071,'#615A54']]){
  const chip=add('Faceted stone on the well’s chamfer',new T.IcosahedronGeometry(r,0),mat(shade,.96),wall,x,Math.max(y,r*.61+.008),z);chip.scale.set(.85,.61,1.12);chip.rotation.y=x*6;
 }
 // Two connected slate-and-bronze frame mounts. Far support is largely hidden by the head in the reference.
 for(const side of [-1,1]){
   const near=side<0,x=near?-.542:.848,z=near?-.466:-.415;
   const foot=new T.Group();foot.position.set(x,0,z);foot.name=near?'Near slate upright and armor foot':'Far bronze upright and recessed foot';g.add(foot);
   const scale=near?1.326:.534;
   loft(near?'Near broad gold armored heel':'Far fitted dark heel',
       [[.006,oct(.687,.686,.10)],[.079,oct(.773,.767,.145)],[.405,oct(.745,.704,.135)],[.597,oct(.579,.568,.097)]]
       .map(([y,h])=>[y,h.map(([x,z])=>[x*scale,z*scale])]),near?['#6D4F19','#97701F','#BC922B','#E0B947']:['#302B29','#4B453D','#716050','#8A7137'],foot);
   if(near)ringed('Raised beveled yellow edge where the slate meets the brass heel',.816,.795,.120,.623,.605,
      .053,.019,.544,0,0,'#DCAD36',foot);
   const seat=near?[[.387,oct(.562,.519,.069)],[.538,oct(.755,.674,.128)],[.632,oct(.692,.627,.090)]]:
     [[.373,oct(.536,.494,.066)],[.531,oct(.663,.574,.118)],[.624,oct(.587,.519,.065)]];
   loft('Slate foot saddle with a clearly exposed ledge',seat,['#3B3B40','#545052','#797069'],foot);
   const support=loft('Heavy tapering charcoal upright',[[.561,oct(.417,.441,.061)],[.728,oct(.379,.398,.062)],
     [1.342,oct(.332,.353,.060)],[1.690,oct(.393,.431,.074)]],['#55545A','#575764','#46444C','#4D4C55'],foot);
   support.scale.x=near?1.145:.87;support.scale.z=near?1.081:1;
   if(!near){support.rotation.x=-.063;support.rotation.z=.016;support.scale.y=1.10;}else{support.rotation.x=-.028;support.rotation.z=-.046;}
   if(near){
    const patch=box('Dark inset plate on near face of bright brass heel',.079,.242,.153,-.483,.443,.121,'#51545C',foot);
    patch.rotation.z=-.247;patch.rotation.y=-.10;
    for(const [dx,dy,dz,axis] of [[-.548,.472,-.260,[-.98,.11,.18]],[-.540,.263,-.026,[-.98,.09,.15]],[-.513,.295,.344,[-.86,.06,.49]]])
       goldLug('Pointed gold armor lug',.143,.214,dx,dy,dz,axis,foot);
   }
   const drum=new T.Group();drum.name=near?'Near eight-sided cast bearing':'Far eight-sided cast bearing';
   drum.position.set(near?x+.061:x+.131,near?1.704:1.860,near?z-.039:z+.020);drum.rotation.z=-Math.PI/2;g.add(drum);
   const rc=near?.403:.417;
   cyl('Thick octagonal casting around bearing',rc,rc*.96,near?.350:.292,0,0,0,'#4B4B52',drum,8,.09).rotateY(Math.PI/8);
   cyl('Chamfer-lit graphite outer hoop',rc*.945,rc,.092,0,side*(near?.158:.141),0,'#69666C',drum,8,.13).rotateY(Math.PI/8);
   const cheek=cyl('Ochre cheek inset in the cast bearing',rc*.715,rc*.845,.065,0,side*(near?.206:.194),0,
     new T.MeshStandardMaterial({vertexColors:true,roughness:.54,metalness:.13}),drum,8,.14);
   const P=cheek.geometry.attributes.position,colors=[];
   for(let i=0;i<P.count;i++){
      const xx=P.getX(i),zz=P.getZ(i),r=Math.hypot(xx,zz);
      const edge=T.MathUtils.smoothstep(r,rc*.51,rc*.83),top=T.MathUtils.clamp(.53-xx*1.84+zz*.54,0,1);
      const C=new T.Color('#795927').lerp(new T.Color('#A77B3C'),top);
      C.lerp(new T.Color('#C39355'),.33*edge*(.24+.76*top));
      colors.push(C.r,C.g,C.b);
   }
   cheek.geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3));cheek.rotateY(Math.PI/8);
   direction(fastener('Pewter axle head seated in ochre cheek',.112,.051,0,side*(near?.244:.232),0,'#575E66',drum),0,side,0);
   direction(fastener('Small lighter bevel on the exposed axle end',.092,.018,0,side*(near?.272:.259),0,'#73777B',drum),0,side,0);
   const shades=['#82777C','#BCA491','#C1A995','#756760'];
   for(let i=0;i<8;i++){
     const a=(i+.5)*Math.PI/4,w=.241,h=near?.224:.192;
     const o=box('Segmented worn surface in outer bearing hoop',w,h,.068,Math.sin(a)*rc*.916,0,Math.cos(a)*rc*.916,shades[i%4],drum);
     o.rotation.y=a;
   }
   for(const a of [-1.41,-.84,-.25])goldLug('Broad triangular gold bearing tooth',.105,.144,Math.sin(a)*(rc+.033),0,Math.cos(a)*(rc+.033),[Math.sin(a),0,Math.cos(a)],drum);
 }
 // Larger visible slab in perspective; driven head is lower and farther forward than the cross-axis.
 const axA=new T.Vector3(-.481,1.704,-.505),axB=new T.Vector3(.981,1.860,-.395),delta=axB.clone().sub(axA),mid=axA.clone().lerp(axB,.5);
 const wheelAxle=cyl('Gray connecting axle physically seated inside both bearings',.160,.154,delta.length(),mid.x,mid.y,mid.z,'#66615A',g,detail?16:10,.12);
 wheelAxle.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),delta.normalize());
 const beam=new T.Group();beam.name='Sculpted orange sloping cantilever and graphite join';beam.position.set(.026,-.044,-.025);g.add(beam);
 const forwardProfile=[
   [1.879,oct(.561,1.255,.131)],[1.965,oct(.711,1.320,.137)],
   [2.160,oct(.717,1.303,.142)],[2.260,oct(.582,1.222,.126)]
 ].map(([y,q])=>[y,q.map(([x,z])=>[x,z-.171])]);
 const shell=loft('Forward bronze drive-body formed as a sloped casting',forwardProfile,
   ['#674732','#A6744A','#CC8C56','#E5A263'],beam);
 const pos=shell.geometry.attributes.position;
 for(let i=0;i<pos.count;i++){
   const x=pos.getX(i),z=pos.getZ(i),y=pos.getY(i);
   const cut=.123*Math.max(0,-z/.806)+.030*Math.max(0,x/.35);
   pos.setY(i,y-cut);
 }
 pos.needsUpdate=true;shell.geometry.computeVertexNormals();
 for(const [cx,cz,y,rot] of [[-.212,-.426,2.159,.110],[.224,-.444,2.125,-.101]]){
   const plate=slab('Orange sloping side plate with one big bolt',.363,.526,.061,cx,y,cz,.033,'#D49755',beam);
   plate.rotateX(rot);
   fastener('Heavily chamfered bridge bolt head',.078,.050,cx,y+.080,cz+.068,'#A2988C',beam);
 }
 const runner=slab('Raised warm cast-metal seam near the top center',.123,.621,.062,0,2.210,-.331,.020,'#E2A462',beam);runner.rotateX(.124);
 const hinge=new T.Group();hinge.name='Angled clamped hinge at the forward end of the bridge';
 hinge.position.set(-.043,2.151,.284);hinge.rotation.x=.365;g.add(hinge);
 slab('Dark underlying hinge band bridging the cantilever',.547,.286,.081,0,-.043,0,.025,'#4C4442',hinge);
 for(let i=0;i<3;i++){
   const shoe=slab('Three bevelled pewter plates on the hinge collar',.164,.194,.041,-.174+i*.174,.039,.008,.018,
    ['#827776','#9F9390','#897B74'][i],hinge);
   shoe.rotateZ(.018*(i-1));
 }
 const gusset=new T.Group();gusset.name='Dark structural gusset beneath the cantilever';gusset.position.set(-.295,1.622,-.127);
 gusset.rotation.y=-.426;gusset.rotation.x=.139;g.add(gusset);
 loft('Tapered underbody brace connects the near upright to the head',
  [[-.114,oct(.221,.651,.070)],[.025,oct(.271,.719,.083)],[.177,oct(.378,.729,.088)]],
  ['#3A3734','#45413B','#5A4D3C'],gusset);
 const join=box('Bronze keeper around the underbody brace',.246,.238,.207,-.264,1.657,.171,'#775B40',g);
 join.rotation.y=-.167;
 const nose=new T.Group();nose.name='Octagonal brown drill casing and cross-braced lid';nose.position.set(HX,-.165,HZ);nose.scale.set(.940,1,.945);g.add(nose);
 loft('Broad four-plane bronze drive head',[
   [1.753,oct(.650,.668,.150)],[1.851,oct(.842,.837,.188)],[2.013,oct(.899,.873,.206)],[2.206,oct(.838,.815,.192)]],
   ['#624838','#957052','#A17B57','#B18B73'],nose);
 slab('Broad worn lid frame',.752,.747,.056,0,2.201,0,.032,'#74665E',nose);
 slab('Orange inner fields below cross braces',.585,.576,.045,0,2.259,0,.016,'#BB8545',nose);
 fastener('Shadowed seat under the center of the drill cap',.199,.031,0,2.299,0,'#554D49',nose);
 fastener('Pewter center of the drill cap',.174,.064,0,2.328,0,'#94887D',nose);
 fastener('Thin inset top face of the stamped oct bolt',.137,.017,0,2.365,0,'#A29990',nose);
 for(let j=0;j<4;j++){
   const a=(j+.5)*Math.PI/2,gx=Math.sin(a),gz=Math.cos(a);
   const rib=profile('Four sloping graphite spokes crossing the cover',
     [[-.053,-.137],[.052,-.138],[.058,-.063],[.051,.031],[.065,.111],[.018,.137],[-.052,.118],[-.061,.070]],
     .052,.018,'#5E5C60',gx*.219,2.269,gz*.219,nose);
   rib.rotation.x=-Math.PI/2;rib.rotateZ(a);
   fastener('Muted bolt where cover rib meets the bevel',.033,.021,gx*.336,2.269,gz*.336,'#777068',nose);
 }
 const brace=new T.Group();brace.name='Long outer gold arm guard';brace.position.set(.573,1.698,.539);brace.rotation.z=.330;g.add(brace);
 const wing=loft('Tapered gold wing attached to outer bearing and head',[[-.741,oct(.148,.167,.028)],[-.111,oct(.195,.224,.038)],[.314,oct(.191,.207,.042)],[.385,oct(.144,.172,.028)]],
    ['#B0832C','#CF9E30','#E0B648','#E9BF56'],brace);wing.receiveShadow=false;
 goldLug('Outward facing guard lug',.151,.233,.796,1.517,.563,[.96,.064,.28],g);
 const bridgeOut=new T.Vector3(.392,1.942,.503),bridgeIn=new T.Vector3(.590,1.908,.531),bridgeVec=bridgeIn.clone().sub(bridgeOut),bridgeMid=bridgeIn.clone().lerp(bridgeOut,.5);
 const guardMount=cyl('Dark supporting spindle behind the outer gold guard',.094,.102,bridgeVec.length()+.083,bridgeMid.x,bridgeMid.y,bridgeMid.z,'#615349',g,detail?14:9,.12);
 guardMount.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),bridgeVec.normalize());
 // Source shows a small, raised purple sampling cell. Its clear walls sit between two independent square collars.
 const cup=new T.Group();cup.name='High transparent violet sampling cell';cup.position.set(-.222,.124,-.658);g.add(cup);
 loft('Dark bronze buttress under the square sampled-liquid vessel',
    [[2.056,oct(.364,.407,.087)],[2.163,oct(.464,.495,.102)],[2.259,oct(.519,.534,.095)]],
    ['#4A3D31','#69533D','#95795B'],cup);
 slab('Square bronze pad carrying the cell',.474,.492,.063,0,2.237,0,.025,'#826A58',cup);
 ringed('Lower pewter seating ring',.358,.358,.039,.211,.216,.070,.012,2.293,0,0,'#887881',cup);
 // Small filled vessel, with the off-axis reflective meniscus seen through the frame.
 const liquid=slab('Separate dark-violet liquid held at the chamber bottom',.220,.218,.077,0,2.32,0,.022,
   new T.MeshPhysicalMaterial({color:0x241628,roughness:.34,metalness:.02,emissive:0x30153e,emissiveIntensity:.19,clearcoat:.43}),cup);
 liquid.receiveShadow=false;liquid.scale.set(.76,1,.76);
 const sheen=loft('Shallow tapered meniscus with plum center and darker edges',
   [[2.397,oct(.218,.214,.035)],[2.412,oct(.176,.186,.042)],[2.408,oct(.101,.113,.029)]],
   ['#302234','#493653','#32223D'],cup);
 sheen.rotation.y=.119;sheen.scale.set(.79,1,.79);sheen.receiveShadow=false;sheen.castShadow=false;
 const glass=ringed('Thick clear wall of the small violet vessel',.29,.298,.023,.247,.248,.270,.004,2.363,0,0,
    new T.MeshPhysicalMaterial({color:'#C7B9CD',roughness:.22,metalness:.07,transparent:true,opacity:.23,depthWrite:false,side:T.DoubleSide,clearcoat:.62}),cup);
 glass.castShadow=false;glass.receiveShadow=false;glass.renderOrder=5;
 for(const [xx,zz] of [[-.151,.145],[.151,.145],[.151,-.145],[-.151,-.145]])
   box('Thin lead corner frame for upper sampling glass',.023,.329,.023,xx,2.509,zz,'#9A8D9D',cup);
 const highlight=box('Narrow oblique highlight caught by the violet glass',.022,.238,.0018,-.119,2.487,.149,'#AAA0A9',cup);
 highlight.rotation.z=.046;highlight.material=mat('#C5BBC9',.31,.11,.03).clone();
 highlight.material.transparent=true;highlight.material.depthWrite=false;highlight.material.opacity=.29;highlight.castShadow=false;highlight.receiveShadow=false;highlight.renderOrder=6;
 ringed('Raised square sampling aperture',.410,.407,.045,.187,.184,.049,.019,2.661,0,0,'#A79691',cup);
 ringed('Warm chamfer around the aperture opening',.219,.222,.019,.173,.171,.016,.007,2.707,0,0,'#82756E',cup);
 // Actual game-art spiral, represented as a closed, tapering visual mesh.
 const auger=new T.Group();auger.name='Olive and brass decorative spiral';auger.position.set(HX,-.165,HZ);g.add(auger);
 cyl('Heavy gold race under the drive casing',.354,.323,.100,0,1.750,0,'#B39447',auger,detail?27:14,.17);
 const radii=[[0,.317],[.075,.333],[.169,.321],[.233,.288],[.299,.271],[.342,.281],[.408,.259],
   [.480,.239],[.518,.216],[.567,.220],[.634,.185],[.693,.169],[.740,.133],[.779,.129],
   [.825,.091],[.884,.063],[.928,.038],[1,.013]];
 const core=new T.LatheGeometry(radii.map(([f,r])=>new T.Vector2(r,1.737-1.276*f)).reverse(),detail?40:21);
 add('Dark tapered olive auger body',core,mat('#41432B',.52,.11),auger);
 const profileShape=[[.93,.045],[1.246,.037],[1.337,-.027],[1.168,-.094],[.948,-.062]];
 const turns=3.35,steps=detail?148:72,D=[],idx=[],col=[];
 function edge(t,j){
   const taper=.33*t+.67*(1-Math.pow(1-t,1.54)); // tighter spacing near the ornament's point
   const a=.34-t*Math.PI*2*turns,y=1.698-1.234*taper;
   const r=.295*Math.pow(1-taper,.79)+.014+.015*Math.pow(1-taper,2);
   const [f,dy]=profileShape[j];
   return [r*f*Math.sin(a),y+dy*(.96-.49*t),r*f*Math.cos(a)];
 }
 const n=profileShape.length,stripLength=(steps+1)*2;
 for(let j=0;j<n;j++){
   const k=(j+1)%n;
   for(let i=0;i<=steps;i++){
     const t=i/steps,a=.34-t*2*Math.PI*turns;
     for(const m of [j,k]){
       D.push(...edge(t,m));
       const shade=['#8F753C','#C6AB54','#DABB62','#866427','#705525'][j];
       const c=new T.Color(shade);
       c.multiplyScalar(.77+.24*Math.max(0,Math.cos(a+.46))+(m===1?.05:0));col.push(c.r,c.g,c.b);
     }
     if(i<steps){const v=j*stripLength+i*2;idx.push(v,v+1,v+2,v+1,v+3,v+2);}
   }
 }
 // Close the section at the decorative spiral's two ends, still with real metal-wall thickness.
 const faces=T.ShapeUtils.triangulateShape(profileShape.map(([r,dy])=>new T.Vector2(r,dy)),[]);
 for(const t of [0,1]){
   const origin=D.length/3;
   for(let j=0;j<n;j++){D.push(...edge(t,j));const c=new T.Color(j===2?'#BA9949':'#8E743D');col.push(c.r,c.g,c.b);}
   for(const tri of faces)idx.push(...(t?tri:[tri[2],tri[1],tri[0]]).map(x=>origin+x));
 }
 const spiral=new T.BufferGeometry();spiral.setAttribute('position',new T.Float32BufferAttribute(D,3));
 spiral.setAttribute('color',new T.Float32BufferAttribute(col,3));spiral.setIndex(idx);spiral.computeVertexNormals();
 add('Continuous sculpted bronze spiral rather than stacked rings',spiral,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.48,metalness:.17}),auger);
 if(batch){
   g.updateMatrixWorld(true);
   const group=new Map(),inverse=g.matrixWorld.clone().invert();
   g.traverse(o=>{
     if(!o.isMesh||Array.isArray(o.material)||o.children.length)return;
     const m=o.material;
     if(!m.isMeshStandardMaterial||m.isMeshPhysicalMaterial||m.transparent||m.userData.finishKind||m.map||m.side!==T.FrontSide)return;
     const key=[m.roughness,m.metalness,m.emissive.getHex(),m.emissiveIntensity,o.castShadow,o.receiveShadow].join(':');
     if(!group.has(key))group.set(key,[]);
     group.get(key).push(o);
   });
   for(const list of group.values()){
     if(list.length<2)continue;
     const pos=[],norm=[],col=[],ind=[],first=list[0],M=new T.Matrix4(),N=new T.Matrix3(),v=new T.Vector3(),n=new T.Vector3();
     for(const part of list){
       const x=part.geometry,p=x.attributes.position,normal=x.attributes.normal,c=x.attributes.color,skin=part.material,base=pos.length/3;
       M.multiplyMatrices(inverse,part.matrixWorld);N.getNormalMatrix(M);
       for(let j=0;j<p.count;j++){
          v.fromBufferAttribute(p,j).applyMatrix4(M);pos.push(v.x,v.y,v.z);
          n.fromBufferAttribute(normal,j).applyNormalMatrix(N);norm.push(n.x,n.y,n.z);
          const d=Boolean(skin.vertexColors&&c);
          col.push(skin.color.r*(d?c.getX(j):1),skin.color.g*(d?c.getY(j):1),skin.color.b*(d?c.getZ(j):1));
       }
       for(let i=0;i<(x.index?.count??p.count);i++)ind.push(base+(x.index?x.index.getX(i):i));
       part.removeFromParent();
     }
     const x=new T.BufferGeometry();x.setAttribute('position',new T.Float32BufferAttribute(pos,3));x.setAttribute('normal',new T.Float32BufferAttribute(norm,3));
     x.setAttribute('color',new T.Float32BufferAttribute(col,3));x.setIndex(ind);x.computeBoundingBox();x.computeBoundingSphere();
     const m=first.material.clone();m.color.set(0xffffff);m.vertexColors=true;
     const o=add(first.name+' · merged solids',x,m,g);o.castShadow=first.castShadow;o.receiveShadow=first.receiveShadow;o.userData.partNames=list.map(q=>q.name);
   }
 }
 return g;
}
