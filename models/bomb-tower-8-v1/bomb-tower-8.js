// War Base Lab: original static, nonfunctional Bomb Tower 8 display geometry.
export const bombTower8Spec=Object.freeze({id:'bomb-tower-8',level:8,townHall:13,footprint:Object.freeze([3,3]),front:'+Z',frontYaw:0,origin:Object.freeze([0,0,0]),height:2.293});
const appearances=Object.freeze({normal:'Standard empty-deck catalog appearance'});
const pools=new WeakMap();
const family={
 stone:[.87,.028],steel:[.73,.11],warm:[.59,.097],violet:[.81,.055],ice:[.58,.036],wood:[.87,0],ember:[.77,.0],
};
const rand=i=>{const r=Math.sin(i*59.113+13.389)*43758.5453;return r-Math.floor(r);};
const lerp=(x,y,t)=>x+(y-x)*t;
function parts(T,detail,which){
 const bin=new Map(), C=new T.Color(), X=new T.Color();
 const P=(a)=>a.map(x=>new T.Vector2(...x));
 const matrix=(x=0,y=0,z=0,rx=0,ry=0,rz=0,sx=1,sy=1,sz=1)=>new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),new T.Vector3(sx,sy,sz));
 const A=(m,x=0,y=0,z=0,rx=0,ry=0,rz=0,sx=1,sy=1,sz=1)=>m.clone().multiply(matrix(x,y,z,rx,ry,rz,sx,sy,sz));
 const root=new T.Matrix4();
 function add(id,color,g,m=root,wear=.07){
  g.applyMatrix4(m);
  g.scale(.919,1,1);
  // Tuck the top rim and front footing without shrinking the mid-height side fins.
  const vertices=g.attributes.position;
  for(let i=0;i<vertices.count;i++){const y=vertices.getY(i),x=vertices.getX(i);const k=y>1.62?1-Math.min(.045,(y-1.62)*.092):1;vertices.setX(i,x*k);}
  const h=g.index?g.toNonIndexed():g, pos=h.attributes.position.array, n=h.attributes.normal.array, colors=h.attributes.color?.array; 
  let b=bin.get(id);if(!b){b=[[],[],[]];bin.set(id,b);}
  C.set(color);
  for(let i=0;i<pos.length;i+=3){
   const x=pos[i],y=pos[i+1],z=pos[i+2],ny=n[i+1];
   const flecks=(Math.sin(x*18.3+y*12.81+z*8.29)+.36*Math.sin(x*63.1+z*28.15))*wear;
   const ao=Math.max(0,.29-y)*(id==='ice'?.04:.25);
   X.copy(C).multiplyScalar((.9+.076*ny+Math.min(.058,y*.081)+flecks-ao));
   if(colors){X.r*=colors[i];X.g*=colors[i+1];X.b*=colors[i+2];}
   b[0].push(x,y,z);b[1].push(n[i],ny,n[i+2]);b[2].push(X.r,X.g,X.b);
  }
  if(h!==g)h.dispose();g.dispose();
 }
 function prism(id,c,p,d,b,m= root,wear=.06){
  const bevel=detail||b>=.029?b:0;
  const geo=new T.ExtrudeGeometry(new T.Shape(P(p)),{depth:d+2*(b-bevel),bevelEnabled:bevel>0,bevelThickness:bevel,bevelSize:bevel,bevelSegments:1,steps:1,curveSegments:detail?10:6}).translate(0,0,-(d+2*(b-bevel))/2);
  add(id,c,geo,m,wear);
 }
 function box(id,c,w,h,d,b,m=root,wear=.06){
  if(b>0)prism(id,c,[[-w/2+b,-h/2+b],[w/2-b,-h/2+b],[w/2-b,h/2-b],[-w/2+b,h/2-b]],d-2*b,b,m,wear);
  else add(id,c,new T.BoxGeometry(w,h,d),m,wear);
 }
 // Surface with polygon rings in XZ, indexed wound outward and top/bottom capped, invisible underside closed.
 function course(id,base,levels,m=root,wear=.065){
   const q=[],rgb=[];
   const ps=levels[0][1];
   if(ps.reduce((a,[x,z],i)=>{const [X,Z]=ps[(i+1)%ps.length];return a+x*Z-z*X;},0)<0)
    levels=levels.map(([y,p,c])=>[y,p.slice().reverse(),c]);
   function v(p,c){q.push(...p);const a=new T.Color(c??'#ffffff');
    if(id==='ice'){const tint=.94+.09*Math.sin(p[0]*3.8+p[2]*4.4)-.083*p[2];a.multiplyScalar(tint);a.r*=.88+.13*Math.sin(p[0]*4.2+.94);a.b*=p[1]<1.43?1.12:1.055;
     if(p[1]<1.42){const wash=.96+.16*Math.sin((p[0]+.31)*14.8)+.043*p[1];a.r*=wash*.93;a.g*=wash*1.035;a.b*=wash*1.062;}
}
    else if(id==='stone'){a.multiplyScalar(.97+.065*Math.sin(p[2]*5.6+3*p[0])-.027*p[2]);}
    rgb.push(a.r,a.g,a.b);
   }
   for(let j=0;j<levels.length-1;j++){
    const [y,l,lc]=levels[j], [h,u]=levels[j+1];
    for(let i=0;i<l.length;i++){
     const k=(i+1)%l.length;
     const a=[l[i][0],y+(l[i][2]??0),l[i][1]],b=[u[i][0],h+(u[i][2]??0),u[i][1]],d=[l[k][0],y+(l[k][2]??0),l[k][1]],e=[u[k][0],h+(u[k][2]??0),u[k][1]];
     for(const p of [a,b,e,a,e,d])v(p,lc);
    }
   }
   for(const j of [0,levels.length-1]){
    const [y,p,c]=levels[j];for(const f of T.ShapeUtils.triangulateShape(P(p),[])){
     const [a,b,d]=f.map(i=>p[i]),dx=(b[0]-a[0])*(d[1]-a[1])-(b[1]-a[1])*(d[0]-a[0]);
     if((j>0&&dx>0)||(j===0&&dx<0))f.reverse();
     const peek=id==='ice'&&j>0&&detail?new T.Color(c).multiplyScalar(.94+.14*rand(f[0]+f[2]*11)):null;
     for(const k of f)v([p[k][0],y+(p[k][2]??0),p[k][1]],peek??c);
    }
   }
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(q,3));g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));g.computeVertexNormals();add(id,base,g,m,wear);
 }
 // Design based on the standard empty-deck Level 8 catalog view.
 const pi=Math.PI;
 const R=(a)=>A(root,0,0,0,0,a,0);
 const H=-pi/2;
 const oct=(w,d,k)=>[[-w/2+k,-d/2],[w/2-k,-d/2],[w/2,-d/2+k],[w/2,d/2-k],[w/2-k,d/2],[-w/2+k,d/2],[-w/2,d/2-k],[-w/2,-d/2+k]];
 const mov=(p,f=1,g=f,dx=0,dz=0)=>p.map(([x,z])=>[x*f+dx,z*g+dz]);
 const rung=(id,c,w,d,h,y,cut,m=root,wear=.08)=>course(id,'#ffffff',[[y,oct(w*.95,d*.95,cut),c],[y+h*.23,oct(w,d,cut),c],[y+h*.79,oct(w,d,cut),c],[y+h,oct(w*.98,d*.97,cut),c]],m,wear);
 const cyl=(id,c,rt,rb,h,m=root,wear=.08,n=detail?20:12)=>add(id,c,new T.CylinderGeometry(rt,rb,h,n),m,wear);
 const sph=(id,c,r,m=root,wear=.09,n=detail?28:16,k=detail?18:10)=>add(id,c,new T.SphereGeometry(r,n,k),m,wear);
 const plate=(id,c,pts,d,m,bevel=.012)=>prism(id,c,pts,d,bevel,m,.1);
 // Low warm-gray support visible inside the open footing. No square floor pad.
 rung('stone','#252a33',1.60,1.39,.110,.012,.151,A(root,0,0,-.095));
 rung('steel','#261d29',1.21,1.19,.101,.097,.23);
 const centers=[[-.747,-.747],[.749,-.740],[.598,.756],[-.562,.745]];
 centers.forEach(([x,z],i)=>{
  const p=A(root,x,0,z,Math.atan2(z,x)*.010,[pi,pi/2,0,-pi/2][i],.014*(i-1.7));
  const t=[[ -.330,-.270],[-.075,-.346],[.187,-.335],[.342,-.244],[.348,.043],[.355,.255],[.203,.359],[.156,.339],[.096,.374],[-.085,.350],[-.128,.372],[-.248,.337],[-.328,.238],[-.345,-.031]].map(([u,v],j)=>[u+(.016*(rand(i*89+j)-.5)),v+.016*(rand(i*37+j+3)-.5)]);
  const rear=i<2, taper=rear?.88:1;
  const S=(f,g,dx=0,dz=0,step=0,flare=0)=>mov(t,f*taper,g,dx,dz).map(([u,v],j)=>{
   const inner=i===2?u:v, front=i===2?v:u;
   const sweep=rear?0:Math.max(0,inner+.017)*flare;
   const notch=step*(j===7||j===10?1.0:j===6||j===11?.2:.06);
   const slope=rear?0:step*Math.max(0,inner+.13)*.32+step*Math.max(0,front+.22)*.17;
   const x=i===3?u*.96:(u+sweep)*(rear?1:.94),z=i===3?(v+sweep)*.94:v;
   return [x,z,notch+slope];
  });
  const rim=(p,k)=>p.map(([u,v],j)=>[u,v,k*(v*.19-u*.21)+.013*Math.sin(i+j*.63)]);
  course('stone','#ffffff',[
   [.004,S(rear?.91:.75,rear?.96:.82,.004,-.032,rear?.040:.304),'#232a2f'],
   [.102,S(1.062,1.029,.019,-.021,rear?.023:.147,.067),'#26323d'],
   [.274,S(1.084,1.025,.005,-.031,.024,.277),'#2a3843'],
   [rear?.650:.683,rim(S(.90,.89,-.018,-.003,0,.201),.77),'#2d3d47'],
   [rear?.779:.820,rim(S(.78,.81,-.033,-.014),1.17),'#2d3a44'],
   [rear?.816:.878,rim(S(.69,.74,-.044,-.039),1.01),'#3f505b'],
  ],p,.10);
  course('ice','#ffffff',[
   [.642,mov(oct(.414,.429,.045),1,1,-.005,.022),'#4c6791'],
   [.832,mov(oct(.387,.406,.046),1,1,-.021,.019),'#6287ae'],
   [1.180,mov(oct(.347,.378,.041),1,1,-.040,-.034),'#7399c9'],
   [1.337,mov(oct(.350,.381,.044),1,1,-.049,-.054),'#6b8db4'],
  ],A(p,-.065,0,-.044),.083);
  // Dark edge caps visibly enclose a wedge-shaped heel apron and its slate face.
  for(let j=0;j<2;j++){
   const s=A(p,0,0,0,0,j?pi/2:0);
   const isFront=(i===2&&!j)||(i===3&&j);
   const foot=A(s,j?.005:-.021,.359,isFront?.362:.299,-.175,.014*(i-1.1),j?.086:-.10,isFront?.90:.80,isFront?1.19:1.04,1);
   const panel=[[-.146,-.226],[.106,-.237],[.143,-.188],[.128,.184],[.083,.243],[-.119,.215],[-.148,.131]];
   plate('violet',j?'#474456':'#4b465a',panel,j?.079:.092,foot,.018);
   const crest=A(foot,-.005,.068,.067,0,.03,.028,.95,.96,1);
   plate('steel','#2f3c48',[[-.081,.066],[.092,.059],[.043,-.077],[-.027,-.082]],.015,crest,.009);
   plate('ice',j?'#79b8be':'#86cbd0',[[-.070,.039],[.061,.041],[.010,-.060],[-.016,-.051]],.016,A(crest,0,.007,.017,0,0,isFront?-.13:.00),.004);
   if(isFront){
    const teeth=[[-.152,.171,.331,-.21],[-.084,.101,.359,.03],[.127,.171,.339,.22]];
    for(const [u,h,z,tilt] of teeth){
     const p0=[[-.043,.019],[.029,.023],[.051,h*.55],[.024,h],[-.036,h*.72]];
     plate('stone','#303c48',p0,.091,A(s,u,.006,z,-.164,.047,tilt),.006);
    }
   }
   if((j&&i!==3)||(!j&&i===3)){
    const blade=[[-.168,-.047],[.155,-.055],[.151,.032],[.044,.105],[-.082,.093]];
    plate('steel','#43595e',blade,.121,A(s,.218,rear?.49:.55,.261,-.28,.16,.04),.006);
   }
  }
 });
 // Sloping outer armor at the backs of the four teal supports.
 for(const i of [0,1]){
  const [x,z]=centers[i],q=A(root,x*.91,.63,z*.90,0,[pi,pi/2,0,-pi/2][i],0);
  const guard=[[-.225,-.287],[.147,-.339],[.201,-.244],[.164,.106],[.051,.476],[-.061,.511],[-.175,.167]];
  plate('stone','#303b45',guard,i<2?.176:.129,A(q,.135,.047,.080,-.24,.15,.145),.011);
  if(i<2)plate('steel','#35454a',[[-.12,-.125],[.141,-.111],[.188,.060],[.010,.094],[-.123,.047]],.149,A(q,.225,.105,.135,-.27,.31,.14),.009);
 }
 // Two iron cowl rails are continuous from the lower corner guards towards
 // the pale-blue overhang. Their lower ends tie into the front heels.
 for(let side of [-1,1]){
  const z=side<0?.079:.095,theta=side*pi/2;
  const p=A(root,side*.958,.593,z,0,theta,.062*side);
  const C=[[-.320,-.283],[-.138,-.418],[.089,-.396],[.267,-.232],[.257,-.103],[.099,.122],[-.091,.306],[-.202,.280],[-.225,.071],[-.316,-.134]];
  plate('stone','#293744',C,.163,p,.021);
  const tip=[[-.105,.013],[.092,.010],[.165,.055],[.109,.115],[-.042,.105]];
  plate('steel','#3d4b55',tip,.115,A(p,.113,-.046,.074,-.13,.18,-.03),.009);
 }
 // Rear/sides are conservative continuations; no opaque wall covers the ornament.
 for(let j=1;j<4;j++){
  const p=R(j*pi/2);
  const brace=[[-.622,-.044],[-.566,-.101],[.632,.102],[.600,.188],[.522,.175],[-.624,.023]];
  plate('stone','#39444b',brace,.093,A(p,0,.761,.647,0,.014,.028),.012);
 }
 // The two rails crossing the sides sit in iron saddles at leg-height.
 for(const side of [-1,1]) for(const front of [-1,1]){
  const q=A(root,side*.626,.781,front*.576,0,side*pi/2,0);
  const n=[[-.106,-.073],[.118,-.068],[.109,.090],[-.081,.085]];
  plate('steel','#263741',n,.103,q,.016);
 }
 // The brown-charcoal object underneath is a single decorative shell, not a modeled mechanism.
 const body=A(root,-.026,.651,.019,0,.08,-.06,.88,.94,.94);
 sph('steel','#452b2b',.480,body,.12);
 const lower=A(body,0,-.365,.057,0,0,.035);
 cyl('warm','#703322',.321,.276,.168,lower,.14,detail?17:10);
 cyl('warm','#946138',.291,.264,.043,A(lower,0,-.090,.005),.11,detail?17:10);
 const plates=[
  [-.63,.35,.72,'#201c27'],[-.33,-.41,.89,'#692e31'],[.34,-.55,.76,'#613229'],[.69,-.18,.70,'#241d28'],
  [.72,.29,.72,'#3a2d37'],[-.44,-.71,.56,'#492532'],[-.73,.07,-.68,'#211d25'],[.65,-.21,-.73,'#332a33']
 ];
 for(const [u,v,w,c] of plates){
  const forward=new T.Vector3(u,v,w).normalize(),p=forward.clone().multiplyScalar(.479);
  const pose=new T.Matrix4().compose(p,new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),forward),new T.Vector3(1,1,1));
  cyl('violet',c,.046,.063,.022,body.clone().multiply(pose),.09,detail?8:6);
 }
 const hood=A(body,.134,.176,.365,.827,.03,-.47);
 cyl('steel','#181727',.176,.193,.099,hood,.062);
 cyl('violet','#242735',.148,.165,.085,A(hood,0,.067,0),.065);
 cyl('steel','#303b46',.096,.131,.050,A(hood,0,.122,0),.080);
 const cord=new T.CatmullRomCurve3([[0,.151,0],[.010,.181,-.010],[.027,.202,-.028],[.040,.233,-.032],[.043,.270,-.015],[.031,.286,.006]].map(a=>new T.Vector3(...a)));
 add('wood','#aaa391',new T.TubeGeometry(cord,detail?10:6,.021,detail?6:4,false),hood,.12);
 for(let i=0;i<(detail?5:2);i++){
  const f=cord.getPoint(.61+.065*i);
  add('wood',i===0?'#746b64':i%2?'#b9b1a3':'#968d7b',new T.SphereGeometry(.018,6,4),A(hood,f.x+.013*Math.sin(i*2),f.y,f.z+.012*Math.cos(i*2),0,0,0,.91,.62,.9),.07);
 }
 // Baked, subdued depth accent and a low irregular yellow/orange flame tongue set.
 const emberWave=[
   [-.286,.070],[-.259,.025],[-.217,.033],[-.183,.001],[-.150,.009],[-.111,.039],[-.070,.027],[-.014,.004],
   [.006,.026],[.052,.031],[.081,.011],[.099,.016],[.136,.042],[.188,.038],[.221,.009],[.258,.039],[.291,.067],
   [.287,.120],[.249,.159],[.172,.170],[.082,.151],[.011,.176],[-.095,.152],[-.210,.179],[-.278,.142],
 ];
 const seat=A(root,-.005,.102,.583,-.32,0,-.069);
 const use=detail?emberWave:emberWave.filter((_,i)=>i%2===0||i===17);
 plate('warm','#8c3b13',emberWave.map(([x,y])=>[x*.976,y*.74+.052]),.153,A(seat,0,.040,-.080),.011);
 plate('ember','#ffcf29',use,.096,seat,.008);
 const inner=[[-.228,.087],[-.193,.047],[-.144,.072],[-.097,.044],[-.065,.064],[.015,.040],[.074,.076],[.136,.057],[.189,.052],[.231,.080],[.213,.127],[.125,.122],[.040,.126],[-.037,.112],[-.175,.123]];
 plate('ember','#fff05a',detail?inner:inner.filter((_,i)=>i%3!==1),.022,A(seat,-.004,-.008,.054),.004);
 // Apron: a broad middle blue belt with a central droop and beveled lower cut-offs.
 const upper=A(root,0,.141,-.139,0,0,0,.805,1,.669);
 const arp=A(root,0,.053,-.102,0,0,0,.868,1,.745);
 const apron=[[-.800,-.955],[.800,-.955],[.958,-.795],[.958,.697],[.885,.857],[.765,.956],[.546,.956],[.400,.956],[.285,.956],[.196,.956],[-.305,.956],[-.620,.956],[-.776,.949],[-.887,.849],[-.958,.727],[-.958,-.797]];
 const bottom=(f,g,k)=>mov(apron,f,g).map(([x,z],i)=>[x,z,k*([0,0,0,.034,.020,.011,.006,.021,.095,.024,-.006,-.001,.015,.033,.042,0][i])]);
 const stretch=(p,px,pz)=>mov(p,px,pz).map(([x,z])=>[x*(1.-Math.max(0,.29-z)*.117),z]);
 const taperAp=(p,f,g,k)=>bottom(f,g,k).map(([x,z,dy])=>[x*(1.-Math.max(0,.16-z)*.104),z,dy]);

 course('violet','#ffffff',[
  [1.146,taperAp(apron,.885,.85,1.08),'#292d42'],
  [1.177,taperAp(apron,.984,.98,.91),'#32364b'],
  [1.216,taperAp(apron,1.018,1.01,.53),'#454a66'],
 ],arp,.08);
 course('ice','#ffffff',[
  [1.164,taperAp(apron,.977,.980,1.04),'#4f719e'],
  [1.226,taperAp(apron,1.042,1.04,.33),'#739bca'],
  [1.531,stretch(apron,1.075,1.06),'#78a4cd'],
  [1.558,stretch(apron,1.037,1.04),'#93b7d9'],
 ],arp,.08);
 rung('steel','#144c61',1.851,1.904,.263,1.451,.126,A(upper,0,0,.039));
 rung('steel','#296e87',1.844,1.904,.036,1.664,.123,A(upper,0,0,.039));
 for(let i=0;i<4;i++)rung('violet','#63405d',1.537,.161,.089,1.715,.024,A(A(upper,0,0,0,0,i*pi/2),0,0,.785));
 rung('wood','#236378',1.702,1.717,.084,1.695,.176,upper);
 // Broad horizontal teal planks, with irregular seams and aligned side grain.
 for(let i=0;i<8;i++){
  const z=-.728+i*.204+.007*Math.sin(i*3.2),w=[1.27,1.61,1.65,1.65,1.658,1.646,1.60,1.29][i];
  const b=oct(w,.193+.004*Math.sin(i*4),.020);
  const c=['#307e94','#2d8197','#39899c','#277f98','#237186','#347d90','#2b7b90','#286d83'][i];
  course('wood','#ffffff',[[1.757,mov(b,.985),'#266479'],[1.780,b,c],[1.794,mov(b,.984,.964),c]],A(upper,.009*Math.cos(i*3),.005*Math.sin(i*5),z),.079);
 }
 const kite=[[-.167,.078],[.168,.076],[.065,-.065],[.002,-.124],[-.067,-.073]];
 for(let side=0;side<4;side++){
  const p=A(arp,0,0,0,0,side*pi/2);
  const q=A(upper,0,0,0,0,side*pi/2);
  if(side%2===0){
   plate('ice','#7397ba',kite,.033,A(p,0,1.404,.996,.018),.013);
   const points=[[-.161,.076,.007],[.167,.076,.007],[.005,-.121,.006],[.018,.031,.050]];
   const facets=[[0,3,1],[1,3,2],[2,3,0],[0,1,2]];
   const chip=new T.BufferGeometry(),tint=['#d5ecf9','#c6e0f3','#accdeb','#6b8aab'];
   const chipColors=facets.flatMap((_,i)=>Array(3).fill(new T.Color(tint[i]).toArray()).flat());
   chip.setAttribute('position',new T.Float32BufferAttribute(facets.flatMap(f=>f.flatMap(i=>points[i])),3));
   chip.setAttribute('color',new T.Float32BufferAttribute(chipColors,3));
   chip.computeVertexNormals();
   add('ice','#ffffff',chip,A(p,.007,1.421,1.036,-.028),.05);

  }else{
   course('ice','#ffffff',[[1.461,[[-.235,.957],[.234,.957],[.121,1.105],[-.106,1.112]],'#597aab'],
    [1.56,[[-.228,.929],[.237,.928],[.003,1.153],[-.038,1.154]],'#a4c4e7']],p,.091);
  }
  // Slim rectangular joiners linking the corners; not chunky gold parapets.
  plate('warm','#ddb246',[[-.208,-.046],[.205,-.048],[.215,.057],[-.209,.051]],(side%2?.214:.132),A(q,0,(side%2?1.904:1.856),(side%2?.767:.825),.015,0,.008*(side-1)),.015);
  plate('warm','#f9d079',[[-.191,-.021],[.195,-.022],[.201,.017],[-.197,.022]],(side%2?.156:.030),A(q,0,(side%2?1.955:1.891),(side%2?.769:.889),0,0,.009),.006);
 }
 if(detail){
  const scuffs=[[-.504,1.488,.645,.045,-.6],[.287,1.467,.642,.049,.24],[-.42,1.398,.664,.029,-.3]];
  for(const [x,y,z,w,R] of scuffs){
   const nick=[[-w*.68,.007],[w*.49,.009],[w*.41,-.003],[w*.24,-.013],[-w*.13,-.007]];
   plate('ice',y>1.43?'#819fbc':'#59799f',nick,.005,A(root,x,y,z,.041,0,R*.22),0);
  }
 }
 // Ice corners use a genuinely concave inward edge. Lower gunmetal laminations,
 // blue bottom surfaces and paler frost top are separated by modelled ledges.
 const corner=[[.260,.811],[.336,.923],[.555,.941],[.792,.928],[.870,.875],[.928,.724],[.941,.505],[.887,.309],[.754,.245],[.540,.247],[.469,.361],[.382,.455],[.281,.513],[.245,.676]];
 const shift=(r,f,dx=0,dz=0)=>r.map(([x,z])=>[(x-.587)*f+.587+dx,(z-.591)*f+.591+dz]);
 for(let k=0;k<4;k++){
  const near=k===0||k===3;
  const p=A(upper,0,0,0,0,k*pi/2),shape=corner.map(([x,z],j)=>{
   // Taper only along the viewer's depth for the front pair. Their far
   // edge is shorter to expose the two side links in the reference.
   const mapNear=a=>.38+.576*a;
   if(near&&k===0)z=mapNear(z);
   if(near&&k===3)x=mapNear(x);
   return [x+(rand(j*7+k*97)-.5)*.022,z+(rand(j*4+k*91)-.5)*.025];
  });
  const j=.011*(rand(k+81)-.5)-(near?.063:.039);
  const cut=(r,f,asym=1)=>shift(r,f).map(([x,z],i)=>{
   const theta=k*pi/2,globalZ=z*Math.cos(theta)-x*Math.sin(theta),centerZ=.591*(Math.cos(theta)-Math.sin(theta));
   const fall=globalZ-centerZ;
   return [x,z,asym*(-.126*fall+.016*Math.cos(i*.85+k*.59)+.016*(rand(414+k*3+i)-.5))];
  });
  course('steel','#ffffff',[[1.736,shift(shape,.942),'#243442'],[1.783,shift(shape,1.027),'#2d464f'],[1.836,shift(shape,1.014),'#324657']],p,.084);
  course('ice','#ffffff',[[1.844+j,cut(shape,.956,.32),'#7bafe1'],[1.884+j,cut(shape,1.005,.66),'#9ecdf4'],
   [1.991+j,cut(shape,1.025,1.4),'#b9e1fa'],[2.088+j,cut(shape,1.018,1.26),'#c5f1fa'],[2.132+j,cut(shape,.934,1.29),'#c9efff']],p,.083);
  const clip=A(p,k===3?1.023:(near?.823:.897),near?1.566:1.689,k===0?1.022:(near?.864:.932),-.205,pi/4,.057,near?.962:.863,1,near?.942:.944);
  const metal=[[-.173,-.117],[.145,-.115],[.180,-.056],[.164,.091],[.093,.137],[-.125,.126],[-.174,.063]];
  course('warm','#ffffff',[
   [-.083,mov(metal,.54,.56,.023,.068),'#6f531e'],
   [.031,mov(metal,.78,.77,.019,.038),'#9b7224'],
   [.237,mov(metal,1.07,1.14,-.014,.013),'#bd8e2d'],
   [.308,mov(metal,1.053,1.00,-.014,-.028).map(([x,z],i)=>[x,z,.018*Math.sin(i*1.3+k)]),'#efbc50'],
   [.352,mov(metal,.901,.81,-.015,-.045).map(([x,z],i)=>[x,z,-.32*z+.014*Math.sin(i*.75+k)]),'#f6d069'],
  ],clip,.087);
 }
 return [...bin].map(([id,info])=>[id,indexGeometry(T,info)]);
}
function indexGeometry(T,[p,n,c]){
 // Equal positions only weld if their pigment and normal are equal as well.
 const attrs=[[],[],[]], indices=[], map=new Map();
 for(let i=1;i<p.length;i+=3)p[i]=Math.max(0,p[i]);
 for(let i=0;i<p.length;i+=3){
  const vals=[p,n,c].flatMap(array=>array.slice(i,i+3).map(Math.fround));
  const key=vals.join(',');
  if(!map.has(key)){map.set(key,attrs[0].length/3);for(let j=0;j<3;j++)attrs[j].push(...vals.slice(j*3,j*3+3));}
  indices.push(map.get(key));
 }
 const g=new T.BufferGeometry();
 ['position','normal','color'].forEach((name,i)=>g.setAttribute(name,new T.Float32BufferAttribute(attrs[i],3)));
 g.setIndex(indices);g.setAttribute('bombTowerPigmentLocal',g.attributes.position);g.computeBoundingBox();g.computeBoundingSphere();return g;
}
function get(T,mode,detail){
 if(!Object.hasOwn(appearances,mode))throw new RangeError('Unknown Bomb Tower 8 mode: '+mode);
 let d=pools.get(T);if(!d){d={materials:new Map(),batches:new Map()};pools.set(T,d);}
 const k=mode+':'+detail;
 if(!d.batches.has(k)){
  const b=parts(T,detail,mode).map(([id,g])=>{
   if(!d.materials.has(id)){
    const [roughness,metalness]=family[id];
    const m=id==='ember'?new T.MeshBasicMaterial({name:'Bomb Tower 8 / painted amber',vertexColors:true}):new T.MeshStandardMaterial({name:'Bomb Tower 8 / '+id,roughness,metalness,vertexColors:true});
    const strength={stone:.177,steel:.189,warm:.179,violet:.143,ice:.173,wood:.184,ember:.057}[id];
    m.customProgramCacheKey=()=> 'wbl-bt8-'+id;
    m.onBeforeCompile=s=>{
     s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 bombTowerPigmentLocal; varying vec3 bt8p;').replace('#include <begin_vertex>','#include <begin_vertex>\nbt8p=bombTowerPigmentLocal;');
     s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
 varying vec3 bt8p;
 float bt8hash(vec3 p){p=fract(p*.3183099+vec3(.33,.17,.48));p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
 float bt8noise(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(bt8hash(i),bt8hash(i+vec3(1,0,0)),f.x),mix(bt8hash(i+vec3(0,1,0)),bt8hash(i+vec3(1,1,0)),f.x),f.y),
 mix(mix(bt8hash(i+vec3(0,0,1)),bt8hash(i+vec3(1,0,1)),f.x),mix(bt8hash(i+vec3(0,1,1)),bt8hash(i+vec3(1,1,1)),f.x),f.y),f.z);}`)
 .replace('#include <color_fragment>',`#include <color_fragment>
 vec3 bt8brush=bt8p*${id==='wood'?'vec3(8.0,42.0,19.0)':id==='steel'?'vec3(20.0,17.0,25.0)':'vec3(21.0,22.0,20.0)'};
 float bt8b=bt8noise(bt8brush*.267)-.5;
 float bt8fade=1.-smoothstep(.72,2.4,length(fwidth(bt8brush)));
 float bt8q=bt8fade>.025?bt8noise(bt8brush*1.50+sin(bt8brush.zxy*.73)*.45)-.5:0.;
 float bt8spec=smoothstep(.12,.39,bt8b+.32*bt8q)*sin(bt8brush.z*.59+bt8brush.x*.72);
 float bt8dark=smoothstep(.10,.41,-bt8b)*smoothstep(.02,.29,-bt8q);
 diffuseColor.rgb *= (1.+${strength.toFixed(3)}*(1.35*bt8b+1.11*bt8q*bt8fade)+${id==='warm'?'.061':'.035'}*bt8spec)-.105*bt8dark;
 ${id==='wood'?`float bt8a=bt8noise(vec3(bt8p.x*4.1,bt8p.y*2.3,bt8p.z*77.));
 float bt8strokes=bt8noise(vec3(bt8p.x*6.3+.23,bt8p.y*4.,bt8p.z*23.));
 float bt8bark=sin(bt8p.z*131.+4.85*bt8a+sin(bt8p.x*8.+bt8p.z*19.)*1.95)*smoothstep(.25,.66,bt8strokes);
 float bt8wash=bt8noise(vec3(bt8p.x*5.5+bt8p.z*1.8,bt8p.y*8.,bt8p.z*47.));
 float bt8barkFine=smoothstep(.17,.85,bt8a)*sin(bt8p.z*306.-2.2*bt8a);
 float bt8woodfade=1.-smoothstep(.38,1.75,length(fwidth(bt8p.z*71.)));
 float streak=sin(bt8p.z*109.5+2.31*bt8noise(vec3(bt8p.x*9.,0.,bt8p.z*31.)))*
 smoothstep(.4,.89,bt8noise(vec3(bt8p.x*6.3,5.,bt8p.z*53.7)));
 diffuseColor.rgb*=1.+(.073*bt8bark + .021*bt8barkFine + (bt8a-.46)*.14 +(bt8wash-.44)*.30+.114*streak)*bt8woodfade;
 diffuseColor.b*=1.+.23*bt8a*bt8woodfade;
 diffuseColor.g*=1.+.09*bt8bark*bt8woodfade;`:''}
 ${id==='steel'?`if(bt8p.y<.96 && abs(bt8p.x)<.48 && abs(bt8p.z)<.57) {
 float bt8ox=bt8noise(bt8p*vec3(7.,8.,9.));
 float bt8speck=smoothstep(.48,.69,bt8ox)*smoothstep(.0,.20,bt8noise(bt8p.zxy*63.)-.38)*bt8fade;
 float bt8edge=1.-smoothstep(.055,.265,length((bt8p.xy-vec2(-.188,.56))*vec2(.95,1.19)));
 float bt8arch=smoothstep(.35,.66,bt8p.y)*smoothstep(.22,.56,bt8p.z);
 diffuseColor.rgb*= .62+.47*bt8edge+bt8ox*.34+.18*bt8speck-.29*bt8arch;
 diffuseColor.rgb=mix(diffuseColor.rgb, diffuseColor.rgb*vec3(1.72,.49,.32), (1.-smoothstep(.24,.67,bt8p.y))*.69);
 }`:''}

 ${id==='ember'?`float bb=bt8noise(bt8p*vec3(19.0,27.0,21.0));
 float e=1.-smoothstep(.074,.237,bt8p.y);
 diffuseColor.rgb*=vec3(1.+.019*bb,.96 +.09*e+.081*bb,.88 +.16*e+.14*bb);
 `:''}
 ${id==='stone'?`float bt8h=bt8noise(bt8p*vec3(8.,7.,11.));
 float bt8chips=smoothstep(.49,.74,bt8noise(bt8p*vec3(43.,51.,41.)))*smoothstep(.27,.61,bt8h);
 diffuseColor.rgb*=vec3(.94+bt8h*.12, .98+bt8h*.065, 1.03+bt8h*.09)+bt8chips*.105*bt8fade;
 `:''}
 ${id==='ice'?'float bt8frost=smoothstep(.1,.55,bt8b+bt8q*.46); diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.93,1.060,1.115),bt8frost);':''}`);
     if(id==='warm'||id==='ice'||id==='steel')s.fragmentShader=s.fragmentShader.replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor+bt8b*.25+bt8spec*.14'+(id==='steel'?'-smoothstep(1.26,1.49,bt8p.y)*.12':'')+',.42,1.);');
    };
    d.materials.set(id,m);
   }
   g.name='Bomb Tower 8 / '+id;return [id,g,d.materials.get(id)];
  });
  d.batches.set(k,b);
 }
 return d.batches.get(k);
}
const meshFlags=(o,n)=>{o.name=n;o.castShadow=n!=='ember';o.receiveShadow=n!=='ember';return o;};
export function createBombTower8(T,{mode='normal',detail=true}={}){
 const g=new T.Group();g.name='Bomb Tower · level 8';g.userData={...bombTower8Spec,detail};
 g.setMode=next=>{
  const b=get(T,next,detail);g.clear();g.userData.mode=next;
  for(const [id,geo,mat] of b)g.add(meshFlags(new T.Mesh(geo,mat),id));
  return g;
 };
 return g.setMode(mode);
}
export function instanceBombTower8(T,matrices,{mode='normal',detail=true}={}){
 const g=new T.Group();g.name='Bomb Tower 8 / instanced';g.userData={...bombTower8Spec,detail,mode};
 if(!matrices.length)return g;
 for(const [id,geo,mat] of get(T,mode,detail)){
  const o=meshFlags(new T.InstancedMesh(geo,mat,matrices.length),id);
  matrices.forEach((mx,i)=>o.setMatrixAt(i,mx));o.instanceMatrix.needsUpdate=true;g.add(o);
 }
 return g;
}
export function batchBombTower8(T,entries,{detail=true,compact=false}={}){
 const g=new T.Group();g.name='Bomb Tower 8 / batch';g.userData={...bombTower8Spec,detail,ownsGeometry:false};
 if(!compact){
  const split=new Map();
  for(const {mode='normal',matrix} of entries){if(!split.has(mode))split.set(mode,[]);split.get(mode).push(matrix);}
  for(const [mode,ms] of split)g.add(instanceBombTower8(T,ms,{mode,detail}));
  return g;
 }
 // For a static showcase: fewer draw calls in exchange for duplicated vertex
 // data. Keep the original local pigment coordinate after transforming geometry.
 const sets=new Map();
 for(const {mode='normal',matrix} of entries)for(const [id,geo,mat] of get(T,mode,detail)){
  if(!sets.has(mat))sets.set(mat,{id,parts:[]});
  sets.get(mat).parts.push({geo,matrix});
 }
 for(const [mat,{id,parts}] of sets){
  const vcount=parts.reduce((v,o)=>v+o.geo.attributes.position.count,0);
  const icount=parts.reduce((v,o)=>v+o.geo.index.count,0);
  const pos=new Float32Array(vcount*3),nor=new Float32Array(vcount*3),col=new Float32Array(vcount*3),pig=new Float32Array(vcount*3);
  const ix=vcount>65535?new Uint32Array(icount):new Uint16Array(icount);
  const p=new T.Vector3(),n=new T.Vector3(),normalMatrix=new T.Matrix3();
  let vi=0,ii=0;
  for(const {geo,matrix} of parts){
   const {position,normal,color,bombTowerPigmentLocal}=geo.attributes;
   normalMatrix.getNormalMatrix(matrix);
   for(let i=0;i<position.count;i++){
    p.fromBufferAttribute(position,i).applyMatrix4(matrix).toArray(pos,(vi+i)*3);
    n.fromBufferAttribute(normal,i).applyNormalMatrix(normalMatrix).toArray(nor,(vi+i)*3);
   }
   pig.set(bombTowerPigmentLocal.array,vi*3);col.set(color.array,vi*3);
   const flip=matrix.determinant()<0;
   for(let i=0;i<geo.index.count;i+=3){
    ix[ii++]=geo.index.array[i]+vi;
    ix[ii++]=geo.index.array[i+(flip?2:1)]+vi;
    ix[ii++]=geo.index.array[i+(flip?1:2)]+vi;
   }
   vi+=position.count;
  }
  const geo=new T.BufferGeometry();
  for(const [n,data] of [['position',pos],['normal',nor],['color',col],['bombTowerPigmentLocal',pig]])geo.setAttribute(n,new T.BufferAttribute(data,3));
  geo.setIndex(new T.BufferAttribute(ix,1));geo.computeBoundingBox();geo.computeBoundingSphere();
  g.add(meshFlags(new T.Mesh(geo,mat),id));
 }
 g.userData.ownsGeometry=true;
 g.dispose=()=>g.traverse(o=>{if(o.isMesh)o.geometry.dispose();});
 return g;
}

/**
 * Remove a placed prefab without harming peers sharing the model cache.
 * The caller owns the parent group; only per-instance GPU data and optional
 * compact merged buffers are released. Positive-scale board transforms only
 * are supported for InstancedMesh in Three.js.
 */
export function removeBombTower8(group){
 group.removeFromParent();
 group.traverse(o=>{if(o.isInstancedMesh)o.dispose();});
 if(group.userData.ownsGeometry){
   group.dispose();
   group.userData.ownsGeometry=false;
 }
 group.clear();
}

export default createBombTower8;
