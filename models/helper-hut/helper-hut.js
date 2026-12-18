// Original procedural model, with a tessellated tent and stitched seams.
export const helperHutSpec=Object.freeze({id:'helper-hut',level:1,footprint:[3,3],front:'+Z',townHall:13,origin:[0,0,0]});
export function createHelperHut(T,{detail=true}={}){
 const root=new T.Group();root.name='Helper Hut';root.userData={...helperHutSpec};
 const materials=new Map(),unit=new T.BoxGeometry(1,1,1);
 const mat=(color,roughness=.84,metalness=0)=>{const k=[color,roughness,metalness].join(':');if(!materials.has(k))materials.set(k,new T.MeshStandardMaterial({color,roughness,metalness}));return materials.get(k);};
 const put=(name,geo,m,p,x,y,z)=>{const o=new T.Mesh(geo,m);o.name=name;o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;p.add(o);return o;};
 const cube=(n,w,h,d,x,y,z,c,p=root)=>{const o=put(n,unit,mat(c),p,x,y,z);o.scale.set(w,h,d);return o;};
 const oct=(w,d,b)=>[[-w/2+b,-d/2],[w/2-b,-d/2],[w/2,-d/2+b],[w/2,d/2-b],[w/2-b,d/2],[-w/2+b,d/2],[-w/2,d/2-b],[-w/2,-d/2+b]];
 const extr=(n,pts,dep,b,col,x,y,z,p=root,hole=[])=>{
   const loop=q=>q.map(a=>new T.Vector2(...a));const shape=new T.Shape(loop(pts));if(hole.length)shape.holes.push(new T.Path(loop(hole).reverse()));
   return put(n,new T.ExtrudeGeometry(shape,{depth:dep,bevelEnabled:b>0,bevelThickness:b,bevelSize:b,bevelSegments:1,steps:1,curveSegments:6}),mat(col),p,x,y,z);
 };
 const base=(n,w,d,h,c,x,y,z,col,p=root)=>{
  const o=extr(n,oct(w,d,c),h,.012,col,x,y,z,p);o.rotation.x=-Math.PI/2;return o;
 };
 const line=(n,r,p0,p1,c,N=9,p=root)=>{const a=new T.Vector3(...p0),b=new T.Vector3(...p1),dir=b.clone().sub(a);
  const m=put(n,new T.CylinderGeometry(r,r,dir.length(),N),mat(c),p,...a.add(b).multiplyScalar(.5).toArray());
  m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),dir.normalize());return m;
 };
 const path=(name,points,r,col,steps=25,p=root)=>{
  const curve=new T.CatmullRomCurve3(points.map(q=>new T.Vector3(...q)));
  return put(name,new T.TubeGeometry(curve,detail?steps:Math.max(6,Math.floor(steps*.55)),r,detail?7:5,false),mat(col),p,0,0,0);
 };
 const iron='#455454', dark='#2B3536', edge='#6F7B72', wood='#8D573D';
 const hut=new T.Group();hut.position.z=-.184;root.add(hut);
 base('Low charcoal steel foundation',1.805,1.718,.165,.153,0,.012,0,dark,hut);
 base('Dark gray steel floor plate',1.726,1.642,.097,.132,0,.176,0,iron,hut);
 for(const x of [-.709,.709])for(const z of [-.666,.666]){
  base('Individual beveled edge block',.409,.352,.255,.054,x,.045,z,'#424B48',hut);
  base('Individual lighter stone edge',.330,.302,.102,.035,x,.264,z,'#626A60',hut);
 }
 for(const x of [-.695,.695])for(const z of [-.640,.652]){
  extr('Copper stained upright',oct(.241,1.045,.023),.220,.015,wood,x,.799,z-.115,hut);
 }
 cube('Rear closed wall',1.34,1.196,.064,0,.853,-.645,'#664633',hut);
 cube('Iron-shaded left cabin wall',.104,1.158,1.26,-.681,.844,0,'#414943',hut);
 cube('Right shaded side walls',.111,1.158,1.26,.686,.844,0,'#685044',hut);
 const circle=(radius,w=24)=>Array.from({length:w},(_,i)=>[radius*Math.cos(i/w*2*Math.PI),radius*Math.sin(i/w*2*Math.PI)]);
 const door=extr('Wood and metal face around open porthole',oct(1.345,1.250,.095),.063,.013,'#9D6754',0,1.034,.627,hut,circle(.384));
 cube('Black depth behind open porthole',.901,1.060,.055,0,1.103,.472,'#242725',hut);
 const ring=(n,r,thickness,col,x,y,z,p=hut)=>put(n,new T.TorusGeometry(r,thickness,9,32),mat(col,.58,.18),p,x,y,z);
 ring('Copper porthole frame',.409,.055,'#A7765F',0,1.047,.712);
 ring('Blue-black inner ring',.362,.032,'#404D51',0,1.047,.736);
 for(let a=0;a<8;a++){const t=a*Math.PI/4;put('Dark surround rivet',new T.SphereGeometry(.020,8,5),mat('#66574C'),hut,.406*Math.cos(t),1.047+.406*Math.sin(t),.757);}
 cube('Deep square entry void below the copper awning',.615,.590,.030,0,.443,.700,'#1C2324',hut);
 const awning=new T.Group();awning.position.set(0,.792,.841);awning.rotation.x=.48;hut.add(awning);
 for(let i=0;i<4;i++)base('Copper-orange awning board',.758,.138,.026,.046,0,0,-.164+i*.132,['#A95D39','#BC6A42','#BB6943','#A76238'][i],awning);
 const ramp=new T.Group();ramp.position.set(0,.101,.985);ramp.rotation.x=.235;root.add(ramp);
 base('Gray steel entry ramp lip',.841,.640,.054,.026,0,.012,0,edge,ramp);
 for(let i=0;i<4;i++)base('Dark planked walk surface',.592,.126,.025,.023,0,.040,-.184+i*.124,['#4F5144','#444D44','#4A5248','#50584D'][i],ramp);
 for(const x of [-.337,.337])base('Raised ramp side rail',.111,.629,.029,.044,x,.038,0,'#6B7872',ramp);

 // Cloth cross-section: a high stitched ridge and a bowed hem. Front
 // panels use a deeper arch opening than the side/back, leaving a real cavity.
 const clothMat=new T.MeshStandardMaterial({vertexColors:true,roughness:.98,side:T.DoubleSide,emissive:0xAF5904,emissiveIntensity:.21});
 const cap=(side,u,v)=>{
  const z=-.829+1.839*v+.124*Math.pow(v,6)*(1-u);
  const ridge=2.001+.871*Math.pow(v,.83)+.245*Math.pow(v,11)+.073*Math.sin(Math.PI*v);
  const sag=.920+.292*Math.sin(Math.PI*v)+.050*(1-v);
  const outer=.929+.145*Math.sin(Math.PI*v);
  const y=T.MathUtils.lerp(ridge,sag,Math.pow(u,1.68))+.344*Math.pow(v,.74)*(1-u)**2+.254*Math.sin(v*Math.PI)*(1-u)**3+.159*Math.sin(Math.PI*u)*Math.sin(v*Math.PI);
  const px=side*(outer*Math.pow(u,.91)+.023*Math.sin(v*10)*Math.sin(u*Math.PI))+.128*Math.pow(v,3)*(1-u);
  return [px,y,z+(.10*u*u)*(v<.5?-1:1)*Math.abs(v-.50)*2];
 };
 const cloth=(n,point,columns,rows,tint)=>{
   if(!detail){columns=Math.max(4,Math.round(columns*.53));rows=Math.max(3,Math.round(rows*.55));}
   const vertices=[],colors=[],ix=[];
   for(let i=0;i<=rows;i++)for(let j=0;j<=columns;j++){
     const u=j/columns,v=i/rows,[x,y,z]=point(u,v);vertices.push(x,y,z);
     const t=new T.Color(tint).multiplyScalar(.94+.19*(1-u)+.050*Math.sin(v*9+u*4)+.024*Math.cos(u*24-v*9));
     colors.push(t.r,t.g,t.b);
   }
   for(let i=0;i<rows;i++)for(let j=0;j<columns;j++){const a=i*(columns+1)+j,b=a+columns+1;ix.push(a,b,a+1,a+1,b,b+1);}
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.setIndex(ix);g.computeVertexNormals();
   return put(n,g,clothMat,hut,0,0,0);
 };
 for(const s of [-1,1])cloth('Sculpted canvas side gore',(u,v)=>cap(s,u,v),16,24,s<0?'#F1A522':'#F5AF26');
 for(const [v,q] of [[0,-1],[1,1]])cloth(q>0?'Front arched canvas return':'Dark rear canvas return',(u,k)=>{
   const x=(u*2-1),s=x<0?-1:1;const side=cap(s,Math.abs(x),v);
   const lower=.985+(q>0?1.021:.14)*Math.pow(Math.max(0,1-x*x),.78);
   return [side[0],T.MathUtils.lerp(side[1],Math.min(side[1]-.02,lower),k),side[2]+q*.050*k*Math.sin(Math.PI*u)];
 },24,8,q>0?'#E6A528':'#B37C23');
 for(const s of [-1,1]){
   const hem=Array.from({length:18},(_,i)=>cap(s,.989,i/17));
   path('Piped edge of canvas',hem,.022,'#96621A',30,hut);
 }
 path('Stitched raised roof ridge',Array.from({length:16},(_,i)=>{const a=cap(1,0,i/15);a[1]+=.013;return a;}),.015,'#B48123',32,hut);
 const frontFold=Array.from({length:19},(_,i)=>{const t=i/18;const a=cap(-1,t,.996-.10*Math.sin(Math.PI*t));a[0]-=.008;a[1]+=.009;return a;});
 path('Near diagonal sewn canvas seam',frontFold,.014,'#866224',28,hut);
 const stitchGeo=new T.SphereGeometry(.012,6,4);
 for(let i=1;detail&&i<27;i++){const v=i/27;const a=cap(-1,.035,v);a[1]+=.012;put('Ridge stitch',stitchGeo,mat('#6B6348'),hut,...a);}
 // Three sewn straps on the near canvas quarter, shaped to the fabric.
 const tailoring=[
   [[.433,.736],[.433,.786],[.427,.830],[.420,.866],[.404,.901],[.386,.931],[.364,.957]],
   [[.535,.781],[.533,.828],[.533,.868],[.525,.903],[.514,.940],[.501,.972],[.480,.995]],
   [[.620,.824],[.622,.865],[.618,.905],[.613,.941],[.602,.970],[.590,.995]],
 ];
 tailoring.forEach((row,j)=>{
   const pts=row.map(([u,v])=>{const a=cap(-1,u,v);a[0]-=.028;a[1]+=.008;return a;});
   path('Dark reinforcement strap rim',pts,.052,'#4E5446',18,hut);
   path('Tan reinforcement strap',pts.map(([x,y,z])=>[x-.029,y+.014,z]),.043,['#BCA788','#BAA78A','#A8997F'][j],18,hut);
 });

 // Left exhaust pipe: segmented blue-gray metal, with actual open mouth.
 const chimney=new T.Group();chimney.position.set(-.796,1.918,-.074);chimney.rotation.z=-.132;hut.add(chimney);
 line('Short angled exhaust pipe',.103,[0,-.123,0],[-.123,.577,-.008],'#586359',14,chimney);
 line('Sloped elbow at the base of the chimney',.122,[-.018,-.121,0],[-.066,.073,-.005],'#47544C',14,chimney);
 line('Dull iron collar below the rim',.112,[-.112,.437,-.009],[-.123,.551,-.008],'#778278',14,chimney);
 const pipeRim=ring('Hollow metal exhaust lip',.082,.022,'#7E8A7F',-.124,.577,-.008,chimney);pipeRim.rotation.x=Math.PI/2;
 const down=new T.Group();down.position.set(-.736,.292,-.099);down.rotation.z=.151;hut.add(down);
 line('Exposed dark exhaust return beside footing',.095,[0,0,0],[0,.621,0],'#596960',13,down);
 line('Exhaust footing band',.110,[0,.019,0],[0,.066,0],'#303B39',13,down);
 const bore=put('Dark exhaust interior',new T.CircleGeometry(.070,16),mat('#1C221F'),chimney,-.124,.566,-.008);bore.rotation.x=-Math.PI/2;
 for(const [x,z] of [[-.825,-.797],[.825,-.797],[-.825,.810],[.825,.810]]){
  const xf=Math.sign(x),zf=Math.sign(z);
  const start=[x,1.000,z-.184],end=[xf*1.072,.073,zf*1.125];
  path('Canvas tie-down rope',[start,[x+xf*.122,.677,z-.184+zf*.152],[x+xf*.196,.302,z-.184+zf*.337],end],.019,'#8F7F55',18,root);
  const hook=ring('Steel loop on canvas',.047,.015,'#746F45',start[0],start[1],start[2],root);hook.rotation.y=xf*.48;
  base('Small blunt tie-down stake',.169,.143,.043,.023,end[0],.018,end[2],'#687B71');
 }
 return root;
}
