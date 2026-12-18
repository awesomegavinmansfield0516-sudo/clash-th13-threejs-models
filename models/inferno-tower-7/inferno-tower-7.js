// Original procedural Inferno Tower 7, two static in-game display modes.
export const infernoTower7Spec=Object.freeze({id:'inferno-tower-7',level:7,townHall:13,footprint:[2,2],front:'+Z',origin:[0,0,0]});
export function createInfernoTower7(T,{mode='single',detail=true}={}){
 const g=new T.Group();g.name='Inferno Tower · Level 7';g.userData={...infernoTower7Spec};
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
 const dark='#34424A',coal='#252E36',plum='#59445D',ice='#8DAEE6',pale='#A4BAE9',
   lava='#FF9426',amber='#FFD53F',hot='#FFBC35',violet='#716687';
 const polar=(x,z)=>Math.atan2(x,z);
 const rod=(n,r,rt,h,x,y,z,c,p=g,N=14)=>add(n,new T.CylinderGeometry(rt,r,h,N),typeof c==='string'?mat(c):c,p,x,y,z);
 const floor=new T.Group();floor.name='Exposed inner lava bed and uneven perimeter';g.add(floor);
 rod('Scalloped charcoal rocky floor',.805,.784,.086,0,.043,0,'#424148',floor,9);
 rod('Small molten basin between dark tower feet',.548,.575,.064,-.075,.179,.107,mat('#F6600D',.69,0,.26),floor,10);
 const melt=slab('Golden exposed near edge of the lava bed',.484,.305,.031,-.183,.202,.384,.021,mat('#FBB21E',.81,0,.39),floor);melt.rotateZ(-.35);
 for(let i=0;i<8;i++){
  const f=new T.Group();f.position.set(Math.sin(i*Math.PI/4+Math.PI/8)*.608,0,Math.cos(i*Math.PI/4+Math.PI/8)*.610);f.rotation.y=polar(f.position.x,f.position.z);if(i===6||i===7){f.scale.set(.84,.97,.90);f.position.multiplyScalar(1.076);}floor.add(f);
  const accent=['#65576D','#4D5864','#323E4A','#505365','#665574','#364552','#414959','#56556A'][i];
  loft('Broad splayed jagged dark heel',[[.009,oct(.452,.367,.100)],[.084,oct(.487,.374,.109)],[.250,oct(.437,.311,.095)],[.456,oct(.266,.257,.069)],[.577,oct(.218,.209,.057)]],
     [coal,dark,accent,'#464657',accent],f);
  if(i%2===0){
    profile('Dark heel panel with sloped teal face',[[-.131,.107],[.123,.099],[.095,.272],[.053,.374],[-.074,.310]],.016,.013,'#3E4A52',0,0,.181,f);
    slab('Small gray foot spur',.279,.218,.130,0,.032,.146,.021,'#636071',f);
  }
  if(detail){
    const cut=profile('Small broken facet on the foot',[[-.058,.012],[.068,-.024],[.026,.059],[-.037,.070]],.018,.008,'#74818A',.055,.269,.131,f);cut.rotation.x=-.20;
  }
 }
 // Dark shaft with separate red-orange inlays and icy-gray bands.
 loft('Dark recessed central column',
  [[.106,oct(.749,.746,.105)],[.388,oct(.679,.678,.104)],[1.528,oct(.528,.524,.078)],[1.953,oct(.761,.755,.104)]],
  ['#302D37','#31283A','#403248','#4B4151']);
 slab('Blue violet lower shaft collar',.830,.826,.151,0,.588,0,.043,violet);
 slab('Blue ash lower shaft highlight',.751,.749,.080,0,.722,0,.021,'#737583');
 slab('Dark bronze neck',.885,.876,.149,0,1.649,0,.028,'#514052');
 for(let s=0;s<4;s++){
   const p=new T.Group();p.rotation.y=s*Math.PI/2-Math.PI/4;g.add(p);
   profile('Deep shadow window in the shaft',[[-.228,.702],[.229,.702],[.211,1.617],[-.210,1.606]],.071,.014,'#34212F',0,0,.299,p);
   profile('Hot brick inset core',[[-.174,.758],[.183,.756],[.159,1.607],[-.153,1.604]],.032,.010,mat('#E46631',.76,0,.23),0,0,.372,p);
   profile('A bright vertical hot seam',[[-.032,.781],[.036,.772],[.036,1.549],[-.028,1.580]],.011,.005,mat('#FF9B26',.78,0,.46),0,0,.413,p);
   for(let i=0;i<4;i++)profile('Gapped dark stripe across the hot shaft',[[-.191,-.013],[.165,.009],[.159,.034],[-.186,.020]],.014,.002,'#812D27',0,.834+i*.171,.422,p);
   profile('Long blackened outer brace',[[-.101,.439],[.004,.531],[.070,.660],[.047,1.637],[-.049,1.641],[-.104,.818]],.060,.012,'#343C4A',.165,0,.379,p);
   slab('Dark angular lower jaw of icy head',.442,.357,.217,0,1.592,.276,.031,dark,p);
   profile('Pale cap at the edge of the pedestal',[[-.234,-.042],[-.127,-.114],[.139,-.111],[.225,-.029],[.198,.136],[-.191,.126]],.108,.024,pale,0,1.855,.410,p);
 }
 const crown=new T.Group();crown.name='Segmented icy crown';g.add(crown);
 for(let i=0;i<8;i++){
   const p=new T.Group();p.rotation.y=i*Math.PI/4;crown.add(p);
   const c=(i===0||i===4)?'#7B9DD6':i%2===0?'#626F9C':'#50516C';
   loft('Faceted prong at the rim of the crown',[[1.568,oct(.270,.236,.043)],[1.725,oct(.377,.298,.055)],[1.915,oct(.415,.328,.067)],[2.072,oct(.332,.284,.051)],[2.125,oct(.256,.230,.043)]],
     ['#293840','#394756',c,'#695A88',(i===0||i===4)?ice:'#584868'],p).position.z=.391;
   if(i%2===1){
   profile('Dark pointed clamp underneath each ice quarter',[[-.151,.141],[.155,.144],[.120,-.116],[.032,-.159],[-.136,-.101]],.086,.020,'#39434C',0,1.687,.477,p);
   profile('Small bright green triangle in the clamp',[[-.063,.027],[.054,.027],[.019,-.052]],.012,.005,'#78A487',0,1.681,.583,p);
  }
    if(i===1||i===3||i===5||i===7){
    const slip=slab('Small copper rim strap from head to crown',.153,.322,.074,0,2.072,.320,.020,'#C8872E',p);
    slip.rotation.x=-Math.PI/2+.29;
  }
  if(i%2===1)profile('Trapezoidal purple stone below the hot head',[[-.117,0],[.126,0],[.133,.125],[-.080,.172]],.072,.020,'#66547A',0,2.015,.392,p);
 }
 rod('Amber bowl support visible inside crown',.350,.312,.120,0,2.098,0,'#856332');
 rod('Bronze hot head foot',.227,.251,.110,0,2.187,0,'#9F6635');
 // Long menisci, visible down the two near faces. Their thickness is illustrative.
 for(const theta of [-1.900,.364]){
   const p=new T.Group();p.rotation.y=theta;g.add(p);
   const path=new T.CatmullRomCurve3([[0,2.155,.334],[0,2.041,.451],[0,1.903,.568],[0,1.731,.650],[0,.360,.661],[0,.153,.588]].map(q=>new T.Vector3(...q)));
   const tube=add('Amber lava drip running over the stone',new T.TubeGeometry(path,detail?30:16,.045,8,false),mat('#FF8A1E',.72,0,.49),p);
   const upper=new T.CatmullRomCurve3([[.005,2.157,.350],[.012,2.042,.475],[.014,1.901,.593],[.014,1.719,.695],[.017,.359,.704],[.012,.178,.623]].map(q=>new T.Vector3(...q)));
   add('Brighter inner streak in a lava drip',new T.TubeGeometry(upper,detail?30:16,.020,6,false),mat('#FFC22E',.70,0,.59),p);
 }
 const single=new T.Group(),multi=new T.Group();single.name='Single-mode head';multi.name='Multi-mode head';g.add(single,multi);
 function ringLathe(n,rows,c,p){
   return add(n,new T.LatheGeometry(rows.map(q=>new T.Vector2(...q)),detail?24:16),typeof c==='string'?mat(c):c,p);
 }
 ringLathe('Open steep-walled single target cup',[
   [.179,2.18],[.242,2.24],[.286,2.36],[.293,2.458],[.266,2.491],[.199,2.476],[.173,2.428],[.159,2.343],[.140,2.302]
 ],'#6B322A',single);
 ringLathe('Thick orange interior inside single head',[
   [.021,2.327],[.125,2.328],[.164,2.373],[.204,2.406],[.225,2.440],[.220,2.460],[.188,2.415],[.123,2.389],[0,2.375]
 ],mat('#E57319',.65,0,.59),single);
 const sphere=new T.SphereGeometry(.121,detail?14:8,detail?11:6);
 const core=add('Orange faceted heart at center of the cup',sphere,mat(hot,.62,0,.81),single,0,2.395,0);
 core.scale.set(1.03,.79,1.02);
 const coil=add('Thin bright lava lip inside single cup',new T.TorusGeometry(.151,.020,7,21),mat('#EA7A1D',.72,0,.55),single,0,2.396,0);coil.rotation.x=Math.PI/2;
 rod('Lower collar of multi-target orb',.218,.237,.115,0,2.224,0,'#9D592B',multi);
 const ball=add('Dark red faceted multi-head orb',new T.IcosahedronGeometry(.304,1),mat('#9F332A',.68,0,.19),multi,0,2.427,0);
 for(let i=0;i<5;i++){
   const a=i*2*Math.PI/5;const panel=new T.Group();panel.rotation.y=a;multi.add(panel);
   const glow=profile('Amber inset aperture on multi orb',oct(.175,.161,.040),.023,.014,mat('#FF7218',.68,0,.58),0,2.475,.275,panel);
   glow.rotation.x=-.173;
  const inner=profile('Smaller fire-colored inner polygon on orb',oct(.105,.100,.025),.009,.003,mat('#E69B21',.68,0,.53),.008,2.479,.307,panel);
  inner.rotation.x=-.173;
 }
 slab('Upper amber opening in multi orb',.153,.163,.052,0,2.689,0,.016,mat('#F7A525',.65,0,.64),multi);
 g.setMode=m=>{if(m!=='single'&&m!=='multi')throw new RangeError('Expected single or multi');single.visible=m==='single';multi.visible=m==='multi';g.userData.mode=m;};
 g.setMode(mode);
 return g;
}
