// War Base Lab: original static, nonfunctional Mortar 13 display geometry.
export const mortar13Spec=Object.freeze({id:'mortar-13',level:13,townHall:13,footprint:Object.freeze([3,3]),front:'+Z',frontYaw:0,origin:Object.freeze([0,0,0]),heightByMode:Object.freeze({'normal':2.064,'geared-up-normal':2.064,'geared-up-burst':1.609})});
export const MORTAR13_MODES=Object.freeze({'normal':'Standard','geared-up-normal':'Geared · standard','geared-up-burst':'Geared · burst'});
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
   function v(p,c){q.push(...p);const a=new T.Color(c??'#ffffff');
    if(id==='ice'){const tint=.96+.11*Math.sin(p[0]*3.8+p[2]*4.4)-.083*p[2];a.multiplyScalar(tint);a.r*=.88+.13*Math.sin(p[0]*4.2+.94);a.b*=1.02;}
    else if(id==='stone'){a.multiplyScalar(.97+.065*Math.sin(p[2]*5.6+3*p[0])-.027*p[2]);}
    rgb.push(a.r,a.g,a.b);
   }
   for(let j=0;j<levels.length-1;j++){
    const [y,l,lc]=levels[j], [h,u]=levels[j+1];
    for(let i=0;i<l.length;i++){
     const k=(i+1)%l.length;
     const a=[l[i][0],y,l[i][1]],b=[u[i][0],h,u[i][1]],d=[l[k][0],y,l[k][1]],e=[u[k][0],h,u[k][1]];
     for(const p of [a,b,e,a,e,d])v(p,lc);
    }
   }
   for(const j of [0,levels.length-1]){
    const [y,p,c]=levels[j];for(const f of T.ShapeUtils.triangulateShape(P(p),[])){
     const [a,b,d]=f.map(i=>p[i]),dx=(b[0]-a[0])*(d[1]-a[1])-(b[1]-a[1])*(d[0]-a[0]);
     if((j>0&&dx>0)||(j===0&&dx<0))f.reverse();
     const peek=id==='ice'&&j>0&&detail?new T.Color(c).multiplyScalar(.94+.14*rand(f[0]+f[2]*11)):null;
     for(const k of f)v([p[k][0],y,p[k][1]],peek??c);
    }
   }
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(q,3));g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));g.computeVertexNormals();add(id,base,g,m,wear);
 }
 // All dimensions are for nonfunctional display geometry in fictional tiles.
 const po='#593c62',slate='#605971',brass='#f5df80',ice='#a6bbd1';
 const pi=Math.PI, burst=which==='geared-up-burst', lever=which!=='geared-up-normal';
 const XZ=(p,f=1,ox=0,oz=0)=>p.map(([x,z])=>[x*f+ox,z*f+oz]);
 // Solid, faceted asymmetrical surface constructed with closed extrusion slices.
 function profileX(id,c,p,width,b,m,wear=.08){prism(id,c,p,width-2*b,b,A(m,0,0,0,0,pi/2),wear);}
 function shard(c,p,width,b,m,which,wear){
  const len=width-2*b;
  const g=new T.ExtrudeGeometry(new T.Shape(P(p)),{depth:len,bevelEnabled:true,bevelThickness:b,bevelSize:b,
    bevelSegments:1,steps:1,curveSegments:4}).translate(0,0,-len/2);
  const pos=g.attributes.position,n=g.attributes.normal,colors=[];
  for(let i=0;i<pos.count;i++){
   const x=pos.getX(i),y=pos.getY(i),z=n.getZ(i);
   const edge=n.getX(i)*which, isFacet=Math.max(0,1-Math.abs(z));
   const a=new T.Color(c).lerp(new T.Color('#6f9ed0'),isFacet*(.22+.28*Math.max(0,-edge)));
   const grain=.94+.055*Math.sin(x*17.2+y*8.1)*Math.sin(y*11.1+x*5.2);
   a.multiplyScalar(grain+.12*Math.min(1,y/.72)+.08*Math.max(0,n.getY(i))-.092*isFacet);
   colors.push(...a.toArray());
  }
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  add('ice','#ffffff',g,A(m,0,0,0,0,pi/2),wear);
 }
 // Five hand-shaped slices turn the cheek round the arch. Slight offsets are
 // visible at grazing angles; all bands keep a common connected contour.
 function rail(color,p,width,b,m,side,seed){
   const mid=p.reduce(([x,y],[a,v])=>[x+a/p.length,y+v/p.length],[0,0]);
   const shape=(t,px,py)=>p.map(([u,y],i)=>{
     const vx=u-mid[0],vy=y-mid[1],den=Math.hypot(vx,vy)||1;
     const off=t*(.69+.26*rand(seed+i));
     return [u-vx/den*off+px+(.012*(rand(seed+i*4+7)-.5)),y-vy/den*off+py+(.011*(rand(seed+i*7+11)-.5))];
   });
   const d=width*.5, poly=(x,s,px,py)=>[x,shape(s,px,py)], endA=poly(-d,b*.99,-.010,-.013),
    inA=poly(-d+b*.44,b*.48,-.004,-.007), outer=poly(-d+b*.96,.0,.003,.0),
    right=poly(d-b,.0,.008,.003), inB=poly(d-b*.30,b*.62,.015,-.003), endB=poly(d,b*1.02,.019,-.012);
   // Convert to the two cap planes. Flipped slice order keeps the outward winding the same on left and right.
   const full=side>0?[endA,inA,outer,right,inB,endB]:[endB,inB,right,outer,inA,endA].map(([x,a])=>[-x,a]);
   const slices=detail?full:[full[0],full[2],full[3],full[5]];
   const ps=[],cs=[];
   const push=(ix,j,c)=>{
     const [x,poly]=slices[ix], [u,y]=poly[j];
     ps.push(x,y,-u);
     cs.push(...new T.Color(c).toArray());
   };
   const faceShade=(i,j)=>{
    const a=p[i],b=p[(i+1)%p.length],middle=(a[1]+b[1])*.5,
     rough=.89+.17*rand(seed+3*i)+.067*Math.sin(i*2.2);
    return new T.Color('#e5edf1').multiplyScalar((middle>.70?1.07:middle>.30?.960:.85)*rough*(j===1||j===3?1.137:j===2?1.034:.90));
   };
   for(let j=0;j<slices.length-1;j++)for(let i=0;i<p.length;i++){
    const k=(i+1)%p.length,c=faceShade(i,j);
    for(const [a,l] of [[j,i],[j+1,i],[j,k],[j,k],[j+1,i],[j+1,k]])push(a,l,c);
   }
   // Caps cover both sides; back is opaque and sculpted, not a camera-facing card.
   for(const [j] of [[0],[slices.length-1]]){
    const list=T.ShapeUtils.triangulateShape(P(slices[j][1]),[]);
    for(const f of list){
      const [a,b,c]=f.map(k=>slices[j][1][k]);
      const d=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
      if((j===0&&d>0)||(j>0&&d<0))f.reverse();
      const tint=new T.Color('#dbe2e7').multiplyScalar(.87+.105*rand(f[1]+seed));
      for(const k of f)push(j,k,tint);
    }
   }
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(ps,3));g.setAttribute('color',new T.Float32BufferAttribute(cs,3));g.computeVertexNormals();
   add('steel',color,g,m,.151);
 }
 // Compact central foundation: independent of both feet, not a broad fake square plinth.
 const pad=[[-.439,-.61],[.279,-.625],[.488,-.394],[.493,.128],[.390,.328],[.169,.349],[.125,.242],[-.070,.237],[-.180,.370],[-.423,.386],[-.546,.225],[-.564,-.311]];
 course('stone','#303341',[[0,XZ(pad,1.02),'#8b8996'],[.091,pad,'#aaa7ba'],[.236,XZ(pad,1.10,.022),'#c2c3cf'],[.368,XZ(pad,.966,-.014),'#bcbaca'],[.508,XZ(pad,.84,-.03,-.07),'#d1cfdf'],[.630,XZ(pad,.654,-.06,-.16),'#b6bacf']],A(root,.006,0,-.09),.151);
 // Dark seat fixed beneath the near cheek, continuous into the cradle and unseen on the far side.
 const saddle=[[-.218,-.224],[.124,-.220],[.205,-.130],[.203,.147],[.106,.225],[-.097,.212],[-.215,.125],[-.221,-.067]];
 course('stone','#29313c',[[.003,XZ(saddle,.915),'#858b94'],[.068,saddle,'#a6a4b2'],[.219,XZ(saddle,.955),'#c2becf'],
   [.310,XZ(saddle,.79,-.007,-.03),'#bbc1cf']],A(root,.417,0,.291,0,.20),.121);
 const arch=[[-.901,.110],[-.938,.374],[-.902,.535],[-.759,.694],[-.523,.855],[-.284,.993],[-.041,1.050],[.177,1.043],[.363,.977],[.595,.819],[.764,.617],[.839,.443],[.844,.166],[.739,.051],[.560,.037],[.392,.073],[.353,.345],[.216,.508],[.046,.583],[-.140,.562],[-.295,.448],[-.374,.290],[-.429,.100],[-.640,.040],[-.808,.055]];
 
 const cropped=(p,sx=1,sy=1,tx=0,ty=0)=>p.map(([x,y])=>[x*sx+tx,y*sy+ty]);
 for(const side of [-1,1]){
  const m=A(root,side>0?.869:-.847,0,side>0?.017:-.073,0,side===1?-.024:.027,0,1,side===1?1.166:1.110,.899);
  const form=arch.map(([u,y],i)=>{
   if(side>0&&i>=7&&i<=11){
    const lifts=[[.019,.033],[.049,.092],[.082,.125],[.071,.126],[.033,.067]];
    return [u+lifts[i-7][0],y+lifts[i-7][1]];
   }
   if(side<0&&i>=1&&i<=5){
    const delta=[.033,.081,.112,.088,.048][i-1];
    return [u-delta,y+delta*.61];
   }
   return [u,y];
  });
  if(side===1)m.multiply(new T.Matrix4().set(1,0,-.069,.044, 0,1,0,0, 0,0,.915,.051, 0,0,0,1));
  // Three parallel sections form the dark bowed cheeks and worn plum seam.
  rail(side===1?'#263941':'#213139',form,side===1?.245:.299,.059,A(m,-side*(side===1?.130:.173),0,0),-side,side+17);
  // Inner recessed block covers the back of the negative space without turning the forks into a floor.
  const seat=[[-.277,.060],[.259,.051],[.347,.184],[.258,.354],[.073,.453],[-.137,.421],[-.256,.308],[-.313,.155]];
  profileX('stone',side===1?'#27343b':'#202b34',seat,.248,.036,A(m,-side*.302,0,.040),.146);
  // Small overlap only at the bevel; the purple rail is a strip, not a duplicate slab.
  profileX('violet',po,cropped(form,.989,.981,.006,.002),side===1?.079:.089,.008,A(m,side*(side===1?.024:.016),0,0),.112);
  rail(side===1?'#293b47':'#293945',cropped(form,.987,1.014,.003,.001),.218,.044,A(m,side*.165,0,0),side,side+31);
  // Ice-colored cheeks look like cut stone: different shard outlines and patchy facet contrast.
  const frontIce=[[-.209,.062],[.072,.021],[.277,.037],[.369,.157],[.367,.355],[.326,.510],[.265,.650],[.122,.700],[.003,.616],[-.151,.458],[-.232,.326]];
  const farIce=[[-.386,.125],[-.381,.348],[-.338,.547],[-.235,.644],[-.130,.682],[.021,.621],[.104,.453],[.199,.267],[.178,.049],[.018,.026],[-.231,.043]];
  shard(ice,cropped(frontIce,1.06,1.146),.249,.043,A(m,side*(side===1?.356:.258),.002,.219,0,side*.035,side*.032),-side,.136);
  shard('#9aaebf',cropped(farIce,.987,1.044),.219,.035,A(m,side*(side===1?.376:.267),.015,-.278,0,side*-.020,side*.021),side,.113);
  // The tall slab in front of the blue shards has two relief insets, not random rivets.
  const spine=[[-.125,.044],[.124,.031],[.161,.155],[.062,.812],[-.087,.965],[-.226,.932],[-.206,.759],[-.146,.591]];
  profileX('stone',slate,cropped(spine,side===1?1.18:1.03,side===1?1.062:.853),.165,.028,A(m,side*(side===1?.430:.306),0,-.036,0,.0,side*.044),.159);
  const holes=[[-.101,-.071],[.072,-.073],[.118,.017],[.053,.096],[-.059,.085],[-.119,.035]];
  for(let j=0;j<2;j++){
    const q=A(m,side*((side===1?.531:.410)-.011*j),.278+j*.177,.026+j*.023,0,side*pi/2,0);
    prism('steel','#162c33',holes,.010,.011,q,.052);
    const td=[[-.084,-.051],[.086,-.023],[.046,.077]];
    prism('ice',j?'#9acbbb':'#86b6a4',td,.017,.009,A(q,-.006,.012,.025,0,-.044,j?.062:-.042),.081);
    if(detail)prism('ice','#b7dcc4',[[-.060,-.027],[.065,-.013],[.038,.045]],.005,0,A(q,-.006,.018,.045,0,0,j?.052:-.026),.103);
  }
  // The two squared, chamfered yellow straps wrap each foot, with chipped terraces.
  for(const dir of [-1,1]){
    const toe=A(m,side*(dir<0?.052:.043),0,dir*(side===1?dir<0?.808:.883:.842),0,dir*.111);
    const f=[[-.250,-.193],[.116,-.221],[.270,-.153],[.287,.105],[.154,.211],[-.171,.214],[-.310,.141],[-.316,-.082]];
    course('warm','#b99231',[[.007,XZ(f,.91),'#777784'],[.055,XZ(f,.950),'#a5aa9e'],[.153,f,'#cec281'],[.176,XZ(f,1.044),'#efdba2'],[.211,XZ(f,1.035),'#fae9b1'],[.233,XZ(f,1.000,side*.007),'#fff2c8']],toe,.143);
    const cap=[[-.125,-.094],[.094,-.103],[.129,-.075],[.131,.075],[.091,.102],[-.116,.108],[-.140,.053],[-.143,-.069]];
    const capD=[[.011,XZ(cap,.86),'#9c9c98'],[.048,XZ(cap,.96),'#b9b1a5'],[.176,cap,'#f2d694'],
      [.208,XZ(cap,1.06),'#ffffc5'],[.259,XZ(cap,1.02),'#ffffe1']];
    course('warm',side<0?'#bc9730':'#d3ac3b',detail?capD:capD.filter((_,j)=>j!==1),A(toe,side*.141,0,dir*.140,0,dir*.109,0,1,1,.93),.118);
    if(detail){
      prism('warm','#e4bb52',[[-.091,-.030],[.021,-.049],[.073,-.002],[.048,.034],[-.064,.025]],.013,0,A(toe,.138,.248,dir*.115,-pi/2,0,dir*.07),.092);
      prism('warm','#836421',[[-.112,-.064],[-.028,-.022],[.061,-.009],[.060,.012],[-.056,.012],[-.124,-.034]],.006,0,A(toe,.012,.091,dir*.220,0,dir<0?pi:0,dir*.122),.079);
    }
  }
  for(let i=0;i<2;i++){
    // The small far strap lies on the outside rake, clear of the neighbouring amber insert.
    const farRear=side<0&&i===1;
    const u=A(m,i===0?(side>0?-.066:0):(side>0?.127:-.169),i===0?1.124:(farRear?.952:1.075),
     i===0?(side>0?.054:.194):(farRear?-.372:-.245),i===0?.148:(farRear?-.223:-.110),side*.055,i===0?-.062:.062,
     farRear?.71:1,1,farRear?.790:1);
    const tab=[[-.188,-.069],[-.172,-.105],[.137,-.108],[.195,-.074],[.179,.088],[.051,.101],[-.172,.088],[-.196,.037]];
    prism('warm',i===0?brass:'#dfbe53',tab,.079,.018,A(u,0,0,0,-pi/2),.131);
    // Pigment on the crown is baked into its material; no top decal to Z-fight.
  }
  // Purple strap flows down from the crown onto the outside slab.
  const strap=[[-.119,.706],[.091,.710],[.126,.913],[.067,1.033],[-.103,1.029],[-.158,.955]];
  profileX('violet','#6d5c78',cropped(strap,1.15,side===1?1.02:.866),.104,.017,A(m,side*(side===1?.377:.298),0,-.018,0,0,side*.037),.12);
  if(side>0){
    const tab=[[-.099,-.068],[.093,-.065],[.113,-.016],[.085,.073],[-.074,.083],[-.121,.040]];
    prism('warm','#edce65',tab,.065,.017,A(m,.061,1.076,.247,-pi/2+.181,.011,-.064),.111);
  }
  if(detail){
   for(let j=0;j<5;j++){
    const y=.42+j*.088,z=.75-.057*j, x=side*(.252+.021*rand(j+side+7));
    prism('steel',j%2?'#34454b':'#23353c',[[-.101,-.011],[-.018,-.026],[.104,-.009],[.063,.016],[-.044,.019]],.004,0,A(m,x,y,z,0,side*1.45,.183*(j-2)),.13);
   }
  }
 }
 function cup(x,y,z,k,turn=0){
  const m=A(root,x,y,z,-.220,turn,-.089,k,k,k);
  // Separate grounded bearing housing keeps all three inspection views structurally closed.
  const bearing=[[-.261,-.292],[.178,-.322],[.285,-.155],[.311,.166],[.192,.286],[.084,.290],[.060,.190],[-.096,.169],[-.152,.317],[-.269,.288],[-.346,.115],[-.359,-.164]];
  const joint=A(root,x+.018,0,z+.088,0,.287+turn,0,k,1,k);
  course('violet','#37384e',[[.005,XZ(bearing,.90),'#848894'],[.073,bearing,'#a9aab6'],[y*.44,XZ(bearing,1.05,-.025,.013),'#c6c5df'],[y*.731,XZ(bearing,.996,-.016,-.022),'#b3b7c0'],
   [y*.953,XZ(bearing,.78,.022,-.012),'#d6d1e0'],[y+.125,XZ(bearing,.58,.037,-.087),'#c8c6d7']],joint,.154);
  const cheek=[[-.131,-.119],[.107,-.116],[.137,-.019],[.106,.098],[-.054,.124],[-.133,.051]];
  for(const side of [-1,1]){
   const buttress=A(joint,side*(side<0?.200:.178),.165,.226,0,side*.50,side*.193);
   prism('stone',side<0?'#48455b':'#3c3c51',cheek,.145,.026,buttress,.147);
   if(detail)prism('stone',side<0?'#595264':'#4d485b',[[-.043,-.050],[.057,-.067],[.080,.006],[.037,.057],[-.038,.032]],
     .006,.003,A(buttress,.007,.026,.097,0,0,side*.103),.110);
  }
  const niche=[[-.085,-.046],[.089,-.062],[.107,.013],[.074,.082],[.031,.111],[-.043,.101],[-.088,.059]];
  prism('steel','#111a24',niche,.021,.009,A(joint,-.020,.121,.204,-.062,.137,.058),.084);
  const N=detail?32:18, ringPhase=pi/16;
  // Meridional surface generated independently; contour closes at the ground-end and inside the amber bowl.
  function rings(id,stops,segments,paint){
    const p=[],co=[],v=[];
    for(let j=0;j<stops.length;j++)for(let i=0;i<=segments;i++){
      const t=i/segments*2*pi+ringPhase;
      const [h,r,hex,grain=0]=stops[j];
      const n=r?(1+grain*(.45*Math.sin(t*5+1)+.31*Math.sin(t*9)+.16*Math.sin(t*15+2))):1;
      v.push([r*n*Math.cos(t),h+grain*.087*Math.sin(t*7),r*n*Math.sin(t),paint(hex,t,h,r,j)]);
    }
    const index=[], col=new T.Color();
    for(let j=0;j<stops.length-1;j++)for(let i=0;i<segments;i++){
      const a=j*(segments+1)+i,b=a+1,c=(j+1)*(segments+1)+i,d=c+1;
      if(stops[j][1]>.0001)index.push(a,c,b);
      if(stops[j+1][1]>.0001)index.push(b,c,d);
    }
    for(const [a,b,c,d] of v){p.push(a,b,c);col.set(d);co.push(col.r,col.g,col.b);}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(co,3));g.setIndex(index);g.computeVertexNormals();
    const nn=g.attributes.normal;
    for(let j=0;j<stops.length;j++){const a=j*(segments+1),b=a+segments;const vec=new T.Vector3().fromBufferAttribute(nn,a).add(new T.Vector3().fromBufferAttribute(nn,b)).normalize();nn.setXYZ(a,...vec);nn.setXYZ(b,...vec);}
    add(id,'#ffffff',g,m,id==='ember'?.012:.030);
  }
  const shade=(h,t,y,r)=>{
    const c=new T.Color(h);
    const fleck=Math.sin(t*8.5+Math.cos(t*17+.4)*.69)+.62*Math.sin(t*16.7+y*15.2);
    const long=Math.max(0,Math.cos(t-.47));
    const back=Math.max(0,Math.cos(t-4.98));
    c.multiplyScalar(.891+.115*long+.048*fleck);
    if(y>.807&&r>.38) {
      const sheen=(.65*Math.pow(long,19)+.43*Math.pow(back,9))*(.78+.23*Math.cos(t*5.6));
      c.lerp(new T.Color('#83afa1'),sheen*(r>.48?1.0:.53));
    }
    return c;
  };
  rings('steel',[[.017,0,'#202b31'],[.019,.240,'#202a31',.008],[.165,.313,'#29373f',.014],[.344,.368,'#26333c',.018],[.564,.422,'#293c45',.012],
    [.591,.443,'#243641',.009],[.653,.490,'#243742',.012],[.714,.535,'#20313b',.017],[.745,.547,'#121f2b',.015],[.761,.557,'#172631',.019],[.785,.560,'#263842',.016]],N,shade);
  // The separately shaded front lip and body meet at a shared contour.
  rings('steel',[[.785,.560,'#233641',.016],[.796,.564,'#364f58',.018],[.807,.562,'#435f65',.018],[.823,.548,'#587978',.018],
    [.841,.530,'#537370',.015],[.850,.498,'#456664',.015],[.851,.469,'#365962',.013],
    [.847,.441,'#284451',.013],[.840,.413,'#294651',.011],[.838,.375,'#2d4650',.010],
    [.826,.351,'#304752',.010],[.804,.338,'#25383f',.011],[.778,.326,'#2f3032',.009]],N,shade);
  // Vary the four icy band panels and keep their dark ribs distinct so their silhouettes are not uniform.
  for(let j=0;j<4;j++){
   const theta=j*pi/2+.798, k2=.96+.11*rand(j+99);
   const a=A(m,0,0,0,0,pi*.5-(theta+.690));
   function shield(hue,lo,hi,half,phase){
    const outline=[[.344,.368],[.564,.422],[.591,.443],[.653,.490],[.719,.535]];
    const bound=h=>{
      for(let j=1;j<outline.length;j++)if(h<=outline[j][0]){
       const [y,r]=outline[j-1],[Y,R]=outline[j];return lerp(r,R,(h-y)/(Y-y));
      }
      return .535;
    };
    const rows=[[lo,.75],[lo+.056,.91],[lo+.116,1],[.563,1],[.607,.995],[hi-.037,.935],[hi,.920]];
    const p=[],cc=[],indices=[];
    const L=detail?7:5;
    for(let r=0;r<rows.length;r++){
     const [h,b]=rows[r];
     for(let i=0;i<L;i++){
      const f=i/(L-1)*2-1,t=phase+f*b*half;
      const yy=h+(Math.abs(f)*.025-.005)*Math.sin(r*.83+.72+j)*k2;
      const atLip=(r===rows.length-1), sideEdge=Math.abs(f)>.99;
      // Tuck the upper sliver under the steel lip; leave enough clearance for the faceted panel chords.
      const rad=bound(yy)+(atLip?.006:sideEdge?.012:.022)+(atLip?.001:.008)*rand(j*19+r*3);
      p.push(Math.cos(t)*rad,yy,Math.sin(t)*rad);
      const color=new T.Color(hue).multiplyScalar(.859+.053*r+.094*Math.sin(f*2.4+r*1.4+j));
      color.lerp(new T.Color('#a8c5df'),Math.max(0,1-Math.abs(f+.37)*2.25)*(.13+.017*r));
      cc.push(color.r,color.g,color.b);
     }
    }
    for(let r=0;r<rows.length-1;r++)for(let i=0;i<L-1;i++){
     const a=r*L+i,b=a+1,c=a+L,d=c+1;
     indices.push(a,c,b,b,c,d);
    }
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(cc,3));g.setIndex(indices);g.computeVertexNormals();add('ice','#ffffff',g,m,.101);
   }
   shield(j%3===0?'#6f9ed3':j%3===1?'#5782b4':'#779fca',.368+(rand(j+51)-.5)*.041,.690,.672*k2,theta);
   prism('steel','#263b42',[[-.082,.297],[.061,.314],[.073,.493],[.024,.678],[-.056,.685],[-.091,.477]],.049,.015,A(a,-.011,0,.383,.174,.052,-.019),.115);
  }
  // A small shaded lateral fitting on the visible shoulder; its reverse cap is inferred.
  const pinShape=[[-.090,-.101],[.060,-.114],[.101,-.042],[.090,.093],[.025,.146],[-.066,.131],[-.099,.064]];
  const hinge=A(m,.018,0,0,0,2.27);
  prism('violet','#636170',pinShape,.050,.018,A(hinge,.004,.511,.452,.076,0,-.108),.128);
  prism('warm','#80604a',[[-.046,-.068],[.050,-.072],[.068,-.022],[.049,.064],[-.015,.087],[-.062,.056]],.038,.012,A(hinge,.008,.515,.487,.068,.038,-.144),.119);
  if(detail)prism('steel','#39474d',[[-.050,-.025],[.049,-.026],[.064,.012],[.020,.043],[-.046,.030]],.008,.006,A(hinge,.006,.535,.516,.073,0,-.138),.082);
  // Low plum folded cradle and dark collar; the broad front badge has a bright icy diagonal cut.
  const skirt=[[-.255,-.357],[.239,-.367],[.363,-.186],[.374,.201],[.250,.361],[-.196,.359],[-.367,.213],[-.367,-.210]];
  course('violet','#45465f',[[.013,XZ(skirt,.96),'#aaadb3'],[.122,XZ(skirt,1.11),'#bec1ce'],[.251,XZ(skirt,1.07),'#d0cfd9'],[.379,XZ(skirt,1),'#e4e2ee']],m,.130);
  const clamp=[[-.229,-.194],[.239,-.186],[.217,.105],[.075,.166],[-.185,.154],[-.252,.004]];
  prism('steel','#263740',clamp,.096,.028,A(m,.123,.207,.381,-.34,.38,.09),.115);
  const gemCenter=new T.Vector3(.274,.362,.479).applyMatrix4(m).addScaledVector(new T.Vector3(.092,.019,-.071),k);
  const gemFrame=new T.Quaternion().setFromEuler(new T.Euler(-.822,.666,.047,'YXZ'));
  const crownA=new T.Matrix4().compose(gemCenter,gemFrame,new T.Vector3(k,k,k));
  prism('violet','#443e59',[[-.244,.040],[-.081,.136],[.083,.133],[.247,.015],[.148,-.094],[-.047,-.125]],.093,.021,A(crownA,0,-.011,-.029),.125);
  const jewel=[[-.013,.140],[.206,.017],[.124,-.035],[.008,-.140],[-.163,-.056],[-.220,.015]];
  {
   const z=.022, lower=jewel.map(([x,y])=>[x,y,-.031]), rim=jewel.map(([x,y],i)=>[x*.923,y*.926,z+(.005*Math.sin(i*3.33))]),
    tip=[-.007,.007,.036], inner=jewel.map(([x,y],i)=>[x*.759+.001,y*.782-.008,z+.013+.005*Math.cos(i*1.73)]);
   const p=[],co=[];
   const base=['#8cafd5','#739dce','#90b2d6','#96b9d9','#6d93bd','#a1bee1'];
   const edge=['#aed2ff','#94baff','#9ccaff','#c3e2fa','#b8d8f1','#95b9f2'];
   const inside=['#88b5fb','#84aff0','#91b9f5','#b7dbff','#a7cef8','#91b8fb'];
   const v=(point,c)=>{p.push(...point);co.push(...new T.Color(c).toArray());};
   for(let i=0;i<jewel.length;i++){
    const k=(i+1)%jewel.length;
    // The point order is clockwise in XY, so the raised face is wound in reverse.
    v(rim[k],edge[k]);v(rim[i],edge[i]);v(lower[i],base[i]);
    v(lower[k],base[k]);v(rim[k],edge[k]);v(lower[i],base[i]);
    v(inner[k],inside[k]);v(inner[i],inside[i]);v(rim[i],edge[i]);
    v(rim[k],edge[k]);v(inner[k],inside[k]);v(rim[i],edge[i]);
    v(tip,'#98bdff');v(inner[k],inside[k]);v(inner[i],inside[i]);
    v([0,0,-.031],'#83a1c3');v(lower[i],base[i]);v(lower[k],base[k]);
   }
   const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setAttribute('color',new T.Float32BufferAttribute(co,3));geo.computeVertexNormals();
   add('ice','#ffffff',geo,A(crownA,.003,.006,.028,0,0,.008,1.102,1.057,1),.102);
  }
  if(detail){
   prism('steel','#15222a',[[-.080,-.075],[.083,-.074],[.096,.007],[.064,.102],[-.023,.105],[-.091,.048]],.013,.011,A(m,.228,.090,.427,-.21,.37,.09),.096);
   for(const t of [-1.04,1.44]){
    const a=A(m,0,0,0,0,t);
    prism('ice','#608d88',[[-.096,-.049],[.084,-.059],[.038,.066]],.018,.009,A(a,.015,.288,.437,-.28,-.06,.11),.128);
   }
  }
  // Hand-painted warm bowl interior as vertex pigment. The shallow solid bottom is closed; no projectile, firing or physics.
  const amb=[[.779,.327,'#4c3531',.009],[.755,.323,'#70432e',.010],[.716,.313,'#a75524',.01],[.686,.301,'#bf5818',.010],[.657,.281,'#e36e12',.013],
    [.629,.251,'#ed7d08',.015],[.600,.225,'#ff9705',.017],[.577,.177,'#ffa407',.017],[.555,.103,'#ffa909',.012],[.548,0,'#ff9b0b',0]];
  rings('ember',amb,detail?48:24,(hex,t,y,r)=>{
   const col=new T.Color(hex), ramp=(.5+.5*Math.cos(t-.96));
   const streak=(.89+.10*Math.sin(t*5.3+y*16)+.106*Math.sin(t*15.2+y*4)+.075*Math.cos(t*24-y*7))*Math.min(1,r*8);
   const stalk1=Math.exp(-Math.pow(Math.sin((t-3.87+(y-.6)*.85)*.50)*19.1,2));
   const stalk2=Math.exp(-Math.pow(Math.sin((t-4.47+(y-.62)*.32)*.50)*20.7,2));
   const flare1=1.04-Math.min(.77,Math.abs(y-.600)*4.37);
   const flare2=.73-Math.min(.64,Math.abs(y-.634)*3.19);
   const plume=stalk1*flare1+stalk2*flare2;
   col.multiplyScalar(1.04+.37*streak*ramp-.12*(1-ramp)*Math.min(1,r*4));
   col.lerp(new T.Color('#ffba22'),Math.min(.74,plume*(.28+(.775-y)*3.56)*Math.min(1,r*4.4)+Math.max(0,(.644-y)*.83)));
   col.g*=.846;col.b+=.006;
   return col;
  });
 }
 if(burst){
  cup(-.713,.720,-.221,.835,.041);
  cup(.004,.844,-.657,.808,-.089);
  cup(.105,.839,.254,.815,.080);
 }else cup(-.093,.935,-.110,1.197,.02);
 if(lever){
  const at=A(root,-.252,0,.734,0,-.136,0,1.02,1,.965);
  const foundation=[[-.434,-.222],[.335,-.244],[.432,-.122],[.416,.157],[.281,.245],[-.368,.245],[-.462,.127],[-.463,-.139]];
  course('stone','#83758a',[[.006,XZ(foundation,.97),'#aaa5b5'],[.043,foundation,'#a3abb4'],[.085,XZ(foundation,1.015),'#d9cdd1'],[.109,XZ(foundation,.975),'#f8e5e2']],at,.144);
  // Dark end grain and separate, warmer battens along the curved top of the selector cover.
  const wedge=[[-.290,-.086],[.295,-.093],[.277,.003],[.232,.061],[.177,.118],[.087,.162],[-.022,.186],[-.134,.173],[-.196,.146],[-.260,.098],[-.298,.043],[-.312,-.014]];
  const w=A(at,-.005,.192,-.023,0,-.064,-.052,.985,.894,1);
  prism('wood','#503228',wedge,.325,.027,w,.187);
  const curve=wedge.slice(2,11).reverse();
  for(let j=0;j<curve.length-1;j++){
   const [a,b]=curve.slice(j,j+2),vx=b[0]-a[0],vy=b[1]-a[1],hue=['#815337','#98704d','#ac7e55','#b38a65','#af8661','#9a6c4e','#8c6044','#a47752'][j];
   box('wood',hue,Math.hypot(vx,vy)*.989,.035,.277+(j%3)*.008,.010,A(w,(a[0]+b[0])*.5,(a[1]+b[1])*.5+.004,-.011,0,0,Math.atan2(vy,vx)),.157);
   if(detail&&(j===2||j===5||j===7)){
    const angle=Math.atan2(vy,vx),h=.0185;
    box('warm',j===7?'#bd9061':'#b59169',.025,.010,.249,.003,
     A(w,(a[0]+b[0])*.5-h*Math.sin(angle),(a[1]+b[1])*.5+.004+h*Math.cos(angle),-.011,0,0,angle),.103);
   }
  }
  if(detail)for(let i=0;i<3;i++){
    const y=-.054+.037*i;
    prism('wood','#754a34',[[-.167,0],[-.103,-.007],[.020,-.006],[.162,0],[.015,.008],[-.126,.010]],.003,0,A(w,-.014,y,.176,0,0,.03+i*.071),.15);
  }
  const grip=A(at,burst?.094:-.123,burst?.277:.330,burst?.154:.112,burst?-1.162:.132,0,burst?-.779:.762);
  add('ice','#429bd9',new T.CylinderGeometry(.054,.064,.544,detail?11:8),A(grip,0,burst?.179:.268,0,0,0,0,1,burst?.78:1,1),.081);
  add('ice','#63baf2',new T.CylinderGeometry(.070,.082,.105,detail?11:8),A(grip,0,burst?.397:.547,0),.092);
  if(detail)box('ice','#355f8e',.035,.009,.032,.005,A(grip,0,burst?.452:.603,0),.073);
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
 g.setIndex(indices);g.setAttribute('mortarPigmentLocal',g.attributes.position);g.computeBoundingBox();g.computeBoundingSphere();return g;
}
function get(T,mode,detail){
 if(!Object.hasOwn(MORTAR13_MODES,mode))throw new RangeError('Unknown Mortar 13 mode: '+mode);
 let d=pools.get(T);if(!d){d={materials:new Map(),batches:new Map()};pools.set(T,d);}
 const k=mode+':'+detail;
 if(!d.batches.has(k)){
  const b=parts(T,detail,mode).map(([id,g])=>{
   if(!d.materials.has(id)){
    const [roughness,metalness]=family[id];
    const m=id==='ember'?new T.MeshBasicMaterial({name:'Mortar 13 / painted amber',vertexColors:true}):new T.MeshStandardMaterial({name:'Mortar 13 / '+id,roughness,metalness,vertexColors:true});
    const strength={stone:.238,steel:.164,warm:.169,violet:.157,ice:.145,wood:.241,ember:.036}[id];
    m.customProgramCacheKey=()=> 'wbl-m13-'+id;
    m.onBeforeCompile=s=>{
     s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 mortarPigmentLocal; varying vec3 m13p;').replace('#include <begin_vertex>','#include <begin_vertex>\nm13p=mortarPigmentLocal;');
     s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
 varying vec3 m13p;
 float m13hash(vec3 p){p=fract(p*.3183099+vec3(.33,.17,.48));p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
 float m13noise(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(m13hash(i),m13hash(i+vec3(1,0,0)),f.x),mix(m13hash(i+vec3(0,1,0)),m13hash(i+vec3(1,1,0)),f.x),f.y),
 mix(mix(m13hash(i+vec3(0,0,1)),m13hash(i+vec3(1,0,1)),f.x),mix(m13hash(i+vec3(0,1,1)),m13hash(i+vec3(1,1,1)),f.x),f.y),f.z);}`)
 .replace('#include <color_fragment>',`#include <color_fragment>
 vec3 m13brush=m13p*${id==='wood'?'vec3(8.0,42.0,19.0)':id==='steel'?'vec3(20.0,17.0,25.0)':'vec3(21.0,22.0,20.0)'};
 float m13b=m13noise(m13brush*.267)-.5;
 float m13fade=1.-smoothstep(.72,2.4,length(fwidth(m13brush)));
 float m13q=m13fade>.025?m13noise(m13brush*1.50+sin(m13brush.zxy*.73)*.45)-.5:0.;
 float m13spec=smoothstep(.12,.39,m13b+.32*m13q)*sin(m13brush.z*.59+m13brush.x*.72);
 float m13dark=smoothstep(.10,.41,-m13b)*smoothstep(.02,.29,-m13q);
 diffuseColor.rgb *= (1.+${strength.toFixed(3)}*(1.35*m13b+1.11*m13q*m13fade)+${id==='warm'?'.061':'.035'}*m13spec)-.105*m13dark;
 ${id==='wood'?'float m13grain=sin(m13brush.y*1.9+sin(m13brush.x*.5)*.84+m13brush.z*.19); diffuseColor.rgb *= 1.+(.034*m13grain + .026*sin(m13brush.y*4.6))*m13fade;':''}
 ${id==='ice'?'float m13frost=smoothstep(.1,.55,m13b+m13q*.46); diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.96,1.038,1.075),m13frost);':''}`);
     if(id==='warm'||id==='ice'||id==='steel')s.fragmentShader=s.fragmentShader.replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor+m13b*.25+m13spec*.14'+(id==='steel'?'-smoothstep(1.26,1.49,m13p.y)*.12':'')+',.42,1.);');
    };
    d.materials.set(id,m);
   }
   g.name='Mortar 13 / '+id;return [id,g,d.materials.get(id)];
  });
  d.batches.set(k,b);
 }
 return d.batches.get(k);
}
const meshFlags=(o,n)=>{o.name=n;o.castShadow=n!=='ember';o.receiveShadow=n!=='ember';return o;};
export function createMortar13(T,{mode='normal',detail=true}={}){
 const g=new T.Group();g.name='Mortar · level 13';g.userData={...mortar13Spec,detail};
 g.setMode=next=>{
  const b=get(T,next,detail);g.clear();g.userData.mode=next;
  for(const [id,geo,mat] of b)g.add(meshFlags(new T.Mesh(geo,mat),id));
  return g;
 };
 return g.setMode(mode);
}
export function instanceMortar13(T,matrices,{mode='normal',detail=true}={}){
 const g=new T.Group();g.name='Mortar 13 / instanced';g.userData={...mortar13Spec,detail,mode};
 if(!matrices.length)return g;
 for(const [id,geo,mat] of get(T,mode,detail)){
  const o=meshFlags(new T.InstancedMesh(geo,mat,matrices.length),id);
  matrices.forEach((mx,i)=>o.setMatrixAt(i,mx));o.instanceMatrix.needsUpdate=true;g.add(o);
 }
 return g;
}
export function batchMortar13(T,entries,{detail=true,compact=false}={}){
 const g=new T.Group();g.name='Mortar 13 / mixed modes';g.userData={...mortar13Spec,detail,ownsGeometry:false};
 if(!compact){
  const split=new Map();
  for(const {mode='normal',matrix} of entries){if(!split.has(mode))split.set(mode,[]);split.get(mode).push(matrix);}
  for(const [mode,ms] of split)g.add(instanceMortar13(T,ms,{mode,detail}));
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
   const {position,normal,color,mortarPigmentLocal}=geo.attributes;
   normalMatrix.getNormalMatrix(matrix);
   for(let i=0;i<position.count;i++){
    p.fromBufferAttribute(position,i).applyMatrix4(matrix).toArray(pos,(vi+i)*3);
    n.fromBufferAttribute(normal,i).applyNormalMatrix(normalMatrix).toArray(nor,(vi+i)*3);
   }
   pig.set(mortarPigmentLocal.array,vi*3);col.set(color.array,vi*3);
   const flip=matrix.determinant()<0;
   for(let i=0;i<geo.index.count;i+=3){
    ix[ii++]=geo.index.array[i]+vi;
    ix[ii++]=geo.index.array[i+(flip?2:1)]+vi;
    ix[ii++]=geo.index.array[i+(flip?1:2)]+vi;
   }
   vi+=position.count;
  }
  const geo=new T.BufferGeometry();
  for(const [n,data] of [['position',pos],['normal',nor],['color',col],['mortarPigmentLocal',pig]])geo.setAttribute(n,new T.BufferAttribute(data,3));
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
export function removeMortar13(group){
 group.removeFromParent();
 group.traverse(o=>{if(o.isInstancedMesh)o.dispose();});
 if(group.userData.ownsGeometry){
   group.dispose();
   group.userData.ownsGeometry=false;
 }
 group.clear();
}

export default createMortar13;
