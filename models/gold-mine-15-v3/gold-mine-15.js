// Original procedural Gold Mine 15 for the Home Village TH13 catalog.
export const goldMine15Spec=Object.freeze({id:'gold-mine-15',level:15,townHall:13,footprint:[3,3],front:'+Z',origin:[0,0,0]});
export function createGoldMine15(T,{detail=true,batch=true}={}){
 const g=new T.Group();g.name='Gold Mine · Level 15';g.userData={...goldMine15Spec};
 const cache=new Map(),unit=new T.BoxGeometry(1,1,1);
 const woodTones=new Set(['#4e3a26','#58412a','#624423','#735025','#593e20','#6c4830','#755031','#644431','#71523a','#a47a51','#6b4a2f','#93643d','#805a3a','#a57147']);
 const plateTones=new Set(['#9e9187','#afa194','#8e837a','#aa9b8b','#526473','#41566b','#5f6670','#847480','#706980']);
 const finish=(v,kind,packed=false)=>{
   if(!kind||kind==='plain')return v;
   v.userData.finishKind=kind;
   v.customProgramCacheKey=()=>'GoldMineFinish:'+kind+(packed?':packed':':local');
   v.onBeforeCompile=sh=>{
     const inputs=(packed?'attribute vec3 finishPosition;\n':'')+'varying vec3 shaped;\n';
     sh.vertexShader=inputs+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nshaped='+(packed?'finishPosition':'position')+';');
     const expression={
       wood:'vec3 p=shaped*52.;float grain=sin(p.y*3.2+sin(p.x*.24+p.z*.82))+0.4*sin(p.y*8.+p.x*.24-p.z*.42);diffuseColor.rgb*=1.+grain*.052;',
       plate:'vec3 p=shaped*98.;float castSpeck=sin(p.x+p.y*1.6)*sin(p.z-p.x*.4)*sin(p.y+p.z*.71);diffuseColor.rgb*=1.+castSpeck*.105;',
       stone:'vec3 q=shaped*40.;float chip=sin(q.x+q.y*1.93)*sin(q.z+q.x*1.85)*sin(q.y+q.z*.74);diffuseColor.rgb*=.99+chip*.063;'
     }[kind];
     sh.fragmentShader='varying vec3 shaped;\n'+sh.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n'+expression);
   };
   return v;
 };
 const mat=(color,r=.78,m=0,e=0)=>{
   const k=[color,r,m,e].join(':');
   if(!cache.has(k)){
     const v=new T.MeshStandardMaterial({color,roughness:r,metalness:m,emissive:e?color:0,emissiveIntensity:e});
     const tone=String(color).toLowerCase(),kind=woodTones.has(tone)?'wood':plateTones.has(tone)?'plate':'plain';
     if(detail)finish(v,kind);
     cache.set(k,v);
   }
   return cache.get(k);
 };
 const add=(n,geo,m,p,x=0,y=0,z=0)=>{const o=new T.Mesh(geo,m);o.name=n;p.add(o);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;return o;};
 const box=(n,w,h,d,x,y,z,c,p=g)=>{const o=add(n,unit,mat(c),p,x,y,z);o.scale.set(w,h,d);return o;};
 const oct=(w,d,c)=>[[-w/2+c,-d/2],[w/2-c,-d/2],[w/2,-d/2+c],[w/2,d/2-c],[w/2-c,d/2],[-w/2+c,d/2],[-w/2,d/2-c],[-w/2,-d/2+c]];
 const V=q=>q.map(a=>new T.Vector2(...a));
 function profile(n,pts,depth,b,material,x=0,y=0,z=0,p=g,holes=[]){
   const s=new T.Shape(V(pts));for(const q of holes)s.holes.push(new T.Path(V(q).reverse()));
   return add(n,new T.ExtrudeGeometry(s,{depth,bevelEnabled:b>0,bevelThickness:b,bevelSize:b,bevelSegments:detail?2:1,steps:1,curveSegments:detail?8:5}),typeof material==='string'?mat(material):material,p,x,y,z);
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
     const k=(i+1)%l.length,c=colors[j],q=[.82,.92,1.04,.93,1.00,.89,.96,.84][i%8];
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
   const skin=finish(new T.MeshStandardMaterial({vertexColors:true,roughness:.77}),'stone');
   return add(n,geom,skin,p);
 }
 const slate='#5a6179',iron='#475369',lip='#736f82',dark='#424b5d',coal='#252a34',
   gd='#c99530',gold='#ffc613',warm='#ffe44d',wood='#71523A',pale='#A47A51';
 const N=detail?18:10;
 const cyl=(n,a,b,h,x,y,z,c,p=g,m=0)=>add(n,new T.CylinderGeometry(a,b,h,N),mat(c,.64,m),p,x,y,z);
 const chunkGeometry=new Map();
 const rock=(n,r,x,y,z,angle,p=g,c=gold)=>{
   const shiny=/gold|vein|ore|cart/i.test(n),shape=shiny?Math.abs(Math.round(angle*107))%3:0;
   const id=r+':'+shape;
   if(!chunkGeometry.has(id)){
    let v;
    if(shape===1){v=new T.CylinderGeometry(r*.66,r*.86,r*1.22,5,1,false);v.rotateY(.21);v.computeVertexNormals();}
    else if(shape===2){v=new T.IcosahedronGeometry(r*1.03,0);v.rotateZ(.24);}
    else v=new T.DodecahedronGeometry(r,0);
    chunkGeometry.set(id,v);
   }
   const o=add(n,chunkGeometry.get(id),mat(c,shiny ? .57 : .76,shiny ? .08 : .02,shiny ? .045 : 0),p,x,y,z);
   o.rotation.set(angle*.46,angle,angle*1.13);o.scale.set(1.1,.78,.89);return o;
 };
 slab('Nearly hidden shadow foundation',1.86,2.22,.073,0,.013,-.035,.010,'#343642');
 for(const x of [-1,1]){
   const p=new T.Group();p.position.x=x*.886;g.add(p);const frontSupports=[];
   for(const z of [-.692,.662]){
      const t=new T.Group();t.position.z=z<0 ? z-(x<0?.347:.172) : z;t.position.x=z<0&&x<0?.109:0;t.scale.y=z<0 ? (x<0?.88:.71) : (x>0?1.08:1);p.add(t);
      const lean=(w,d,b,dx,dz)=>oct(w,d,b).map(([u,v])=>[u+dx,v+dz]);
      const sign=Math.sign(z),splay=-x*(z<0?.47:z>0&&x<0?.60:1), leanZ=z>0? (x<0?1.72:1.34):1.10;
      const farFront=x>0&&z>0;
      const lower=loft('Angular dark slate machine foot',[[.008,oct(.692,.799,.123)],[.175,lean(.695,.765,.116,splay*.024,-sign*.046*leanZ)],[.642,lean(.564,.630,.052,splay*.135,-sign*.207*leanZ)],[.686,lean(.543,.600,.048,splay*.141,-sign*.218*leanZ)]],
        [dark,farFront?'#575c70':iron,farFront?'#696879':slate,farFront?'#827b8d':lip],t);
      const upper=loft('Narrower cap of dark slate buttress',[[.698,lean(.540,.594,.062,splay*.142,-sign*.229*leanZ)],[1.067,lean(.419,.452,.05,splay*.248,-sign*.300*leanZ)],[1.097,lean(.402,.438,.047,splay*.251,-sign*.308*leanZ)]],
        [farFront?'#616175':iron,farFront?'#737184':'#515b75',farFront?'#8d8193':lip],t);
      if(z>0)frontSupports.push(lower,upper);
   }
   // Fit the backing of the two decorative brass plates to the actual inclined slate.
   // This prevents gaps in alternate views, which aren't evident in just the reference angle.
   const flange=profile('Surface-mounted gold foot plate',[[-.105,-.230],[.136,-.229],[.105,.216],[-.102,.254]],.085,.024,'#dcac48',0,0,0,p);
   g.updateMatrixWorld(true);
   const axis=new T.Vector3(0,0,1),toward=new T.Vector3(0,0,-1),ray=new T.Raycaster();
   const pt=new T.Vector3(),attr=flange.geometry.attributes.position;
   let hits=0;
   for(let j=0;j<attr.count;j++){
     pt.fromBufferAttribute(attr,j);
     if(x>0){pt.x*=.70;pt.y*=.56;pt.z*=.80;}else{pt.x*=.91;pt.y*=.83;pt.z*=.90;}
     pt.applyAxisAngle(axis,-x*.177);
     pt.x+=x<0?.005:-.136;pt.y+=x<0?.270:.503;
     ray.set(new T.Vector3(p.position.x+pt.x,pt.y,2.25),toward);
     const on=ray.intersectObjects(frontSupports,false)[0];
     if(on)hits++;
     // The narrow seam between the two cast sections is allowed to bridge.
     const surface=on?.point.z??(.987-.68*(pt.y-.175));
     attr.setXYZ(j,pt.x,pt.y,surface+pt.z-.021);
   }
   attr.needsUpdate=true;flange.geometry.computeVertexNormals();flange.geometry.computeBoundingBox();flange.geometry.computeBoundingSphere();
   flange.userData.snapCoverage=hits/attr.count;
   slab('Narrow charcoal sill joining the bearing feet',.205,.961,.145,-.026,.167,-.260,.032,'#343944',p);
   slab('Short weathered gold inset on outer sill',.073,.352,.149,x*.104,.224,-.128,.022,'#9f742d',p);
   for(const z of [-.367,.436])slab('Small timber tie below outside hoist',.205,.250,.099,-x*.049,.468,z,.013,'#614635',p);
 }
 // Excavation behind slate shoulders: a dark cavity lined with rough timber and golden deposits.
 const inner=new T.Group();inner.name='Mine cavity and ore track';g.add(inner);
 slab('Dark ore tunnel floor',1.386,2.299,.073,0,.135,-.015,.023,'#463630',inner);
 box('Rear tunnel wall and dark opening',1.20,.48,.078,0,.539,-1.084,'#24252a',inner);
 for(const x of [-.516,.516]){
  const bar=profile('Angled timber frame around the tunnel',[[-.107,-.438],[.103,-.442],[.079,.428],[-.088,.469]],.166,.018,wood,x,.660,-.515,inner);
  bar.rotation.x=-.226;bar.rotation.z=x*.177;
 }
 const chute=new T.Group();chute.position.set(.021,.401,.049);chute.rotation.x=.391;inner.add(chute);
 slab('Dark wood under the lit ore chute',1.041,1.210,.111,0,0,0,.02,'#493629',chute);
 slab('Deep shadow in the far top mouth',.864,.437,.019,0,.104,-.414,.014,'#2d2520',chute);
 slab('Blackened lining inside the ore chute',.817,1.044,.050,0,.126,.052,.017,mat('#4e3526',.77,.023,0),chute);
 for(let i=0;i<5;i++){const l=slab('Wood strip inside throat',.125,1.145,.012,(i-2)*.142,.176,0,.004,['#5e3d22','#684626','#4b3427'][i%3],chute);l.rotation.z+=.035*Math.sin(i*7);}
 for(let i=0;i<22;i++){
   const z=(i%9)*.101-.35+.026*Math.cos(i*6),x=-.202+.122*Math.floor(i/9)+.046*Math.sin(i*4)+z*.14;
   const n=rock('Raised angular ore vein in timber chute',.072+(i%4)*.011,x,.184,z,1.31*i,chute,['#E9970A','#FFD536','#EBAB11','#FFE756'][i%4]);
   n.scale.set(.90,.47,1.56);n.material=mat(['#E98C03','#FFBD08','#E99504','#FFD62C'][i%4],.49,.085,.137);
 }
 for(let i=0;i<5;i++){
   const z=.09+i*.083,x=-.046+(i%2)*.072;
   const n=rock('Bright ore behind near cart',.077,x,.190,z,2.37*i,chute,['#EFA000','#FFD62A'][i%2]);n.scale.set(.95,.48,1.32);
 }
 for(let i=0;i<3;i++){
   const xx=-.166+i*.109;const vein=profile('Connected angular glint in ore vein',
    [[-.016,-.365],[.034,-.269],[.029,-.080],[.076,.019],[.045,.141],[.071,.221],[.029,.322],[-.017,.242],[-.012,.100],[-.067,.013],[-.048,-.181],[-.057,-.295]],
    .012,.006,mat(['#F5A407','#FFCC19','#C4720D'][i],.65,.05,.165),xx,.189,-.04,chute);
   vein.rotation.x=-Math.PI/2;
 }
 for(let j=0;j<9;j++)slab('Short wooden tie across the track',1.08,.129,.064,.023,.019,-.561+j*.205,.010,j%2?'#755031':'#644431',inner);
 for(const x of [-.196,.279])slab('Short silvery rail through the open mine mouth',.057,1.862,.037,x,.087,.184,.011,'#6e6260',inner);
 // Paired winch drums and hanging belt over the front throat.
 const machine=new T.Group();machine.position.set(-.125,0,-.038);machine.rotation.z=.035;machine.name='Decorative pulley and belt sculpture';g.add(machine);
 const H=new T.Vector2(1.735,-.641),L=new T.Vector2(1.369,-.083),R=.206,r=.167;
 const dir=L.clone().sub(H).normalize(), normal=new T.Vector2(-dir.y,dir.x);
 const axle=(n,r,h,x,y,z,c)=>{const m=cyl(n,r,r,h,x,y,z,c,machine,.19);m.rotation.z=Math.PI/2;return m;};
 for(const [y,z,rt] of [[L.x,L.y,r],[H.x,H.y,R]]){
  axle('Recessed dark winch drum',rt,.987,0,y,z,'#292831');
  for(const x of [-1,1]){
   axle('Blue-black beveled pulley plate',rt+.043,.107,x*.52,y,z,'#4b4d61');
   axle('Purple inner washer',rt+.012,.034,x*.58,y,z,'#71687e');
   axle('Warm black bearing seat',rt*(y>1.55?.66:.83),.068,x*.613,y,z,'#59473c');
   const c=axle('Faceted gold center',rt*(y>1.55?.48:.57),.091,x*.661,y,z,'#d7a846');c.rotation.y=Math.PI/6;
   axle('Gold axle cap',rt*(y>1.55?.32:.40),.045,x*.708,y,z,'#edc555');
   for(let i=0;i<(detail?8:6);i++){
    const a=i*Math.PI*2/(detail?8:6),rad=rt*(y>1.55?.55:.68);
    const f=box('Squared crown tooth around brass bearing',.059,y>1.55?.033:.047,.049,x*.679,y+Math.cos(a)*rad,z+Math.sin(a)*rad,i%2?'#d0a044':'#eab94b',machine);
    f.rotation.x=a;
   }
  }
  if(y>1.55){
   axle('Short visible dark tail of upper axle',.063,.138,.736,y,z,'#514b48');
   axle('Cut upper axle tip',.060,.042,.816,y,z,'#746653');
  }
  for(let vi=0;vi<(y>1.55?2:1);vi++){
    const v=[];
    for(let i=0;i<=(detail?155:72);i++){
     const t=i/(detail?155:72),a=t*Math.PI*2*(y>1.55?9:3)+vi*Math.PI + .11*Math.sin(23.1*t+vi*.4);
     v.push(new T.Vector3((y>1.55?(t-.5)*.80:-.39+t*.255),y+(rt+.007+.0027*Math.sin(a*.66+vi*2))*Math.cos(a),z+(rt+.007+.0027*Math.sin(a*.66+vi*2))*Math.sin(a)));
    }
    const curve=new T.CatmullRomCurve3(v);add('Twisted rope grooves',new T.TubeGeometry(curve,detail?138:63,y>1.55?(vi===0?.018:.012):.013,6,false),mat(['#a28d70','#665849'][vi],vi===0?.67:.82,.12),machine);
  }
 }
 function oval(radH,radL,res=detail?20:11){
   const a=Math.atan2(normal.y,normal.x),v=[];
   for(let i=0;i<=res;i++){const t=a+Math.PI+i*Math.PI/res;v.push([H.x+radH*Math.cos(t),H.y+radH*Math.sin(t)]);}
   for(let i=0;i<=res;i++){const t=a+i*Math.PI/res;v.push([L.x+radL*Math.cos(t),L.y+radL*Math.sin(t)]);}
   return v;
 }
 // Cross sections are mapped into Y/Z so the two side belts wrap the same shaft centers.
 const attach=(n,outer,inner,depth,x,material)=>{
   const o=profile(n,outer,depth,.008,material,x,0,0,machine,inner?[inner]:[]);
   o.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(0,1,0),new T.Vector3(0,0,1),new T.Vector3(1,0,0)));
   return o;
 };
 for(const x of [-1,1]){
   attach('Thick dark sculpted side link',oval(.256,.226),oval(.171,.146),.109,x*.48-.053,mat('#3f4051',.59,.15));
   attach('Purple cast edging around the side link',oval(.261,.230),oval(.223,.194),.018,x*.564-.011,mat('#96889F',.47,.17));
   const p1=L.clone().addScaledVector(normal,.045),p2=new T.Vector2(.87,.24);
   const rib=profile('Tapered lower strut beneath the winch',[[p2.x,p2.y-.129],[p1.x+.086,p1.y-.073],[p1.x+.061,p1.y+.114],[p2.x-.027,p2.y+.155]],.135,.039,mat('#3f475b',.68,.08),x*.55-.065,0,0,machine);
   rib.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(0,1,0),new T.Vector3(0,0,1),new T.Vector3(1,0,0)));
   const rear=profile('Sloping near-vertical cast hoist upright',
     [[.545,-.756],[.590,-.530],[1.405,-.472],[H.x+.035,H.y+.006],[H.x+.105,H.y-.077],[H.x+.014,H.y-.209],[1.32,-.747],[.882,-.823]],
       .109,.025,mat('#303847',.67,.10),x*.583-.053,0,0,machine);
   rear.quaternion.copy(rib.quaternion);
   if(detail){
    const web=profile('Narrow slate web seam on rear upright',
       [[.671,-.711],[.833,-.691],[1.448,-.650],[1.580,-.709],[1.461,-.751]],.016,.007,
       '#485266',x*.644-.005,0,0,machine);
    web.quaternion.copy(rib.quaternion);
   }
 }
 attach('Purple-bright inner band on the visible pulley',oval(.282,.254),oval(.224,.205),.046,-.406,mat('#a49ab5',.49,.17));
 attach('Light reflected edge on the purple side band',oval(.287,.258),oval(.275,.247),.014,-.412,mat('#b7a7bc',.55,.09));
 for(const [x,h,l] of [[.387,.285,.231],[.428,.294,.240]]){
  const points=oval(h,l,18).map(([y,z])=>new T.Vector3(x,y,z));
  const loop=new T.CatmullRomCurve3(points,true,'centripetal');
  add('Parallel warm brass rims on the far belt',new T.TubeGeometry(loop,detail?78:43,.017,8,true),mat('#ebc66c',.44,.21),machine);
 }
 // Wide strip between the two outer link loops; turn the gold slats around the lower drum.
 attach('Flat dark running belt surface',oval(.193,.169,14),oval(.180,.153,14),.427,-.154,mat('#45382d',.58,.09));
 function addStrip(n,vec,nt,x,w,len,d,c){
   const o=box(n,w,d,len,x,vec.x,vec.y,c,machine);
   o.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(1,0,0),new T.Vector3(0,nt.x,nt.y),new T.Vector3(0,-nt.y,nt.x)));
   return o;
 }
 const ride=normal.clone().negate();
 for(let i=0;i<6;i++){
   const t=.408+i*.092,at=H.clone().lerp(L,t).addScaledVector(ride,T.MathUtils.lerp(.206,.179,t)+.010);
   addStrip('Gold front hoist slat',at,ride,.077,.398,.066,.032,i%2?'#dfa634':'#ebc34a');
   addStrip('Raised glint on slat edge',at.clone().addScaledVector(ride,.018).addScaledVector(dir,.015),ride,.075,.382,.015,.014,'#ffd778');
 }
 const ra=Math.atan2(ride.y,ride.x);
 for(let i=0;i<3;i++){
   const a=ra+i*.31,nt=new T.Vector2(Math.cos(a),Math.sin(a)),at=L.clone().addScaledVector(nt,.187);
   addStrip('Curved lower gold slat',at,nt,.066,.397,.056,.025,i%2?'#bc8726':'#d6a336');
 }
 const throat=new T.Group();throat.position.x=-.032;throat.name='Dark hoist mouth frame';g.add(throat);
 const beam=(name,from,to,w,d,c)=>{
   const a=new T.Vector3(...from),b=new T.Vector3(...to),dir=b.clone().sub(a),u=a.clone().lerp(b,.5);
   const piece=box(name,w,dir.length(),d,u.x,u.y,u.z,c,throat);piece.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),dir.normalize());return piece;
 };
 beam('Slate lintel across open mine mouth',[-.527,1.112,.164],[.474,1.112,.164],.094,.104,'#5a5869');
 beam('Thin lintel bevel lit by ore',[-.502,1.151,.222],[.460,1.151,.222],.026,.017,'#746c79');
 for(const x of [-.509,.471]){
   beam('Blackened side guide behind buttress',[x,1.088,.155],[x,.387,.830],.078,.112,'#28303a');
   beam('Narrow brown edge of ore guide rail',[x*.93,.996,.224],[x*.93,.366,.832],.032,.074,'#6c4830');
 }
 // Foreground iron cart and wood ore bin.
 const cart=new T.Group();cart.name='Foremost loaded mining cart';cart.position.set(.014,.014,.992);cart.rotation.y=-.042;cart.scale.y=1.20;g.add(cart);
 slab('Blue-gray lower cart chassis',.473,.423,.115,0,.166,0,.026,'#526473',cart);
 slab('Dark steel cart footplate',.439,.415,.041,0,.136,.005,.019,'#343740',cart);
 // Flared hollow basin rather than four stacked solid wall pieces.
 function cartBasin(){
   const spec=[
     [.256,.374,.344,.255,.227,'#756a63','#4f4643'],
     [.340,.447,.408,.329,.293,'#92877c','#5b504b'],
     [.406,.524,.480,.381,.332,'#8e8276','#574d46'],
     [.438,.506,.461,.399,.352,'#ae9f90','#8e8277']
   ];
   const parts=spec.map(([y,w,d,iw,id,out,inn])=>({y,o:oct(w,d,.073),i:oct(iw,id,.054),out,inn}));
   const p=[],c=[];
   const tri=(a,b,d,tone,f=1)=>{const q=new T.Color(tone).multiplyScalar(f);for(const v of [a,b,d]){p.push(...v);c.push(q.r,q.g,q.b);}};
   const pt=(r,k,n)=>[r[k][n][0],r.y,r[k][n][1]];
   for(let h=0;h<parts.length-1;h++){
     const d=parts[h],u=parts[h+1];
     for(let i=0;i<8;i++){
       const j=(i+1)%8, f=(i%2?.93:1.055);
       const a=pt(d,'o',i),b=pt(u,'o',i),e=pt(u,'o',j),n=pt(d,'o',j);
       tri(a,b,e,u.out,f);tri(a,e,n,u.out,f);
       const ai=pt(d,'i',i),bi=pt(u,'i',i),ei=pt(u,'i',j),ni=pt(d,'i',j);
       tri(ai,ei,bi,u.inn,f);tri(ai,ni,ei,u.inn,f);
     }
   }
   const lip=parts.at(-1),base=parts[0];
   for(let i=0;i<8;i++){
     const j=(i+1)%8,t=lip.out, a=pt(lip,'o',i),b=pt(lip,'o',j),c=pt(lip,'i',j),d=pt(lip,'i',i),f=i%2?1.04:.97;
     tri(a,c,b,t,f);tri(a,d,c,t,f);
     const x=pt(base,'o',i),y=pt(base,'o',j),z=pt(base,'i',j),w=pt(base,'i',i);
     tri(x,y,z,base.out);tri(x,z,w,base.out);
   }
   const geom=new T.BufferGeometry();geom.setAttribute('position',new T.Float32BufferAttribute(p,3));
   geom.setAttribute('color',new T.Float32BufferAttribute(c,3));geom.computeVertexNormals();
   return geom;
 }
 add('Flared hollow pewter ore tray',cartBasin(),new T.MeshStandardMaterial({vertexColors:true,roughness:.71,metalness:.10}),cart);
 slab('Ore tray interior floor',.328,.291,.028,0,.319,0,.015,'#544338',cart);
 slab('Narrow grey lip of lower endcap',.361,.053,.057,0,.223,.247,.015,'#796c63',cart);
 const hitch=cyl('Dark inset in the front of cart',.050,.046,.031,0,.205,.272,'#282b2f',cart,.06);hitch.rotation.x=Math.PI/2;
 for(const x of [-.266,.266])for(const z of [-.123,.135]){
   const w=cyl('Charcoal cart wheel with light hub',.094,.101,.044,x,.150,z,'#41566b',cart,.12);w.rotation.z=Math.PI/2;const h=cyl('Bronze inset cart hub',.039,.041,.023,x*1.112,.152,z,'#6c5b48',cart,.13);h.rotation.z=Math.PI/2;const h2=cyl('Cold gray pin at wheel center',.019,.021,.013,x*1.17,.152,z,'#5f6670',cart,.14);h2.rotation.z=Math.PI/2;
 }
 for(const x of [-.231,.231])slab('Blue side stay linking the wheel bearings',.076,.361,.069,x,.205,.004,.014,'#4a5c70',cart);
 const bin=new T.Group();bin.name='Small wooden gold ore crate';bin.position.set(.681,0,.916);bin.rotation.y=-.141;bin.scale.y=1.28;g.add(bin);
 slab('Wooden lower plane of the ore bin',.490,.402,.178,0,.138,0,.018,'#6B4A2F',bin);
 for(const x of [-.220,.220]){
  slab('Rear brace of wooden ore bin',.072,.413,.240,x,.167,0,.013,pale,bin);
  for(const z of [-.179,.177])slab('Four rough timber corner supports',.072,.067,.229,x,.144,z,.010,'#93643d',bin);
 }
 for(const z of [-.181,.180]){
  slab('Front or rear plank of wooden ore bin',.435,.064,.190,0,.187,z,.014,'#805A3A',bin);
  slab('Worn timber line along upper crate edge',.430,.037,.051,0,.345,z,.010,'#a57147',bin);
 }
 for(let j=0;j<14;j++){const x=(j%3-1)*.121+.019*Math.cos(j),z=(Math.floor(j/3)%3-1)*.119, y=.402+Math.floor(j/9)*.072;
  rock('Gold ore in iron cart',j===8?.103:.066+(j%4)*.010,x,y,z,1.1*j,cart,['#EDAE02','#FCCC17','#CAA008','#FFE15B'][j%4]);
  rock('Gold ore in wooden crate',.071+(j%4)*.010,x,.338+Math.floor(j/8)*.101,z,1.4*j,bin,['#FBB803','#D59708','#FFE14D','#E7AD0A'][j%4]);}
 for(let j=0;j<6;j++)rock('Ore grains spilled just in front of crate',.042+.008*(j%2),.625+j*.052,.038,1.206+.046*Math.sin(j),2.1*j,g,j%2?gold:warm);
 for(let i=0;i<(detail?22:12);i++){
   const x=.128+.49*Math.sin(i*12.1),z=.919+.131*Math.cos(i*7.4);
   const a=rock('Dark chips at the rail mouth',.035+(i%5)*.011,x,.082,z,i*2.14,g,['#45424a','#6c5d51','#443d37','#7c6c60'][i%4]);
   a.scale.set(1.09,.57,.92);
 }
 if(batch){
   const batches=[];
   g.traverse(parent=>{
     if(!parent.isGroup)return;
     const keyed=new Map();
     for(const o of parent.children){
       if(!o.isMesh||o.children.length||o.isInstancedMesh||Array.isArray(o.material)||o.material.transparent) continue;
       const key=o.geometry.id+':'+o.material.id+':'+o.castShadow+':'+o.receiveShadow;
       if(!keyed.has(key))keyed.set(key,[]);keyed.get(key).push(o);
     }
     for(const list of keyed.values())if(list.length>1)batches.push([parent,list]);
   });
   for(const [parent,list] of batches){
     const first=list[0],o=new T.InstancedMesh(first.geometry,first.material,list.length);
     o.name=first.name+' · instances';o.userData.parts=list.map(v=>v.name);
     o.castShadow=first.castShadow;o.receiveShadow=first.receiveShadow;
     list.forEach((v,i)=>{v.updateMatrix();o.setMatrixAt(i,v.matrix);parent.remove(v);});
     o.instanceMatrix.needsUpdate=true;o.computeBoundingBox();o.computeBoundingSphere();parent.add(o);
   }
   // Bake compatible solids together while preserving procedural finish coordinates.
   const keyed=new Map();
   g.updateMatrixWorld(true);
   g.traverse(o=>{
     if(!o.isMesh||o.children.length||o.isInstancedMesh||Array.isArray(o.material)||o.material.transparent)return;
     const m=o.material;
     if(!m.userData.finishKind&&m.onBeforeCompile!==T.Material.prototype.onBeforeCompile)return;
     if(!m.isMeshStandardMaterial||m.map||m.normalMap||m.roughnessMap||m.metalnessMap||m.emissiveMap)return;
     const k=[m.roughness,m.metalness,m.emissive.getHex(),m.emissiveIntensity,m.side,m.flatShading,m.toneMapped,m.userData.finishKind??'',o.castShadow,o.receiveShadow].join(':');
     if(!keyed.has(k))keyed.set(k,[]);keyed.get(k).push(o);
   });
   const staticBatches=[...keyed.values()].filter(v=>v.length>=2).map(v=>[g,v]);
   const rootInverse=g.matrixWorld.clone().invert();
   const partLocal=new T.Matrix4();
   for(const [parent,list] of staticBatches){
     const first=list[0],pos=[],norm=[],uv=[],colors=[],fin=[];
     const p1=new T.Vector3(),n1=new T.Vector3(),normalMatrix=new T.Matrix3();
     for(const part of list){
       partLocal.multiplyMatrices(rootInverse,part.matrixWorld);normalMatrix.getNormalMatrix(partLocal);
       const geom=part.geometry, p=geom.attributes.position,n=geom.attributes.normal,u=geom.attributes.uv,c=geom.attributes.color, idx=geom.index;
       for(let i=0;i<(idx?.count??p.count);i++){
         const j=idx?idx.getX(i):i;
         p1.fromBufferAttribute(p,j);if(first.material.userData.finishKind)fin.push(p1.x,p1.y,p1.z);p1.applyMatrix4(partLocal);pos.push(p1.x,p1.y,p1.z);
         n1.fromBufferAttribute(n,j).applyNormalMatrix(normalMatrix);norm.push(n1.x,n1.y,n1.z);
         if(u)uv.push(u.getX(j),u.getY(j));else uv.push(0,0);
         const base=part.material.color;
         if(c&&part.material.vertexColors)colors.push(base.r*c.getX(j),base.g*c.getY(j),base.b*c.getZ(j));
         else colors.push(base.r,base.g,base.b);
       }
       part.removeFromParent();
     }
     const shape=new T.BufferGeometry();
     shape.setAttribute('position',new T.Float32BufferAttribute(pos,3));shape.setAttribute('normal',new T.Float32BufferAttribute(norm,3));
     shape.setAttribute('uv',new T.Float32BufferAttribute(uv,2));if(fin.length)shape.setAttribute('finishPosition',new T.Float32BufferAttribute(fin,3));if(colors.length)shape.setAttribute('color',new T.Float32BufferAttribute(colors,3));
     shape.computeBoundingBox();shape.computeBoundingSphere();
     const skin=finish(first.material.clone(),first.material.userData.finishKind,true);skin.color.set(0xffffff);skin.vertexColors=true;
     const o=new T.Mesh(shape,skin);o.name=first.name+' · batched';
     o.castShadow=first.castShadow;o.receiveShadow=first.receiveShadow;o.userData.parts=list.map(v=>v.name);parent.add(o);
   }
 }
 return g;
}
