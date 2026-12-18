// Static, original procedural Level 19 Archer Tower. Three display stances share one asset.
export const archerTower19Spec=Object.freeze({id:'archer-tower-19',level:19,townHall:13,footprint:[3,3],front:'+Z',origin:[0,0,0]});
export function createArcherTower19(T,{mode='standard',detail=true}={}){
 const g=new T.Group();g.name='Archer Tower · Level 19';g.userData={...archerTower19Spec};
 const cache=new Map(),unit=new T.BoxGeometry(1,1,1);
 const mat=(color,r=.78,m=0,e=0)=>{const k=[color,r,m,e].join(':');if(!cache.has(k))cache.set(k,new T.MeshStandardMaterial({color,roughness:r,metalness:m,emissive:e?color:0,emissiveIntensity:e}));return cache.get(k);};
 const add=(n,geo,m,p,x=0,y=0,z=0)=>{const o=new T.Mesh(geo,m);o.name=n;p.add(o);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;return o;};
 const box=(n,w,h,d,x,y,z,c,p=g)=>{const o=add(n,unit,mat(c),p,x,y,z);o.scale.set(w,h,d);return o;};
 const oct=(w,d,c)=>[[-w/2+c,-d/2],[w/2-c,-d/2],[w/2,-d/2+c],[w/2,d/2-c],[w/2-c,d/2],[-w/2+c,d/2],[-w/2,d/2-c],[-w/2,-d/2+c]];
 const V=q=>q.map(a=>new T.Vector2(...a));
 function profile(n,pts,depth,b,material,x=0,y=0,z=0,p=g,holes=[]){
   const s=new T.Shape(V(pts));for(const q of holes)s.holes.push(new T.Path(V(q).reverse()));
   return add(n,new T.ExtrudeGeometry(s,{depth,bevelEnabled:b>0,bevelThickness:b,bevelSize:b,bevelSegments:1,steps:1,curveSegments:5}),typeof material==='string'?mat(material):material,p,x,y,z);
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
   return add(n,geom,new T.MeshStandardMaterial({vertexColors:true,roughness:.74}),p);
 }
 const dark='#283438',iron='#343642',violet='#654467',lav='#777287',
   teal='#246877',bright='#398797',steel='#929DB7',white='#A8B5D4',ice='#94D2FA',
   gold='#C89C3C',whGold='#E1BB53',green='#467334',strongGreen='#52833A';
 const tower=new T.Group();tower.name='Tower structure';g.add(tower);
 const lower=new T.Group();lower.name='Tower lower shaft';tower.add(lower);
 const deck=new T.Group();deck.name='Four ice-cap platform';tower.add(deck);
 const gear=new T.Group();gear.name='Optional geared variant lever';gear.position.set(-.324,.013,-.480);g.add(gear);
 const base=slab('Low charcoal footing under the tower',2.174,2.174,.102,0,.011,0,.010,'#3E414A',g);
 const corners=new T.Group();lower.add(corners);
 for(const x of [-1,1])for(const z of [-1,1]){
   const p=new T.Group();p.position.set(x*.765,0,z*.765);
   p.rotation.y=x===1&&z===1?0:x===1?Math.PI/2:z===-1?Math.PI:-Math.PI/2;
   corners.add(p);
   loft('Splayed dark corner boot',[
      [.071,oct(.580,.593,.106)],[.251,oct(.568,.576,.105)],[.579,oct(.455,.465,.080)],[.669,oct(.444,.452,.075)]
    ],[dark,'#34404A','#334452','#414957'],p);
   slab('Plum collar over the boot',.443,.462,.107,0,.639,0,.018,violet,p);
   loft('Teal corner timber post',[
     [.759,oct(.426,.432,.058)],[1.001,oct(.448,.448,.065)],[1.755,oct(.455,.445,.070)],[1.916,oct(.459,.458,.072)]
   ],['#2B6374','#285E72',teal,bright],p);
   for(let i=0;i<3;i++){
    const y=.196+i*.124;
    const wedge=[[.120,y-.055],[.201,y-.035],[.236,y+.059],[.123,y+.068]];
    profile('Icy turquoise tooth inset in the boot',wedge,.045,.010,['#62ACAC','#6AAFA9','#82C9C2'][i],0,0,.272-.023*i,p);
    const q=profile('Second mint tooth in the adjoining face',wedge,.045,.010,['#62ACAC','#72AFB0','#8CCCBC'][i],0,0,0,p);
    q.position.x=.267-.022*i;q.rotation.y=Math.PI/2;
   }
 }
 // Lower windows and protected slate base for the four side faces.
 for(let i=0;i<4;i++){
  const p=new T.Group();p.rotation.y=Math.PI/2*i;lower.add(p);
  slab('Purple cut shoulder in face center',.923,.471,.179,0,.296,.749,.026,violet,p);
  slab('Dark slate windowsill at bottom of the face',.781,.338,.095,0,.394,.832,.019,lav,p);
  profile('Black long vertical window slot',oct(.621,.883,.120),.119,.028,dark,0,.804,.784,p);
  profile('Gold trim set into the vertical slit',[[-.232,-.217],[.237,-.210],[.181,.224],[.083,.255],[.109,-.124],[-.123,-.126],[-.099,.258],[-.169,.233]],.035,.012,gold,0,.769,.922,p);
  profile('Gold candle-lit center of slit',[[-.043,-.070],[.054,-.073],[.047,.238],[.033,.267],[-.029,.240]],.024,.009,mat('#F3BF4C',.70,0,.21),0,.774,.946,p);
  profile('Deep teal panel above the lower slit',oct(.889,.467,.066),.100,.018,teal,0,1.342,.767,p);
  if(detail)for(let j=-2;j<=2;j++)profile('Thin bevel in teal post wall',[[0,-.209],[.022,-.207],[.025,.208],[.002,.200]],.012,.004,bright,j*.168,1.347,.873,p);
 }
 // Hollow deck: four blue planks in view, then a segmented silver inner wall.
 slab('Dark backing under the open blue deck',2.226,2.230,.091,0,-.202,0,.029,'#294A56',deck);
 slab('Square backed teal wood floor',1.835,1.841,.100,0,-.094,0,.027,'#255665',deck);
 for(let j=0;j<4;j++)slab('Individual visible deck board',.403,1.715,.042,-.626+j*.421,-.004,0,.011,['#296D82','#307C8F','#256778','#286F84'][j],deck);
 for(let i=0;i<4;i++){
  const p=new T.Group();p.rotation.y=i*Math.PI/2;deck.add(p);
  loft('Stacked gray and silver parapet',[
   [-.225,oct(1.577,.242,.062)],[-.091,oct(1.673,.259,.078)],[.244,oct(1.734,.275,.087)],[.312,oct(1.483,.239,.066)]
  ],['#464859',steel,white,'#A7B2CF'],p).position.z=.919;
  for(const x of [-.563,.563]){
   slab('Raised gold pair of parapet clamps',.166,.224,.177,x,.023,1.043,.024,gold,p);
   slab('Bright cap on each gold clamp',.129,.192,.057,x,.201,1.058,.014,whGold,p);
  }
  const banner=profile('Deep green hanging face panel',[
   [-.336,.113],[.307,.109],[.305,-.401],[.209,-.508],[.154,-.431],[.096,-.545],[-.014,-.543],
   [-.036,-.444],[-.077,-.531],[-.145,-.474],[-.221,-.500],[-.288,-.419]
  ],.037,.007,green,0,-.202,.976,p);
  if(detail)profile('Asymmetric lighter green fold',[[.030,.046],[.129,.059],[.110,-.507],[.063,-.408],[.023,-.515]],.012,.003,strongGreen,0,-.177,1.020,p);
 }
 for(const x of [-1,1])for(const z of [-1,1]){
   const p=new T.Group();p.position.set(.844*x,0,.844*z);p.rotation.y=x===1&&z===1?0:x===1?Math.PI/2:z===-1?Math.PI:-Math.PI/2;
   deck.add(p);
   slab('Gold bottom edging around cap',.608,.609,.126,0,-.271,0,.019,gold,p);
   slab('Deep charcoal upper corner block',.661,.665,.261,0,-.144,0,.034,iron,p);
   slab('Golden top bevel around ice cap',.707,.713,.071,0,.151,0,.022,whGold,p);
   const uv=[[-.435,-.034],[-.415,-.170],[-.248,-.237],[-.083,-.087],[.079,-.095],[.253,-.239],[.416,-.172],[.441,-.040],[.294,.134],[.051,.271],[-.093,.259],[-.314,.120]];
   const shape=uv.map(([a,b])=>[(a+b)*Math.SQRT1_2,(b-a)*Math.SQRT1_2]);
   const scaled=q=>shape.map(([a,b])=>[a*q-.034,b*q-.041]);
   loft('L-shaped blue ice stone at platform corner',[[.211,scaled(.936)],[.253,scaled(1.024)],[.365,scaled(1.028)],[.407,scaled(.956)]],
     ['#6499DE','#80B8F2','#9ED7FF','#9CD7FC'],p);
 }
 // Copper-and-wood geared option is visual only.
 slab('Pale bedding stone under geared tower',2.252,2.258,.058,.324,.002,.480,.011,'#9F9789',gear);
 slab('Pale corner stone tray for gear lever',.466,.554,.092,-.882,.019,.916,.031,'#807487',gear);
 slab('Low dark border under geared button',.338,.439,.111,-.886,.103,.926,.028,'#685144',gear);
 const wood=add('Wooden geared-stance control',new T.CylinderGeometry(.178,.178,.279,10),mat('#A27756'),gear,-.907,.192,.941);
 wood.rotation.z=Math.PI/2;
 const handle=new T.Group();handle.name='Blue geared handle';handle.position.set(-.903,.242,.944);gear.add(handle);
 const arm=add('Blue lever shaft',new T.CylinderGeometry(.048,.056,.420,9),mat('#309DD5',.57),handle,0,.206,0);
 const tip=add('Bulged blue endcap on geared lever',new T.CylinderGeometry(.082,.074,.108,9),mat('#73C4F0',.55),handle,0,.410,0);
 const figures=new T.Group();figures.name='Optional Archer Figure Attachment';figures.position.y=.044;deck.add(figures);g.archerAnchor=figures;
 g.setMode=v=>{
  if(!['standard','geared-up-normal','geared-up-fast-attack'].includes(v))throw new RangeError('Unknown pose');
  const fast=v==='geared-up-fast-attack';gear.visible=v!=='standard';
  lower.scale.y=fast?.286:1;deck.position.y=fast?.792:1.913;deck.traverse(m=>{if(m.name==='Deep green hanging face panel'||m.name==='Asymmetric lighter green fold')m.scale.y=fast?.76:1;});
  handle.rotation.set(fast?1.22:-.274,0,fast?-.283:.559);
  base.scale.y=1;
  g.scale.set(.90,fast?1.0:1.119,.90);
  g.userData.mode=v;
 };
 g.setMode(mode);return g;
}
