// Original static sculpture of the Air Defense 11 Home Village game prop.
export const airDefense11Spec=Object.freeze({id:'air-defense-11',level:11,townHall:13,footprint:[3,3],front:'+Z',origin:[0,0,0]});
export function createAirDefense11(T,{detail=true}={}){
 const g=new T.Group();g.name='Air Defense · Level 11';g.userData={...airDefense11Spec};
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
 const coal='#262C36',wedge='#454457',bronze='#A67928',gold='#D99D22',yellow='#FBC02A',
    pale='#A6DDF8',icy='#80B7E9',teal='#245C69',tealDeep='#234856',plum='#5D3A63';
 const cyl=(n,rt,rb,h,x,y,z,c,p=g,N=16)=>add(n,new T.CylinderGeometry(rt,rb,h,N),mat(c,.68,c===gold?.1:0),p,x,y,z);
 const frame=new T.Group();frame.rotation.y=-1.43;g.add(frame);
 slab('Hidden deep purple crosspiece between the feet',1.124,.532,.105,0,.015,.283,.013,plum,frame);
 slab('Deep purple rear crosspiece',1.115,.441,.095,0,.016,-.640,.019,plum,frame);
 for(const x of [-.645,.645]){
   const p=new T.Group();p.position.x=x;frame.add(p);
   const f=loft('Long tapered charcoal base rail',[
    [.011,oct(.596,1.740,.123)],[.122,oct(.663,1.767,.130)],[.270,oct(.603,1.501,.103)],[.416,oct(.454,1.118,.081)]
   ],[coal,'#3B3B4E','#4E4B62',wedge],p); f.position.z=.081;
   const toe=profile('Purple gray shaped slope at the front',[
      [-.311,-.211],[.308,-.215],[.245,.247],[-.209,.245]
   ],.115,.031,wedge,0,.162,.722,p);toe.rotation.x=-Math.PI/2+.284;
   const notch=profile('Dark textured plate in the front slope',oct(.257,.254,.040),.019,.009,'#263243',0,.257,.828,p);notch.rotation.x=-Math.PI/2+.303;
   const plaque=profile('Muted green-blue inset on sloped rail',[[ -.103,.024],[.061,.081],[.094,-.048],[-.035,-.073]],.020,.008,'#5F8B87',0,.281,.832,p);plaque.rotation.x=-Math.PI/2+.303;
   profile('Bright narrow highlight on mint stone',[[-.093,.022],[.058,.081],[.042,.056],[-.067,.013]],.006,.003,'#91B2A8',0,.297,.834,p).rotation.x=-Math.PI/2+.303;
   slab('Bent golden band bolted across base rail',.502,.167,.100,0,.298,.483,.020,gold,p).rotation.x=-Math.PI/2+.139;
   slab('Pale ice shoulder plinth',.554,.658,.189,0,.412,-.076,.039,icy,p);
   slab('Dazzling beveled top facet of ice shoulder',.500,.589,.061,0,.622,-.082,.025,pale,p);
   const black=profile('Dark side guard panel',oct(.419,.410,.069),.136,.023,'#222F32',x>0?.219:-.216,.228,-.117,p);
   black.rotation.y=x>0?Math.PI/2:-Math.PI/2;
   const goldJoin=profile('Folded gold plate toward rear of rail',[[-.175,-.118],[.152,-.106],[.145,.100],[-.171,.106]],.123,.024,gold,0,.170,-.591,p);
   goldJoin.rotation.y=x>.0?.323:-.323;
   const chipped=profile('Green-blue stud in the heel',oct(.256,.181,.045),.084,.017,'#3B625D',0,.216,-.829,p);chipped.rotation.x=-.448;
 }
 // Cluster housing: faceted teal barrel and dark lip framing the four smooth props.
 cyl('Dark lower teal base beneath the rack',.568,.483,.183,0,.623,.046,'#273A45',g,9);
 cyl('Multi-faceted teal center skirt',.756,.535,.417,0,.817,.033,tealDeep,g,9);
 cyl('Upper faceted teal collar',.823,.707,.183,0,1.090,.022,teal,g,9);
 cyl('Thin black ledge just below the teal rim',.800,.825,.073,0,1.007,.021,'#263B42',g,9);
 cyl('Upper teal inset shelf',.716,.771,.079,0,1.182,.023,'#1D5966',g,10);
 for(let j=0;j<8;j++){
  const a=j*Math.PI/4;
  const p=slab('Individual visible upper teal collar facet',.249,.170,.039,Math.sin(a)*.669,1.219,Math.cos(a)*.670,.016,['#2F7080','#36808E','#255E6D'][j%3]);p.rotateZ(-a);
 }
 const ensemble=new T.Group();ensemble.rotation.y=-.785;g.add(ensemble);
 const props=[
   {x:-.476,z:.003,t:1.163,r:.270,ax:-.381,az:.040},
   {x:.010,z:-.453,t:1.156,r:.270,ax:.011,az:-.137},
   {x:.459,z:.019,t:1.053,r:.275,ax:.349,az:.019},
   {x:.005,z:.433,t:.752,r:.274,ax:.008,az:.087},
 ];
 for(let i=0;i<props.length;i++){
   const {x,z,t,r,ax,az}=props[i],p=new T.Group();
   p.name='Decorative gold-and-black cluster member '+(i+1);p.position.set(x,1.155,z);
   p.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(ax,1,az).normalize());ensemble.add(p);
   function interval(h0,h1,r0,r1,c){return cyl('Sculpted band of the display stack',r1*r,r0*r,(h1-h0)*t,0,(h0+h1)*t*.5,0,c,p,detail?25:14)}
   interval(0,.170,.72,.84,bronze);
   interval(.170,.287,.84,.90,gold);
   interval(.287,.364,.90,.93,coal);
   interval(.364,.467,.93,1.00,gold);
   interval(.467,.540,1.00,1.04,coal);
   interval(.540,.645,1.04,1.08,gold);
   interval(.645,.790,1.08,1.18,'#202430');
   interval(.790,.841,1.18,1.24,coal);
   interval(.841,.886,1.24,1.205,yellow);
   interval(.886,.965,1.205,1.045,coal);
   interval(.965,1.020,1.045,.915,coal);
   interval(1.020,1.077,.915,.784,gold);
   interval(1.077,1.287,.784,.188,yellow);
   interval(1.287,i===3?1.432:1.346,.188,.005,yellow);
 }
 return g;
}
