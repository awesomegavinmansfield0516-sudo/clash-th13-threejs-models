// War Base Lab | Pet House, level 4 (Town Hall 14). Original procedural geometry.
export const PET_HOUSE=Object.freeze({name:'Pet House',level:4,minTownHall:14,footprint:Object.freeze([3,3]),frontYaw:0});
const pool=new WeakMap();
function parts(T,detail){
 const bins=new Map(), C=new T.Color(), D=new T.Color(), V=new T.Vector3(), Q=new T.Quaternion(), M=new T.Matrix4(), E=new T.Euler();
 const family={stone:[.95,0],wood:[.83,0],jade:[.83,.03],iron:[.72,.17],gold:[.58,.28],red:[.78,0],paint:[.96,0]};
 function add(id,color,g,x=0,y=0,z=0,rx=0,ry=0,rz=0,wear=.05){
  Q.setFromEuler(E.set(rx,ry,rz));M.compose(V.set(x,y,z),Q,new T.Vector3(1,1,1));
  g.applyMatrix4(M); const src=g.index?g.toNonIndexed():g;
  let b=bins.get(id);if(!b){b=[[],[],[]];bins.set(id,b);}
  const pp=src.attributes.position.array, nn=src.attributes.normal.array; C.set(color);
  for(let i=0;i<pp.length;i+=3){
   const x=pp[i],y=pp[i+1],z=pp[i+2],nx=nn[i],ny=nn[i+1],nz=nn[i+2];
   b[0].push(x,y,z);b[1].push(nx,ny,nz);
   const mottling=(Math.sin(x*13.1+z*9.4+y*4.8)+.5*Math.cos(y*29.5-x*17.4+z*3.7))*wear;
   const nearGround=Math.max(0,.37-y)*((id==='stone'||id==='iron')?.34:.08);
   const fac=id==='paint'?1:(.87+.09*ny+Math.min(.074,y*.041)+mottling-nearGround);
   D.copy(C).multiplyScalar(fac);b[2].push(D.r,D.g,D.b);
  }
  if(src!==g)src.dispose();g.dispose();
 }
 const pts=poly=>poly.map(([x,y])=>new T.Vector2(x,y));
 function prism(id,color,poly,depth,bev,x,y,z,rx=0,ry=0,rz=0,wear=.05){
  add(id,color,new T.ExtrudeGeometry(new T.Shape(pts(poly)),{depth,curveSegments:detail?9:6,bevelThickness:bev,bevelSize:bev,bevelSegments:1,bevelEnabled:bev>0,steps:1}).translate(0,0,-depth/2),x,y,z,rx,ry,rz,wear);
 }
 const rect=(w,h)=>[[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]];
 function cham(w,h,c){return[[-w/2+c,-h/2],[w/2-c,-h/2],[w/2,-h/2+c],[w/2,h/2-c],[w/2-c,h/2],[-w/2+c,h/2],[-w/2,h/2-c],[-w/2,-h/2+c]];}
 function box(id,color,x,y,z,w,h,d,b=.026,rx=0,ry=0,rz=0,wear){
  if(b)prism(id,color,rect(w-2*b,h-2*b),d-2*b,b,x,y,z,rx,ry,rz,wear);
  else add(id,color,new T.BoxGeometry(w,h,d),x,y,z,rx,ry,rz,wear);
 }
 function cyl(id,color,x,y,z,rt,rb,h,n=10,rx=0,ry=0,rz=0,wear){
  add(id,color,new T.CylinderGeometry(rt,rb,h,detail?n:Math.max(5,Math.ceil(n*.65))),x,y,z,rx,ry,rz,wear);
 }
 function loft(id,color,rings,sides,x=0,y=0,z=0,ry=0,wear){
  const p=[];const P=(ri,j)=>{const [rad,h]=rings[ri],a=j*Math.PI*2/sides+Math.PI/sides; return [Math.cos(a)*rad,h,Math.sin(a)*rad];};
  for(let k=0;k<rings.length-1;k++)for(let j=0;j<sides;j++){const a=P(k,j),b=P(k,j+1),c=P(k+1,j+1),d=P(k+1,j);p.push(...a,...d,...b,...b,...d,...c);}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.computeVertexNormals();add(id,color,g,x,y,z,0,ry,0,wear);
 }
 function beam(id,color,a,b,w,d=w,bevel=.019){
  const dir=new T.Vector3(...b).sub(new T.Vector3(...a));const [x,y,z]=a.map((s,i)=>(s+b[i])/2);
  const rot=new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),dir.clone().normalize()));
  box(id,color,x,y,z,w,dir.length(),d,bevel,rot.x,rot.y,rot.z);
 }
 function ball(id,color,x,y,z,r,sx=1,sy=1,sz=1){
  add(id,color,new T.IcosahedronGeometry(r,detail?1:0).scale(sx,sy,sz),x,y,z);
 }
 const rand=i=>{const v=Math.sin(i*35.318+8.17)*43758.5453;return v-Math.floor(v);};
 const walk=['#d2b8a4','#c7aa96','#dfc5b4','#d5bbab','#b99782'];
 const edge=['#665f5e','#6e6764','#7c7370','#554f4d','#817975'];
 const slab=(x,z,w,d,i,palette,y=.119)=>prism('stone',palette[i%palette.length],
 [[-w*.49,-d*.29],[-w*(.31+.11*rand(i+62)),-d*.5],[w*(.21+rand(i+88)*.14),-d*.48],[w*.5,-d*(.24+.1*rand(i+16))],[w*(.41+.07*rand(i+34)),d*.33],[w*.29,d*.51],[-w*(.31+rand(i+11)*.17),d*.48],[-w*.51,d*.27]],
 .105+rand(i)*.016,.030,x,y+(.020*(rand(i+130)-.5)),z,-Math.PI/2,0,rand(i+1)*.173-.074,.123);
 // Closed tile, squat perimeter rim and deliberately staggered tan apron.
 prism('stone','#454139',cham(2.91,2.92,.24),.10,.028,0,.087,0,-Math.PI/2);
 for(let j=0;j<6;j++){
  const a=-1.12+j*.44;
  slab(-1.29,a,.38,.435,j,edge);slab(1.29,a,.38,.435,j+2,edge);
  if(j>0&&j<5){
   slab(a,-1.3,.43,.38,j+4,edge);
   if(j<3)slab(a,1.30,.44,.375,j+1,edge);
   else slab(a,1.283,.435,.341,j+1,edge,.091);
  }
 }
 slab(-1.26,1.26,.34,.33,7,edge);slab(1.26,1.26,.34,.34,1,edge);
 slab(-1.26,-1.26,.34,.33,2,edge);slab(1.26,-1.26,.33,.33,5,edge);
 for(const [i,x,z,w,d] of [[0,1.073,1.082,.54,.665],[1,.542,1.091,.642,.662],[2,-.015,1.078,.61,.645],[3,-.486,1.014,.56,.55],[4,-.916,.967,.46,.54],[5,1.03,.58,.55,.54],[6,.498,.582,.585,.51],[8,-.069,.565,.616,.57],[7,-.604,.556,.591,.53],[9,-.999,.501,.392,.55],[10,1.02,.169,.615,.51],[11,-.93,-.01,.405,.55],[12,.476,.157,.573,.49],[13,-.049,.119,.587,.495]])slab(x,z,w,d,i,walk,(i===0||i===1||i===2)?.142:.132);
 // Capture only walkable stone faces for the stamped tracks. Do not spread a
 // mark across a joint by putting a decal on an invisible horizontal plane.
 const walkSurface=[];
 {
  const a=bins.get('stone')[0], n=bins.get('stone')[1];
  for(let i=0;i<a.length;i+=9){
   if(n[i+1]<.36||a[i+1]<.163)continue;
   const v=[[a[i],a[i+1],a[i+2]],[a[i+3],a[i+4],a[i+5]],[a[i+6],a[i+7],a[i+8]]];
   walkSurface.push([v,n[i],n[i+1],n[i+2]]);
  }
 }
 const mainStart=new Map([...bins].map(([name,b])=>[name,b[0].length]));
 // Shed, +Z entrance. Aperture is actual open frame with a recessed red mat.
 box('wood','#50301c',.30,.235,-.31,1.72,.13,1.59,.036);
 const plank=['#88532d','#926239','#6a4529','#794a29','#a27342','#754628','#8c582e'];
 const yroof=x=>2.20+.38*(x-.24);
 // Full-height side and rear boards: tops are scribed to the eave plane, no
 // open seam beneath the roof. A separate dark top panel closes the interior.
 for(let i=0;i<7;i++){
   const z=-1.137+.219*i;
   for(const [j,x] of [[0,-.57],[1,1.154]]){
    const h=yroof(x*.98+.208)-.222+(j===0?.018:.020);
    box('wood',plank[(i+j*3)%7],x,.255+h/2,z,.129,h,.222,.01,0,0,.008*(rand(i+2*j)-.5),.094);
   }
 }
 for(let i=0;i<7;i++){
   const x=-.455+.257*i;
   const h=yroof(x*.98+.208)-.315;
   box('wood',plank[(i+1)%7],x,.255+h/2,-1.062,.257,h,.192,.013,0,0,.006*(rand(i)-.5),.09);
 }
 box('wood','#463120',.27,2.083,-.377,1.74,.14,1.50,.01,0,0,Math.atan(.38));
 for(const [x,z,far] of [[-.651,.39,false],[1.093,.38,false],[-.57,-1.028,true],[1.14,-1.031,true]]){
  const h=yroof(x*.98+.208)-.258;
  box('wood',far?'#704627':'#9c6d42',x,.225+h/2,z,.38,h,.39,.039,.009,far?.025:-.038,.012,.093);
  prism('iron',far?'#455965':'#445e71',cham(.435,far?.383:.431,.057),.414,.038,x,far?.352:.379,z);
  box('iron','#586e7d',x,far?.537:.584,z,.451,.072,.449,.019,0,far?.025:-.02,0);
  prism('iron',far?'#4b6169':'#5a7180',cham(.125,.122,.025),.039,.022,x+.047,.376,z+.209,-.034,-.033,.15);
  cyl('iron','#3b5361',x+.051,.378,z+.252,.053,.064,.043,7,Math.PI/2);
  box('iron','#3c535d',x-.206,.376,z+.011,.046,.105,.128,.012,0,0,-.047);
  if(!far)for(const [y,dx,dz,w,col] of [[.458,-.028,.23,.119,'#627681'],[.438,.002,.230,.116,'#516974'],[.406,-.102,.230,.078,'#536a75']]){
    const notch=[[-w*.47,-.011],[-w*.22,-.019],[w*.42,-.010],[w*.51,.006],[w*.03,.014],[-w*.39,.007]];
    prism('iron',col,notch,.007,.002,x+dx,y,z+dz,0,0,.035,.03);
  }
  cyl('iron','#354c55',x-.22,.36,z-.031,.041,.046,.056,7,0,0,Math.PI/2);
  if(detail&&z>0)for(let i=0;i<5;i++){
    const xx=x-.127+i*.053,h0=.19+rand(i+14)*.41;
    beam('wood',i%2?'#765033':'#89633c',[xx,.62+rand(i)*.09,z+.191],[xx+.008,.63+h0,z+.192],.008,.004,0);
  }
 }
 beam('wood','#764627',[-.63,1.711,.39],[1.04,2.272,.38],.248,.278,.039);
 box('red','#9f2111',.298,.343,-.186,1.08,.070,1.165,.035);
 const endBand=[
  [-.491,-.066],[-.477,.006],[-.428,.096],[-.307,.122],[.309,.116],[.431,.085],[.482,.019],[.485,-.061],
  [.390,-.113],[-.370,-.108],[-.466,-.093]
 ];
 prism('red','#be260f',endBand,.232,.070,.296,.514,.341,-.115,0,.021,.121);
 box('red','#a91f11',.294,.407,.405,.913,.081,.248,.047,-.11,0,.023,.094);
 box('wood','#654226',.298,.25,.475,1.07,.166,.255,.025,0,.009,.003);
 for(let i=0;i<4;i++)box('wood',plank[(i+2)%7],-.13+i*.262,.293,.571,.231,.087,.079,.01,0,0,.019*(i-1),.098);
 for(const [id,b] of bins){for(let i=(mainStart.get(id)??0);i<b[0].length;i+=3){b[0][i]=b[0][i]*.98+.208; b[0][i+2]=b[0][i+2]*.845-.409;}}
 const roofStart=new Map([...bins].map(([name,b])=>[name,b[0].length]));
 // Sloped roof. A single cedar shed pitch, staggered lap joints, and inset level-four plates.
 const a=Math.atan(.38),co=Math.cos(a),si=Math.sin(a);
 const roof=(u,v,h=0)=>[.16+u*co-h*si,2.247+u*si+h*co,-.468+v*.821];
 const deck=(id,c,u,v,h,w,t,d,b=.019,wear=.075)=>{
  box(id,c,...roof(u,v,h),w,t,d*.821,b,0,0,a,wear);
 };
 deck('jade','#104d44',-.056,0,.015,2.43,.13,2.39,.028);
 const green=['#14644e','#1d715b','#13634f','#1a745b','#105946','#196752','#217b63','#1d6b54','#18634e'];
 for(let i=0;i<8;i++)for(let j=0;j<2;j++){
  const v=j===0?-.595:.601,offset=(rand(i*2+j)-.5)*.085;
  deck('jade',green[(i+2*j)%9],-1.091+i*.305,v+offset,.093,.299,.147,1.195,.026,.09);
 }
 deck('jade','#19725c',1.058,-.018,.108,.214,.194,2.418,.03,.099);
 deck('jade','#1d6a59',-1.147,.034,.109,.215,.176,2.348,.031,.084);
 for(const [lo,hi,j] of [[-1.134,-.452,0],[-.43,.24,1],[.262,1.128,2]]){
   const u=(lo+hi)*.5;
   deck('jade',j===1?'#176750':'#1a765e',u,1.112,.133,hi-lo,.187,.249,.027,.107);
   deck('jade',j===1?'#308471':'#368e78',u,1.150,.225,hi-lo-.036,.016,.033,.003,.09);
 }
 for(const [u,v,d,i] of [[-.924,-1.134,.28,1],[-.634,-1.157,.31,2],[-.345,-1.148,.302,0],[-.064,-1.165,.316,3],[.213,-1.163,.296,2],[.499,-1.181,.319,0],[.784,-1.192,.323,1],[1.069,-1.144,.261,2]]){
  deck('jade',['#21765e','#1d6e58','#267c65','#196952'][i],u,v,.112,.284,.172,d,.026,.10);
 }
 for(const [u,v,w,d] of [[-.078,-.47,1.75,.966],[-.081,.470,1.762,.965]]){
  const [x,y,z]=roof(u,v,.189);
  const g=new T.ExtrudeGeometry(new T.Shape(pts([[-w*.5,-d*.325],[-w*.438,-d*.411],[w*.431,-d*.411],[w*.5,-d*.321],[w*.5,d*.319],[w*.447,d*.408],[-w*.423,d*.409],[-w*.5,d*.302]])),{depth:.052,bevelEnabled:true,bevelThickness:.019,bevelSize:.018,bevelSegments:1,steps:1}).translate(0,0,-.026).rotateX(-Math.PI/2).rotateZ(a);
  add('iron',v<0?'#66778b':'#6a798c',g,x,y,z,0,0,0,.033);
 }
 if(detail){
  for(const [u,v,w,d] of [[-.069,-.911,1.58,.020],[-.072,.011,1.61,.016],[-.721,.411,.017,.63],[.636,-.49,.020,.54],[.634,.328,.022,.57]]){
   deck('iron','#788895',u,v,.234,w,d<.1?.010:.005,d,.001,.042);
  }
 }
 let s=0;
 for(const [u,v] of [[-.651,-.823],[.705,-.866],[-.431,.610],[.618,.56]]){
  const [x,y,z]=roof(u,v,.280);
  cyl('iron','#566070',...roof(u,v,.232),.123,.122,.019,10,0,0,a);
  cyl('gold',['#ce8823','#dc972a','#d18620','#d89a33'][s++],x,y,z, .117,.124,.104,10,0,0,a);
  cyl('gold','#e7a63c',...roof(u,v,.331),.113,.121,.021,10,0,0,a);
  cyl('gold','#fac45c',...roof(u,v,.346),.100,.111,.016,10,0,0,a);
 }
 if(detail){
  for(let i=0;i<32;i++){
   const u=-.73+rand(i+110)*1.42,v=-.855+rand(i+131)*1.71;
   const p=roof(u,v,.232);
   box('iron',i%2?'#596975':'#7a8997',...p,.012+rand(i+211)*.025,.002,.010+rand(i+151)*.009,0,0,0,a+(rand(i+91)-.5)*.06,.05);
  }
  for(let i=0;i<12;i++){
   const u=(i%2===0?-1:1)*(.901+rand(i+8)*.131),v=-1.15+rand(i+44)*2.26;
   deck('jade',i%3===0?'#247860':'#125a48',u,v,.192,.007,.002,.055+rand(i+40)*.147,0,.045);
  }
 }
 // Fit the roof over the far wall. Stretch just the high side of the shed
 // pitch and transform its normals; the low overhang remains over the stoop.
 for(const [id,b] of bins)for(let i=(roofStart.get(id)??0);i<b[0].length;i+=3)if(b[0][i]>.12){
  b[0][i]=.12+(b[0][i]-.12)*1.194;
  const nx=b[1][i]/1.194,ny=b[1][i+1],nz=b[1][i+2],l=Math.hypot(nx,ny,nz);
  if(l>0){b[1][i]=nx/l;b[1][i+1]=ny/l;b[1][i+2]=nz/l;}
 }
 // Birdhouse: upright in slate boot, swept porch, cedar boards and deep round roost.
 const bx=-1.122,bz=-.706;
 box('wood','#644527',bx,1.057,bz+.035,.365,1.900,.38,.047,0,.033,.034,.119);
 prism('iron','#344b5a',cham(.468,.486,.074),.460,.042,bx,.394,bz);
 box('iron','#4e6470',bx,.633,bz,.467,.076,.481,.018,0,.03);
 cyl('iron','#3a515b',bx,.388,bz+.240,.043,.055,.038,7,Math.PI/2);
 const birdX=bx-.019,birdZ=bz+.152;
 const birdLift=.764;
 const birdStart=new Map([...bins].map(([name,b])=>[name,b[0].length]));
 prism('wood','#6f4428',cham(.985,.866,.176),.158,.039,birdX+.007,1.173,birdZ+.022,-Math.PI/2,0,.02,.1);
 prism('wood','#855633',[[-.50,-.30],[-.39,-.451],[.33,-.443],[.51,-.260],[.50,.26],[.349,.419],[.108,.468],[-.22,.452],[-.427,.368],[-.52,.229]],.064,.022,birdX+.011,1.245,birdZ+.033,-Math.PI/2,0,.019,.1);
 const floor=1.264;
 const frontZ=birdZ+.438;
 const face=new T.Shape(pts([[-.393,floor],[.393,floor],[.396,1.762],[.317,2.016],[.021,2.128],[-.264,2.024],[-.397,1.764]]));
 const opening=new T.Path();
 opening.moveTo(-.152,1.333);opening.lineTo(.149,1.333);opening.lineTo(.146,1.597);
 opening.bezierCurveTo(.136,1.802,-.152,1.804,-.154,1.597);opening.closePath();face.holes.push(opening);
 add('wood','#8f5b36',new T.ExtrudeGeometry(face,{depth:.067,curveSegments:detail?9:6,bevelEnabled:true,bevelThickness:.016,bevelSize:.016,bevelSegments:1}),birdX,0,frontZ-.058,0,0,0,.12);
 const arch=[];for(let i=0;i<=9;i++){const th=i*Math.PI/9;arch.push([Math.cos(th)*.192,1.590+Math.sin(th)*.197]);}
 arch.push([-.192,1.317],[-.153,1.317],[-.153,1.590]);
 for(let i=9;i>=0;i--){const th=i*Math.PI/9;arch.push([Math.cos(th)*.153,1.590+Math.sin(th)*.161]);}
 arch.push([.153,1.317],[.192,1.317]);
 prism('wood','#945d35',arch,.031,.008,birdX,0,frontZ+.049);
 box('wood','#2e2117',birdX,1.523,frontZ-.189,.47,.491,.072,.012);
 box('wood','#4b3320',birdX-.163,1.521,frontZ-.077,.053,.407,.219,.01);
 box('wood','#493120',birdX+.162,1.528,frontZ-.090,.060,.424,.207,.011);
 box('wood','#704729',birdX,1.312,frontZ-.088,.348,.064,.292,.011);
 beam('wood','#604023',[birdX+.043,1.344,frontZ-.123],[birdX+.041,1.660,frontZ-.123],.042,.078,.009);
 for(let i=0;i<4;i++){
  const z=birdZ-.29+i*.186, h=.519+.055*rand(i+14), bevel=.018+.009*rand(i+6);
  const sway=(rand(i+75)-.5)*.051;
  const size=.115+rand(i+56)*.03;
  box('wood',plank[i+1],birdX-.337+sway,1.275+h*.5,z,size,h,.18,bevel,.012*sway,0,.018);
  box('wood',plank[i+2],birdX+.345-sway*.5,1.277+h*.5,z,size,h,.181,bevel,0,0,.006);
  box('wood',plank[i+2],birdX-.276+i*.183,1.277+h*.5,birdZ-.333+sway*.22,.181,h,.111,bevel,0,0,sway*.4);
 }
 if(detail){
  // Small hewn notches in the roost's lip, sunk into the timber coating.
  for(const [x,z,ry,wl] of [[-.303,.436,.09,.128],[.017,.463,-.14,.098],[.335,.400,-.39,.077],[-.475,.209,.84,.078]]){
   prism('wood','#64422b',[[-wl/2,-.012],[-wl*.34,-.020],[wl*.51,.004],[wl*.26,.010]],.008,.002,birdX+x,1.217,birdZ+z,0,ry,.044,.079);
  }
 }
 box('wood','#725033',birdX,1.323,frontZ+.013,.294,.035,.102,.009);
 const birdRoofStart=new Map([...bins].map(([name,b])=>[name,b[0].length]));
 const pitch=.444;
 const birdRoof=['#0b3c32','#10463a','#104439','#164f40','#124c41','#0c3e37','#135044','#0b4036','#114637'];
 for(const sign of [-1,1])for(let i=0;i<4;i++){
  const z=birdZ-.348+i*.247+(.017*(rand(i+sign+37)-.5)),shadow=sign<0?.05:0;
  const sx=i===0?.543:i===3?.579:.593;
  const x=birdX+sign*(.253+(rand(i+29)-.38)*.046);
  const y=2.008+(rand(i+sign)-.5)*.071-shadow;
  box('jade',birdRoof[(i+3*sign+9)%9],x,y,z,sx,.177,.250,.025,0,(rand(i+4)-.5)*.038,-sign*(pitch+(rand(i+84)-.5)*.055),.12);
 }
 box('jade','#0e4338',birdX,2.088,birdZ-.011,.135,.098,.955,.016,0,0,.027);
 const underplank=new T.BoxGeometry(.723,.13,.731);
 add('wood','#563b28',underplank,birdX,1.896,birdZ,0,0,0,.087);
 // Antenna on the front half of the left roof slope.
 prism('iron','#627686',cham(.278,.272,.044),.092,.029,birdX-.169,2.086,birdZ-.059,-Math.PI/2,.36);
 prism('stone','#9b9688',cham(.198,.205,.034),.047,.019,birdX-.178,2.138,birdZ-.062,-Math.PI/2,.38);
 beam('iron','#8a8875',[birdX-.184,2.159,birdZ-.055],[birdX-.230,2.438,birdZ-.081],.078,.075,.022);
 ball('iron','#a29d89',birdX-.232,2.430,birdZ-.081,.101,1.05,.85,1.06);
 cyl('iron','#7b7b6f',birdX-.231,2.353,birdZ-.081,.046,.056,.045,10,0,0,.10);
 for(const [id,b] of bins)for(let i=(birdRoofStart.get(id)??0);i<b[0].length;i+=3){
   b[0][i]+=.024;b[0][i+1]+=.127;b[0][i+2]+=.041;
 }
 for(const [id,b] of bins){for(let i=(birdStart.get(id)??0);i<b[0].length;i+=3){
   b[0][i]=birdX+(b[0][i]-birdX)*1.107+.014;
   b[0][i+1]+=birdLift+Math.max(0,b[0][i+1]-1.55)*.42;
   b[0][i+2]=birdZ+(b[0][i+2]-birdZ)*1.184-.011;
  }}
 // Bowl has the open top and inset grey tools visible at level 4.
 const bx2=-1.124,bz2=.748, bowlN=detail?10:8;
 loft('red','#ba2114',[[0,.188],[.213,.188],[.321,.241],[.302,.472],[.272,.490],[.232,.459],[.215,.316],[0,.308]],bowlN,bx2,0,bz2,.16,.085);
 loft('iron','#758895',[[.286,.471],[.282,.500],[.250,.512],[.232,.484],[.216,.444]],bowlN,bx2,0,bz2,.16,.057);
 loft('iron','#43535c',[[.216,.444],[.206,.341],[0,.341]],bowlN,bx2,0,bz2,.16,.033);
 const bone=[[-.096,.025],[-.137,.04],[-.155,.017],[-.142,-.014],[-.157,-.031],[-.132,-.061],[-.101,-.048],[-.082,-.019],[.087,-.019],[.11,-.044],[.148,-.044],[.158,-.018],[.144,.001],[.159,.023],[.144,.053],[.113,.052],[.083,.024]];
 const badge=new T.ExtrudeGeometry(new T.Shape(pts(bone)),{depth:.009,bevelEnabled:true,bevelThickness:.005,bevelSize:.007,bevelSegments:1,steps:1});
 const badgeP=badge.attributes.position;
 for(let j=0;j<badgeP.count;j++){
  const u=badgeP.getX(j)*1.05,v=badgeP.getY(j)*1.13,w=badgeP.getZ(j),
   y=.343+v+u*.091,r=.312+(w+.002)-(y-.33)*.072,a=-.410+u/.318;
  badgeP.setXYZ(j,Math.sin(a)*r,y,Math.cos(a)*r);
 }
 badge.computeVertexNormals();add('paint','#ffe5ae',badge,bx2,0,bz2,0,0,0,0);
 const tools=[[-.14,-.02,-.46,.061],[.049,-.05,.78,.027],[.013,.058,-.88,.049],[-.042,.084,-.62,.09]];
 for(const [x,z,t,h] of tools){
   box('iron','#657787',bx2+x,.45+h,bz2+z,.07,.058,.286,.012,-.18,t,.03);
   cyl('iron','#788b99',bx2+x+.104*Math.sin(t),.489+h,bz2+z+.107*Math.cos(t),.058,.072,.033,8,0,t,.08);
 }
 // A separate tool silhouette clears the rim and casts a small shadow into the bowl.
 const wrench=[[-.034,-.181],[.040,-.183],[.042,.056],[.081,.102],[.081,.158],[.054,.205],[.027,.207],[.030,.147],[.008,.117],[-.024,.147],[-.026,.207],[-.065,.197],[-.088,.156],[-.081,.089],[-.044,.052]];
 prism('iron','#7e91a0',wrench,.046,.009,bx2-.110,.570,bz2-.089,-.97,-.24,.22,.046);
 // Ground rainbow: thick small arch, not printed onto the stones.
 function arc(id,color,r1,r0,x,y,z,depth,ry,tilt,seg){
  const p=[];
  for(let i=0;i<=seg;i++){const a=.03+i*(Math.PI-.073)/seg;p.push([r1*Math.cos(a),r1*Math.sin(a)]);}
  for(let i=seg;i>=0;i--){const a=.03+i*(Math.PI-.073)/seg;p.push([r0*Math.cos(a),r0*Math.sin(a)]);}
  prism(id,color,p,depth,.004,x,y,z,tilt,ry,-.047,.036);
 }
 const rails=['#aa2416','#f1481e','#ffaf28','#fff342','#52d629','#20ae3b','#296bdd','#6326c3'];
 for(let i=0;i<rails.length;i++){const r=.425-i*.030;arc(i===0?'red':'paint',rails[i],r,r-.031,-.575,.250,1.086,.104,.105,-1.16,detail?18:11);}
 // Paw, two hoofprints and faint apron grooves are geometry at the local surface.
 function inlay(poly,x,z,angle,color){
  const sn=Math.sin(angle),cs=Math.cos(angle);
  const glyph=poly.map(([a,b])=>new T.Vector2(x+a*cs-b*sn,z-a*sn-b*cs));
  const faces=T.ShapeUtils.triangulateShape(glyph,[]), out=[], nrm=[];
  const cross=(a,b,p)=>((b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0]));
  const range=(a,k)=>[Math.min(...a.map(p=>p[k])),Math.max(...a.map(p=>p[k]))];
  for(const ids of faces){
   const clip=ids.map(i=>glyph[i].toArray()), [xl,xr]=range(clip,0),[zt,zb]=range(clip,1);
   for(const [vs,nx,ny,nz] of walkSurface){
    const f=vs.map(v=>[v[0],v[2]]); const [x0,x1]=range(f,0),[z0,z1]=range(f,1);
    if(x1<xl||x0>xr||z1<zt||z0>zb)continue;
    if(cross(f[0],f[1],f[2])<0)f.reverse();
    let inside=clip;
    for(let i=0;i<3&&inside.length;i++){
     const prev=inside;inside=[];
     const A=f[i],B=f[(i+1)%3];
     for(let j=0;j<prev.length;j++){
      const p=prev[j],q=prev[(j+1)%prev.length],a=cross(A,B,p),b=cross(A,B,q);
      if(a>=-1e-9)inside.push(p);
      if((a>0&&b<0)||(a<0&&b>0)){const t=a/(a-b);inside.push([p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t]);}
     }
    }
    if(inside.length<3)continue;
    if(cross(inside[0],inside[1],inside[2])>0)inside.reverse();
    const [x0p,y0,z0p]=vs[0];
    for(let k=1;k<inside.length-1;k++){
     const tri=[inside[0],inside[k],inside[k+1]];
     if(Math.abs(cross(...tri))<1e-9)continue;
     for(const [u,v] of tri){out.push(u,y0+(nx*(x0p-u)+nz*(z0p-v))/ny+.0017,v);nrm.push(nx,ny,nz);}
    }
   }
  }
  if(!out.length)return;
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(out,3));g.setAttribute('normal',new T.Float32BufferAttribute(nrm,3));
  add('stone',color,g,0,0,0,0,0,0,.047);
 }
 const stamp=(x,z,w,h,rot,c='#7d786e')=>{
  const steps=detail?14:10;const p=[];
  for(let i=0;i<steps;i++){const t=i*2*Math.PI/steps;p.push([Math.cos(t)*w*(.89+rand(i+Math.floor(x*33))*.18),Math.sin(t)*h*(.88+rand(i+9)*.22)]);}
  inlay(p,x,z,rot,c);
 };
 stamp(.177,1.117,.267,.207,-.32,'#827a6e');stamp(.263,.893,.077,.088,-.36);stamp(.512,.866,.075,.080,.12);stamp(.731,.958,.075,.084,-.20);stamp(.752,1.166,.068,.080,-.39);
 for(const [x,z,rot] of [[.836,.443,-.35],[1.172,.685,-.47]]){
  const p=[],steps=detail?10:7;
  for(let i=0;i<=steps;i++){const a=i*Math.PI/steps;p.push([Math.cos(a)*(.130+.006*rand(i+25)),Math.sin(a)*(.178+.015*rand(i+21))-.038]);}
  for(let i=steps;i>=0;i--){const a=i*Math.PI/steps;p.push([Math.cos(a)*(.065+.008*rand(i+16)),Math.sin(a)*.105-.040]);}
  inlay(p,x,z,rot,'#7d7366');
 }
 for(const [i,x,z,w] of [[0,-.96,1.4,.086],[1,.04,1.429,.057],[2,.2,1.432,.052],[3,-1.43,-.78,.066],[4,1.43,-1.16,.043],[5,-1.4,.31,.054]]){
  if(detail||i<3)ball('stone',edge[(i+3)%edge.length],x,.055,z,w,1,.65,.78);
 }
 // Chips around the front apron and a characteristic slate fragment by the bowl.
 ball('stone','#506571',-1.222,.132,1.051,.105,1,.57,.70);
 ball('stone','#746f69',-1.387,.076,.774,.059,.85,.63,.72);
 ball('stone','#504c48',-1.375,.057,-1.3,.062,1,.73,.83);
 ball('stone','#7f736a',.116,.051,1.448,.053,.9,.8,1.21);
 ball('stone','#746c65',-.316,.065,1.453,.066,.91,.73,.72);
 if(detail){
  for(const [a,b] of [
   [[.79,.218,1.25],[.665,.221,1.04]],[[.668,.221,1.04],[.733,.212,.903]],
   [[.948,.222,.923],[.898,.222,.827]],[[.898,.222,.827],[.941,.221,.712]],[[.410,.221,.778],[.343,.221,.706]],
   [[.176,.214,.85],[.1,.214,.72]],[[-.291,.215,.89],[-.364,.215,.791]],[[.849,.22,.724],[.923,.22,.638]]]){
    beam('stone','#988479',a,b,.011,.004,0);
  }
  for(let i=0;i<21;i++){
   const z=-1.02+rand(i+80)*1.42,y=.60+rand(i+43)*1.24,h=.049+rand(i+14)*.24;
   if(y+h<yroof(1.19)-.185)beam('wood',i%3?'#8a5d37':'#64452c',[1.392,y,z*.845-.409],[1.393,y+h,(z+.012*(rand(i+91)-.5))*.845-.409],.006,.004,0);
  }
  for(let i=0;i<8;i++){
   const x=birdX-.31+rand(i+8)*.19,y=1.303+rand(i+97)*.32;
   beam('wood',i%2?'#735031':'#a47449',[x,y,frontZ+.016],[x+.006,y+.052+rand(i+16)*.137,frontZ+.018],.004,.004,0);
  }
 }
 return [...bins].map(([id,[p,n,c]])=>{
  for(let i=0;i<p.length;i+=3){
   p[i+1]*=.959;
   const ny=n[i+1]/.959,l=Math.hypot(n[i],ny,n[i+2]);
   if(l>0){n[i]/=l;n[i+1]=ny/l;n[i+2]/=l;}
  }
  const g=new T.BufferGeometry(), data=[[],[],[]], keyToIndex=new Map(), indices=[];
  // Weld strictly identical vertices without welding across hard corners or pigment changes.
  for(let i=0;i<p.length;i+=3){
   const key=[...p.slice(i,i+3),...n.slice(i,i+3),...c.slice(i,i+3)].map(Math.fround).join(',');
   if(!keyToIndex.has(key)){
    keyToIndex.set(key,data[0].length/3);
    for(const [j,src] of [p,n,c].entries())data[j].push(src[i],src[i+1],src[i+2]);
   }
   indices.push(keyToIndex.get(key));
  }
  for(const [i,k] of ['position','normal','color'].entries())g.setAttribute(k,new T.Float32BufferAttribute(data[i],3));
  g.setIndex(indices);
  g.computeBoundingBox();g.computeBoundingSphere();g.name='Pet House 4 / '+id;
  return [id,g,family[id]];
 });
}
// Local, deterministic pigment variation. Position is in model units, so pooled
// materials and instanced copies have the same finish with no texture allocation.
function finish(m,id){
 const tune={
   stone:[.095,.078,'vec3(16.0, 20.0, 18.0)'],
   wood:[.13,.098,'vec3(34.0, 3.2, 39.0)'],
   jade:[.106,.067,'vec3(16.0, 12.0, 16.0)'],
   iron:[.067,.036,'vec3(14.0, 18.0, 15.0)'],
   gold:[.020,.023,'vec3(11.0, 12.0, 13.0)'],
   red:[.050,.044,'vec3(16.0, 25.0, 15.0)'],
   paint:[.020,.018,'vec3(18.0, 21.0, 19.0)'],
 }[id];
 m.customProgramCacheKey=()=> 'wbl-pet-house-4:' + id;
 m.onBeforeCompile=(s)=>{
  s.vertexShader=s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 wblLocal;')
   .replace('#include <begin_vertex>', '#include <begin_vertex>\nwblLocal = position;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
 varying vec3 wblLocal;
 float wblHash(vec3 p){p=fract(p*.3183099+vec3(.17,.31,.47));p*=17.0;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
 float wblNoise(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);
  return mix(mix(mix(wblHash(i),wblHash(i+vec3(1,0,0)),f.x),mix(wblHash(i+vec3(0,1,0)),wblHash(i+vec3(1,1,0)),f.x),f.y),
    mix(mix(wblHash(i+vec3(0,0,1)),wblHash(i+vec3(1,0,1)),f.x),mix(wblHash(i+vec3(0,1,1)),wblHash(i+vec3(1,1,1)),f.x),f.y),f.z);}`)
   .replace('#include <color_fragment>',`#include <color_fragment>
  vec3 brush = wblLocal * ${tune[2]};
  float wblBroad=wblNoise(brush*.37)-.50;
  vec3 wblWarp=sin(brush.zxy*vec3(.59,.74,.62)+vec3(.8,2.4,5.7))*.225;
  float wblGrain=wblNoise(brush*1.70+wblWarp*.81+2.7)-.50;
  float wblFade=1.0-smoothstep(.7,2.25,length(fwidth(brush)));
  float wblFilament=abs(sin(dot(brush,vec3(1.50,0.41,1.74))+1.1*wblGrain))*wblFade;
  float wblEdgeWear=smoothstep(.36,.58, wblBroad+.27*wblFilament);
  diffuseColor.rgb *= 1.0 + ${tune[0].toFixed(3)}*2.0*wblBroad + ${tune[1].toFixed(3)}*2.0*wblGrain*wblFade + ${(['wood','jade','iron'].includes(id)?.038:.013).toFixed(3)}*wblEdgeWear;`);
  if(id==='iron'||id==='jade')s.fragmentShader=s.fragmentShader.replace('#include <roughnessmap_fragment>',
     '#include <roughnessmap_fragment>\nroughnessFactor = clamp(roughnessFactor + wblBroad*.12 - wblEdgeWear*.09, .43, 1.0);');
 };
 return m;
}
function batch(T,detail){
 let p=pool.get(T);if(!p){p={m:new Map()};pool.set(T,p);}
 const k=detail?'high':'low';
 return p[k]??=parts(T,detail).map(([id,g,[roughness,metalness]])=>{
  if(!p.m.has(id))p.m.set(id,finish(new T.MeshStandardMaterial({name:'Pet House / '+id,vertexColors:true,roughness,metalness}),id));
  return [id,g,p.m.get(id)];
 });
}
export function createPetHouse(THREE,{detail=true}={}){
 const group=new THREE.Group();group.name='Pet House 4';group.userData={...PET_HOUSE,detail};
 for(const [id,g,m] of batch(THREE,detail)){const o=new THREE.Mesh(g,m);o.name=id;o.castShadow=true;o.receiveShadow=true;group.add(o);}
 return group;
}
export function instancePetHouses(THREE,matrices,{detail=true}={}){
 const group=new THREE.Group();group.name='Pet House 4 / instances';group.userData={...PET_HOUSE,detail};
 if(!matrices.length)return group;
 for(const [id,g,m] of batch(THREE,detail)){const o=new THREE.InstancedMesh(g,m,matrices.length);matrices.forEach((matrix,i)=>o.setMatrixAt(i,matrix));o.instanceMatrix.needsUpdate=true;o.name=id;o.castShadow=true;o.receiveShadow=true;group.add(o);}
 return group;
}
