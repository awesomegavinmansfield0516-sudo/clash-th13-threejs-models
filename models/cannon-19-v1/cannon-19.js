// War Base Lab: original static, nonfunctional Cannon 19 display geometry.
export const cannon19Spec=Object.freeze({id:'cannon-19',level:19,townHall:13,footprint:Object.freeze([3,3]),front:'+Z',frontYaw:0,origin:Object.freeze([0,0,0])});
export const CANNON19_MODES=Object.freeze({'normal':'Standard','geared-up-normal':'Geared · standard','geared-up-burst':'Geared · burst'});
const pools=new WeakMap();
const family={
 stone:[.87,.028],steel:[.73,.11],warm:[.59,.097],violet:[.81,.055],ice:[.58,.036],wood:[.87,0],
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
 const cham=(w,d,a)=>[[-w/2+a,-d/2],[w/2-a,-d/2],[w/2,-d/2+a],[w/2,d/2-a],[w/2-a,d/2],[-w/2+a,d/2],[-w/2,d/2-a],[-w/2,-d/2+a]];
 function box(id,c,w,h,d,b,m=root,wear=.06){
  if(b>0)prism(id,c,[[-w/2+b,-h/2+b],[w/2-b,-h/2+b],[w/2-b,h/2-b],[-w/2+b,h/2-b]],d-2*b,b,m,wear);
  else add(id,c,new T.BoxGeometry(w,h,d),m,wear);
 }
 function plate(id,c,w,d,h,b,m=root,wear=.06){prism(id,c,cham(w-2*b,d-2*b,Math.min(w,d)*.135),h-2*b,b,A(m,0,0,0,-Math.PI/2),wear);}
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
 // Faceted decorative axial surfaces. Length and radii are in fictional tile units.
 // The blue centers are solid domed ice inlays, not functional parts.
 function axial(id,c,rings,m,N=12,phase=Math.PI/12,wear=.055,facets=true){
  const out=[],colors=[];
  const vec=(ring,j)=>{const [z,r,sy=1]=ring,t=phase+j*2*Math.PI/N;return [r*Math.cos(t),r*Math.sin(t)*sy,z];};
  const exp=(p,idx,j)=>{
   const f=facets?1+((idx*3+j*2)%9-4)*(id==='steel'?.025:.016):1;
   const cv=new T.Color(rings[j][3]??'#ffffff').multiplyScalar(f);
   out.push(...p);colors.push(cv.r,cv.g,cv.b);
  };
  for(let k=0;k<rings.length-1;k++)for(let i=0;i<N;i++){
   const a=vec(rings[k],i),b=vec(rings[k],i+1),c=vec(rings[k+1],i+1),d=vec(rings[k+1],i);
   exp(a,i,k);exp(b,i,k);exp(d,i,k+1);exp(b,i,k);exp(c,i,k+1);exp(d,i,k+1);
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(out,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.computeVertexNormals();add(id,c,g,m,wear);
 }
 const stone='#2d414b', iron='#253840', ice='#9bd9ff', gold='#ecc04b', violet='#6f406b';
 const shift=(p,f,dx=0,dz=0)=>p.map(([x,z])=>[x*f+dx,z*f+dz]);
 plate('stone','#263741',2.775,2.741,.128,.035,A(root,0,.074,0));
 plate('stone','#24586a',2.213,2.193,.152,.052,A(root,0,.181,0));
 plate('stone','#236b81',2.174,2.163,.047,.015,A(root,0,.270,0));
 for(let i=0;i<4;i++){
  const z=i<2?1:-1,x=i%2===0?-1:1, yaw=Math.atan2(x,z);
  const m=A(root,x*.947,0,z*.947,0,yaw);
  const p=[[-.234,-.446],[.222,-.431],[.370,-.207],[.432,.086],[.234,.412],[-.235,.416],[-.429,.105],[-.382,-.235]];
  course('stone',stone,[[.013,shift(p,1.02),'#b2b6c3'],[.110,shift(p,1.05),'#bdc9ce'],[.278,p,'#d4d9dc'],[.401,shift(p,.86),'#ffffff'],[.467,shift(p,.74,0,-.036),'#dbe2ec']],m,.108);
  const jewel=[[-.318,-.142],[-.212,-.323],[.046,-.386],[.253,-.314],[.337,-.128],[.162,.079],[-.089,.108],[-.280,.012]];
  const slope=A(m);slope.multiply(new T.Matrix4().set(1,0,0,0,0,1,-.201,0,0,0,1,0,0,0,0,1));
  course('ice',ice,[[.397,shift(jewel,1.038),'#6c9ad4'],[.453,jewel,'#9bcaf1'],[.479,shift(jewel,.906,0,.003),'#d2eeff'],[.487,shift(jewel,.873,.008,.007),'#e4f7ff']],slope,.107);
  // An outward purple-grey insert, with a dark cut jewel in its face.
  const nose=[[-.278,-.132],[.269,-.134],[.219,.140],[.126,.192],[-.151,.181],[-.229,.125]];
  prism('violet','#55516a',nose,.069,.021,A(m,0,.213,.400,-.47),.07);
  if(detail)prism('violet','#665d77',[[-.215,.105],[-.165,.144],[-.105,.162],[-.053,.151],[-.128,.117],[-.183,.071]],.004,0,A(m,.001,.212,.446,-.47,.0,.015),.055);
  const rid=[[-.112,-.077],[.113,-.075],[.127,.071],[.054,.109],[-.122,.100]];
  const pin=A(m,.004,.233,.451,-.47,0,.025);
  const face=[[0,-.007,.097],[-.115,-.067,.029],[.116,-.070,.029],[.102,.090,.029],[-.120,.087,.029]];
  const g=new T.BufferGeometry(),v=[],cols=[];
  const faces=[[0,1,2],[0,2,3],[0,3,4],[0,4,1],[4,3,2],[4,2,1]];
  faces.forEach((f,i)=>f.forEach(j=>{v.push(...face[j]);const c=new T.Color(['#677981','#4d646c','#b4bebf','#7c8e8e','#273d44','#293a42'][i]);cols.push(c.r,c.g,c.b);}));
  g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('color',new T.Float32BufferAttribute(cols,3));g.computeVertexNormals();
  add('stone','#31515a',g,pin,.061);
  if(detail){
   const vein=[[-.081,-.016],[.069,-.022],[.083,.003],[-.048,.026]];
   prism('ice','#ade4fc',vein,.003,0,A(slope,-.107,.488,-.198,-Math.PI/2,0,.12),.042);
   const nick=[[-.019,-.073],[.029,-.052],[.003,.069],[-.035,.050]];
   prism('stone','#526775',nick,.005,0,A(m,.303,.301,.141,-.68,.329,.51),.074);
   const chip=[[-.084,-.029],[-.039,-.045],[.059,-.041],[.074,-.003],[.041,.028],[-.061,.035]];
   for(let j=0;j<3;j++){
    const e=(j-1)*.177+(rand(i*7+j)-.45)*.049;
    prism('stone',j===1?'#2a3c46':'#334951',chip,.047,.009,
      A(m,e,.045+rand(j*7+i)*.040,.398+(j===1?.007:-.034),0,(rand(j)-.4)*.21,(rand(j+i+1)-.46)*.29,
        .75+.42*rand(j*3+i),.84+.30*rand(i+7),1),.091);
   }
  }
 }
 // Four bars of shield-like gold cladding between the corner blocks.
 for(let i=0;i<4;i++){
  const face=A(root,0,0,0,0,i*Math.PI/2);
  for(let j=0;j<2;j++){
   const m=A(face,j===0?-.305:.309,j===0?.210:.198,1.100,-.195,0,j===0?-.046:.068, j===0?.94:1.00, j===0?1.09:.94,1);
   prism('warm',j===0?'#d1a337':'#c39429',[[-.257,-.140],[.257,-.135],[.260,.099],[.163,.171],[-.171,.153],[-.272,.068]],.312,.042,m,.06);
   box('warm','#e8b94b',.316,.055,.245,.013,A(m,.018,.151,.019,-.05,0,-.023),.079);
   if(detail){
     const chip=[[-.059,-.029],[-.016,-.004],[.037,.021],[.072,.041],[.028,.039],[-.037,.017]];
     prism('warm',j===0?'#c09438':'#cf9d37',chip,.003,0,A(m,-.03,.171,.044,-Math.PI/2,0,.05),.071);
   }
   box('steel','#344950',.157,.064,.055,.012,A(face,j===0?-.075:.071,.124,1.254),.09);
  }
  const ridge=new T.ConeGeometry(.148,.19,4,1).rotateY(Math.PI/4);
  add('warm','#e5b74f',ridge,A(face,-.024,.332,1.288,1.033,.03,.08,1.05,1,.88),.08);
 }
 // Compact closed pivot housing visible under the central capsule.
 const pbase=A(root,.079,0,-.13);
 const pivot=[[-.474,-.671],[.416,-.665],[.627,-.359],[.522,.531],[.363,.676],[-.350,.663],[-.640,.389],[-.637,-.361]];
 course('steel','#28383f',[[.268,shift(pivot,.924),'#b4b4bc'],[.335,pivot,'#c3c9cd'],[.520,shift(pivot,.944,0,-.032),'#e0e0e8'],[.721,shift(pivot,.76,0,-.06),'#d5dbe3']],pbase,.09);
 prism('violet','#45475b',[[-.292,-.101],[.262,-.102],[.328,.071],[.272,.142],[-.187,.133],[-.327,.037]],.073,.019,A(pbase,-.493,.477,.129,-.30,-Math.PI/2),.07);
 if(detail){
  prism('warm','#a48635',[[-.147,-.018],[.137,-.030],[.180,.013],[.125,.034],[-.171,.024]],.017,.007,A(pbase,-.540,.581,-.136,-.086,-Math.PI/2,.61),.096);
  const seam=[[-.049,-.104],[.028,-.115],[.062,.092],[-.002,.141],[-.052,.092]];
  prism('violet','#55445d',seam,.027,.011,A(pbase,-.520,.551,-.440,-.13,-1.17,-.19),.055);
 }
 const twin=which==='geared-up-burst';
 const barrel=(x,y,z,scale)=>{
  const m=A(root,x,y,z,-.142,0,0,scale*1.13,scale*1.13,scale*1.17), N=detail?12:10, a=Math.PI/N;
  // Slight stylized sweep behind a more upright decorative face, as seen in the sprite.
  m.multiply(new T.Matrix4().set(1,0,0,0,0,1,-.306,0,0,0,1,0,0,0,0,1));
  // Planar facets and changes in diameter, measured against the front crown and the broad tail.
  axial('steel',iron,[[-1.002,0],[-.985,.285],[-.932,.399],[-.775,.458],[-.379,.474],[-.258,.440],[.253,.401],[.418,.402],[.480,.340],[.492,0]],m,N,a,.075);
  axial('violet','#684565',[[-.246,.409],[-.238,.461],[-.191,.460],[-.146,.442],[-.139,.385]],m,N,a,.048);
  axial('steel','#2a3e45',[[-.121,.408],[-.095,.441],[.065,.427],[.126,.415]],m,N,a,.067);
  axial('violet','#524d66',[[.284,.380],[.290,.433],[.366,.447],[.474,.456],[.499,.423],[.495,.350]],m,N,a,.068);
  const front=A(m,0,0,.582).multiply(matrix(0,0,0,-.091,0,0,1.051,1.049,1)).multiply(matrix(0,0,-.582));
  // A single connected sculpted gold crown with distinct thick facets.
  axial('warm', gold,[[.348,.417,1,'#aeb4be'],[.344,.463,1,'#b9b5ab'],[.408,.539,1,'#ead3a7'],[.601,.535,1,'#ffffff'],[.700,.461,1,'#f1e3c7'],[.730,.413,1,'#cebba1'],[.741,.356,1,'#b1a193']],front,N,a,.072);
  axial('violet',violet,[[.709,.394,1,'#b4afbf'],[.754,.390],[.792,.354],[.812,.299],[.819,.282],[.780,.266]],front,N,a,.053);
  axial('ice','#c4dcf6',[[.782,.287,1,'#8298c2'],[.801,.307,1,'#a3b7d9'],[.850,.288,1,'#eff7ff'],[.850,.263,1,'#bad9f9']],front,detail?22:14,a,.032,false);
  // The inlay is a shallow nested icy lens: colored bands with a bright offset core.
  // Shallow solid ornamental lens. Its irregular graduated blue face is
  // painted by vertex, not an imported image or a flat emissive disc.
  {
   const rings=[[.839,.276],[.829,.248],[.830,.190],[.837,.101],[.839,0]], L=detail?30:16;
   const v=[],co=[],idx=[];
   for(let j=0;j<rings.length;j++)for(let i=0;i<L;i++){
    const a2=i/L*Math.PI*2,x=Math.cos(a2)*rings[j][1],y=Math.sin(a2)*rings[j][1];
    const z=rings[j][0]+(1-(x*x+y*y)*9.2)*.004;
    v.push(x,y,z);
    const top=(y+.275)/.55;
    const glint=Math.max(0,1-Math.hypot(x+.073,y+.098)*2.51),r=rings[j][1]/.276;
    const topTint=new T.Color('#3564af'),blue=new T.Color('#58b6ec');
    topTint.lerp(blue,Math.max(.10,.52+glint*.26-top*.54+(1-r)*.26));
    topTint.lerp(new T.Color('#9eeaff'),Math.min(.92,glint*.61+(1-r)*.71));
    topTint.multiplyScalar(1.018+glint*.224);
    co.push(topTint.r,topTint.g,topTint.b);
   }
   for(let j=0;j<rings.length-1;j++)for(let i=0;i<L;i++){
    const k=(i+1)%L,a=j*L+i,b=j*L+k,d=(j+1)*L+i,e=(j+1)*L+k;
    idx.push(a,b,d);if(j<rings.length-2)idx.push(b,e,d);
   }
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('color',new T.Float32BufferAttribute(co,3));g.setIndex(idx);g.computeVertexNormals();
   add('ice','#ffffff',g,front,.023);
  }
  axial('ice','#6ab3e7',[[-.979,.037],[-.964,.288],[-.889,.405],[-.771,.436],[-.691,.421]],m,N,a,.082);
  // Five angular shell panels around the icy tail. A raised gold frame and a purple-gray seat.
  const armor=[[-.197,-.353],[-.263,-.221],[-.223,.108],[-.177,.239],[.165,.234],[.231,.094],[.247,-.223],[.151,-.344]];
  const shell=[[-.185,-.322],[-.224,-.192],[-.207,.147],[-.146,.234],[-.057,.177],[.149,.250],[.215,.101],[.217,-.204],[.145,-.313]];
  for(let j=0;j<5;j++){
   const turn=(j-2)*Math.PI*.340;
   const k=A(m,0,0,0,0,0,turn);
   prism('violet','#625a73',armor,.109,.024,A(k,0,.400,-.656,-Math.PI/2,0,0,1,j%2?.79:1,1),.06);
   prism('warm',j%2?'#c99c2d':'#dbae3c',shell,.078,.028,A(k,.010,.479,-.660,-Math.PI/2,0,(rand(j+24)-.5)*.081,j%2?.977:1,j%2?.82:1,1),.069);
   if(j%2===0){
    const p=j===2?[[-.194,-.189],[-.081,-.248],[.109,-.242],[.187,-.101],[.143,.079],[.064,.140],[-.132,.103],[-.194,.024]]:[[-.181,-.212],[-.069,-.251],[.105,-.228],[.162,-.087],[.130,.096],[.029,.123],[-.124,.084],[-.157,-.017]];
    const seat=j===4?A(m,0,0,0,0,0,1.845):k;
    const jm=A(seat,j===4?.010:j===2?.104:0,j===4?.647:.548,j===4?-.781:j===2?-.721:-.764,-Math.PI/2,0,j===2?.017:-.052,
        j===0?.78:j===2?.92:1,j===4?.88:1,1);
    if(j!==2)prism('ice',j===4?'#73b8ed':'#67a6dc',p,.071,.034,jm,.105);
    else{
     const arr=[], col=[];
     const outer=p.map(([x,y],i)=>[x,y,.008+rand(i+49)*.014]);
     const high=p.map(([x,y],i)=>[x*.82+.005,y*.84-.007,.045+(.09*(y+.17))+(i===3?.009:0)]);
     const tip=[-.042,.046,.092];
     const rgb=(hex)=>new T.Color(hex).toArray();
     const bot=['#5a90bc','#5b92c2','#63a4d3'];
     const lit=['#86c8fa','#99d7fc','#84b9eb','#75b8ef','#75bfee','#a1d8fe','#aee6ff','#91d7ff'];
     const push=(p,c)=>{arr.push(...p);col.push(...rgb(c));};
     for(let i=0;i<p.length;i++){
       const k=(i+1)%p.length;
       push(outer[i],bot[i%3]);push(outer[k],bot[k%3]);push(high[i],lit[i]);
       push(outer[k],bot[k%3]);push(high[k],lit[k]);push(high[i],lit[i]);
       push(high[i],lit[i]);push(high[k],lit[k]);push(tip,'#a7e5ff');
     }
     for(const f of T.ShapeUtils.triangulateShape(P(p),[]))for(const k of f.reverse())push(outer[k],bot[k%3]);
     const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(arr,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.computeVertexNormals();
     add('ice','#ffffff',g,jm,.086);
    }
    if(detail&&j===4)prism('ice','#a1dcff',[[-.064,-.064],[.082,-.068],[.086,.040],[-.024,.068]],.005,0,
      A(seat,-.067,.716,-.826,-Math.PI/2,0,.17),.062);
   }else{
    // Cut centered triangular ornament, with ridge made from solid faceted geometry.
    const pts=[[0,.021,.102],[-.10,.015,-.088],[.111,.015,-.085],[0,.125,-.043]];
    const buf=[],pts0=pts.map(p=>new T.Vector3(...p)), center=pts0.reduce((a,p)=>a.add(p),new T.Vector3()).multiplyScalar(.25);
    for(const f of [[0,3,2],[0,1,3],[3,1,2],[0,2,1]]){
      const [a,b,c]=f.map(i=>pts0[i]);
      if(new T.Vector3().subVectors(b,a).cross(new T.Vector3().subVectors(c,a)).dot(new T.Vector3().subVectors(a,center))<0)f.reverse();
      for(const t of f)buf.push(...pts[t]);
    }
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(buf,3));g.computeVertexNormals();
    add('warm','#ffd05a',g,A(k,.006,.561,-.641,0,.14,0,1.09,.94,1.12),.045);
    if(detail){
     const triangle=[[-.100,-.093],[.111,-.092],[.001,.114]];
     prism('warm','#e7b84b',triangle,.008,.006,A(k,.005,.563,-.648,-Math.PI/2,0,.041),.052);
    }
   }
  }
  // A thin brass edge of the visible low flank block, not another armor band.
  {
   const brace=[[-.212,-.035],[-.123,-.064],[.140,-.034],[.198,.006],[.132,.041],[-.181,.032]];
   const k=A(m,0,0,0,0,0,2.08);
   prism('warm','#ae913d',brace,.029,.011,A(k,-.016,.483,-.419,0,Math.PI/2,-.114),.063);
  }
  if(detail){
   for(let j=0;j<12;j++){
    const spin=j*Math.PI/6,q=A(front,0,0,0,0,0,spin);
    const p=[[-.012,-.037],[.007,-.041],[.014,.024],[.003,.043],[-.011,.037]];
    if(j%3!==1){
     const u=.049+(rand(j+256)-.46)*.104,t=.447+rand(j+124)*.163;
     prism('warm',j%2?'#ebc65f':'#bc903a',p,.002,0,A(q,u,.530,t,-Math.PI/2,0,.11+rand(j+58)*.58),.071);
    }
   }
  }
 };
 if(twin){
  const bridge=A(root,0,.537,-.038);
  plate('steel','#3b4256',2.105,1.217,.196,.045,bridge);
  barrel(-.550,1.054,.043,.962);
  barrel(.626,1.078,.151,.960);
  // Continuous warm front surround between the two visible collar ends.
  const link=A(root,.035,.955,.683,-.068,-.129,.022,1,.90,1);
  const web=[[-.195,-.191],[-.174,.055],[-.111,.112],[.068,.083],[.153,.127],[.198,.006],[.182,-.187],[.071,-.219],[-.093,-.222]];
  prism('warm','#d3a53a',web,.377,.049,link,.08);
  prism('warm','#e3b743',[[-.139,-.107],[-.142,.003],[-.079,.071],[.056,.045],[.141,.101],[.151,.021],[.125,-.110],[-.011,-.150]],.069,.026,A(link,0,.013,.19),.077);
 }else barrel(.112,1.095,.071,1.035);
 // Only the geared appearances show the visibly different outboard wooden switch.
 if(which!=='normal'){
  const m=A(root,-1.710,0,-.735,0,-.57,0,1.15,1.00,1.13);
  plate('violet','#5a586e',.379,.489,.088,.028,A(root,-1.442,.067,-.711,0,-.347,.027));
  prism('violet','#736d84',cham(.455,.551,.099),.077,.023,A(m,0,.073,0,-Math.PI/2));
  const half=[];for(let j=0;j<=9;j++){const a=Math.PI*j/9;half.push([Math.cos(a)*.240,Math.sin(a)*.231]);}
  prism('wood','#875637',half,.284,.026,A(m,0,.099,0,0,Math.PI*.5));
  const lids=[];for(let j=0;j<=9;j++){const a=Math.PI*j/9;lids.push([Math.cos(a)*.19,Math.sin(a)*.185]);}
  prism('wood','#603d2e',lids,.305,.025,A(m,0,.104,0,0,Math.PI*.5),.096);
  for(let i=0;i<5;i++){
   const a=(i+.55)*Math.PI/5;
   box('wood',i%2?'#986647':'#b17c50',.235,.060,.113,.012,A(m,0,.104+Math.sin(a)*.212,Math.cos(a)*.215, a-Math.PI*.5),.086);
  }
  const d=which==='geared-up-normal'?new T.Vector3(-.226,.939,-.252):new T.Vector3(.695,.121,.708);
  const head=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());
  const h=new T.Matrix4().compose(new T.Vector3(-1.737,.299,-.761),head,new T.Vector3(1,which==='geared-up-normal'?2.04:1.22,1));
  const c=new T.CylinderGeometry(.047,.041,.365,detail?10:7).translate(0,.173,0);
  add('steel','#286eaf',c,h,.059);
  const j=new T.CylinderGeometry(.073,.067,.137,detail?10:7).translate(0,.386,0);
  add('ice','#409fe3',j,h,.069);
  add('ice','#459edb',new T.IcosahedronGeometry(.077,detail?1:0),A(h,0,.463,0,0,0,0,1.03,.59,1.03),.062);
 }
 return [...bin].map(([id,info])=>[id,indexGeometry(T,info)]);
}
function indexGeometry(T,[p,n,c]){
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
 g.setIndex(indices);g.setAttribute('cannonPigmentLocal',g.attributes.position);g.computeBoundingBox();g.computeBoundingSphere();return g;
}
function get(T,mode,detail){
 if(!Object.hasOwn(CANNON19_MODES,mode))throw new RangeError('Unknown Cannon 19 mode: '+mode);
 let d=pools.get(T);if(!d){d={materials:new Map(),batches:new Map()};pools.set(T,d);}
 const k=mode+':'+detail;
 if(!d.batches.has(k)){
  const b=parts(T,detail,mode).map(([id,g])=>{
   if(!d.materials.has(id)){
    const [roughness,metalness]=family[id];
    const m=new T.MeshStandardMaterial({name:'Cannon 19 / '+id,roughness,metalness,vertexColors:true});
    const strength={stone:.147,steel:.099,warm:.092,violet:.078,ice:.094,wood:.167}[id];
    m.customProgramCacheKey=()=> 'wbl-c19-'+id;
    m.onBeforeCompile=s=>{
     s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 cannonPigmentLocal; varying vec3 c19p;').replace('#include <begin_vertex>','#include <begin_vertex>\nc19p=cannonPigmentLocal;');
     s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
 varying vec3 c19p;
 float c19hash(vec3 p){p=fract(p*.3183099+vec3(.33,.17,.48));p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
 float c19noise(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(c19hash(i),c19hash(i+vec3(1,0,0)),f.x),mix(c19hash(i+vec3(0,1,0)),c19hash(i+vec3(1,1,0)),f.x),f.y),
 mix(mix(c19hash(i+vec3(0,0,1)),c19hash(i+vec3(1,0,1)),f.x),mix(c19hash(i+vec3(0,1,1)),c19hash(i+vec3(1,1,1)),f.x),f.y),f.z);}`)
 .replace('#include <color_fragment>',`#include <color_fragment>
 vec3 c19brush=c19p*${id==='wood'?'vec3(19.0,7.0,29.0)':'vec3(21.0,22.0,20.0)'};
 float c19b=c19noise(c19brush*.35)-.5;
 float c19q=c19noise(c19brush*1.52+sin(c19brush.zxy*.72)*.31)-.5;
 float c19fade=1.-smoothstep(.72,2.4,length(fwidth(c19brush)));
 float c19spec=smoothstep(.14,.44,c19b+.28*c19q)*sin(c19brush.z*.56+c19brush.x*.51);
 diffuseColor.rgb *= 1.+${strength.toFixed(3)}*(1.32*c19b+1.1*c19q*c19fade)+${id==='warm'?'.031':'.023'}*c19spec;`);
     if(id==='warm'||id==='ice')s.fragmentShader=s.fragmentShader.replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor+c19b*.19+c19spec*.14,.45,1.);');
    };
    d.materials.set(id,m);
   }
   g.name='Cannon 19 / '+id;return [id,g,d.materials.get(id)];
  });
  d.batches.set(k,b);
 }
 return d.batches.get(k);
}
const meshFlags=(o,n)=>{o.name=n;o.castShadow=true;o.receiveShadow=true;return o;};
export function createCannon19(T,{mode='normal',detail=true}={}){
 const g=new T.Group();g.name='Cannon · level 19';g.userData={...cannon19Spec,detail};
 g.setMode=next=>{
  const b=get(T,next,detail);g.clear();g.userData.mode=next;
  for(const [id,geo,mat] of b)g.add(meshFlags(new T.Mesh(geo,mat),id));
  return g;
 };
 return g.setMode(mode);
}
export function instanceCannon19(T,matrices,{mode='normal',detail=true}={}){
 const g=new T.Group();g.name='Cannon 19 / instanced';g.userData={...cannon19Spec,detail,mode};
 if(!matrices.length)return g;
 for(const [id,geo,mat] of get(T,mode,detail)){
  const o=meshFlags(new T.InstancedMesh(geo,mat,matrices.length),id);
  matrices.forEach((mx,i)=>o.setMatrixAt(i,mx));o.instanceMatrix.needsUpdate=true;g.add(o);
 }
 return g;
}
export function batchCannon19(T,entries,{detail=true,compact=false}={}){
 const g=new T.Group();g.name='Cannon 19 / mixed modes';g.userData={...cannon19Spec,detail,ownsGeometry:false};
 if(!compact){
  const split=new Map();
  for(const {mode='normal',matrix} of entries){if(!split.has(mode))split.set(mode,[]);split.get(mode).push(matrix);}
  for(const [mode,ms] of split)g.add(instanceCannon19(T,ms,{mode,detail}));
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
   const {position,normal,color,cannonPigmentLocal}=geo.attributes;
   normalMatrix.getNormalMatrix(matrix);
   for(let i=0;i<position.count;i++){
    p.fromBufferAttribute(position,i).applyMatrix4(matrix).toArray(pos,(vi+i)*3);
    n.fromBufferAttribute(normal,i).applyNormalMatrix(normalMatrix).toArray(nor,(vi+i)*3);
   }
   pig.set(cannonPigmentLocal.array,vi*3);col.set(color.array,vi*3);
   const flip=matrix.determinant()<0;
   for(let i=0;i<geo.index.count;i+=3){
    ix[ii++]=geo.index.array[i]+vi;
    ix[ii++]=geo.index.array[i+(flip?2:1)]+vi;
    ix[ii++]=geo.index.array[i+(flip?1:2)]+vi;
   }
   vi+=position.count;
  }
  const geo=new T.BufferGeometry();
  for(const [n,data] of [['position',pos],['normal',nor],['color',col],['cannonPigmentLocal',pig]])geo.setAttribute(n,new T.BufferAttribute(data,3));
  geo.setIndex(new T.BufferAttribute(ix,1));geo.computeBoundingBox();geo.computeBoundingSphere();
  g.add(meshFlags(new T.Mesh(geo,mat),id));
 }
 g.userData.ownsGeometry=true;
 g.dispose=()=>g.traverse(o=>{if(o.isMesh)o.geometry.dispose();});
 return g;
}
