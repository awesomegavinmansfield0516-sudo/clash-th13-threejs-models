// Native three.js reconstruction of the static in-game level 4 Eagle Artillery.
export const eagleArtillery4Spec=Object.freeze({id:'eagle-artillery-4',level:4,townHall:13,footprint:[4,4],front:'+Z',origin:[0,0,0],pose:'idle'});
export function createEagleArtillery4(T,{detail=true}={}){
 const g=new T.Group();g.name='Eagle Artillery · Level 4';g.userData={...eagleArtillery4Spec};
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
 const coal='#29343A',foliage='#263E42',plum='#57394F',slate='#6D707B',violet='#6C6B83',
   ice='#8CBFE9',iceL='#A9DAF6',gold='#D5AB40',nGold='#AF8433',white='#B9BBC8';
 const start=(w,c,y)=>[y,oct(w,w,c)];
 function bulge(n,x,z,p){
   const f=new T.Group();f.position.set(x,0,z);p.add(f);
   loft(n,[start(.645,.10,.006),start(.696,.122,.085),start(.630,.117,.341),start(.452,.101,.614),start(.392,.077,.693)],
     [coal,'#35474E',foliage,'#30474B','#446166'],f);
   return f;
 }
 loft('Stepped dark octagonal defensive skirt',[
   [.006,oct(2.515,2.521,.698)],[.140,oct(2.585,2.588,.660)],[.379,oct(2.562,2.561,.653)],
   [.502,oct(2.541,2.544,.625)],[.697,oct(2.492,2.507,.608)],[.762,oct(2.397,2.410,.579)]
 ],['#30363E','#41424E',plum,'#646879','#747D8B','#818696']);
 const ramped=new T.Group();g.add(ramped);
 for(let i=0;i<8;i++){
   const theta=i*Math.PI/4;
   const p=new T.Group();p.rotation.y=theta;ramped.add(p);
   const foot=bulge('Wide irregular toe of the dark skirt',0,1.363,p);if(i===7)foot.scale.set(1.1,1.025,1.08);
   const shell=shapeSlab('Sloped charcoal skirt overlay',[
     [-.354,.143],[-.326,.506],[-.228,.772],[-.082,.834],[.237,.814],[.344,.523],[.369,.180]
   ],.127,.038,'#36424C',0,0,1.327,p);
   for(const [s,c] of [[-1,'#547776'],[1,'#629189']]){
     const nib=profile('Small mint-green tip at skirt joint',[[-.067,-.043],[.070,-.039],[.043,.044],[-.033,.053]],.051,.007,c,s*.294,.360,1.508,p);
     nib.rotation.z=s*.43;nib.rotation.y=s*.51;
   }
   if(i%2===0){
     const brace=profile('High dark angled shoulder between icy rail and stone',
       [[-.144,.162],[.129,.162],[.141,.574],[.111,.808],[-.120,.834],[-.181,.667]],.168,.036,foliage,.395,.047,1.238,p);
     brace.rotation.y=-.25;
   }
   if(i%2===1){
     slab('Thin violet reveal beside a column',.178,.247,.155,-.343,.229,1.303,.027,plum,p);
     slab('Thin violet reveal beside a column',.178,.247,.155,.343,.229,1.303,.027,plum,p);
   }
   if(detail)profile('Chipped slate corner plane',[[-.138,-.074],[.088,-.081],[.124,.048],[-.101,.073]],.006,.005,'#455363',0,.489,1.641,p);
 }
 function shapeSlab(n,q,dep,b,c,x,y,z,p){return profile(n,q,dep,b,c,x,y,z,p);}
 for(let i=0;i<4;i++){
   const a=i*Math.PI/2;
   const p=new T.Group();p.rotation.y=a;g.add(p);
   loft('Layered slate shoulder between feet',[
     [.480,oct(.865,.525,.102)],[.612,oct(.893,.551,.114)],[.843,oct(.777,.461,.109)],[.916,oct(.646,.387,.085)]
   ],['#626674','#878998','#797F90','#A1A4B2'],p).position.z=1.114;
   slab('Gold offset bracket below ice stage',.329,.399,.155,-.360,.818,1.001,.031,gold,p);
   slab('Gold offset bracket below ice stage',.329,.399,.155,.360,.818,1.001,.031,gold,p);
 }
 const cycle=new T.Group();cycle.name='Eagle_Head_Yaw';cycle.position.y=.925;g.add(cycle);
 slab('Ice-blue octagonal turntable floor',1.97,1.99,.082,0,-.022,0,.03,ice,cycle);
 slab('Gold collar with dark center',1.600,1.615,.136,0,.042,0,.033,gold,cycle);
 slab('Deep teal under-neck collar',1.318,1.324,.217,0,.228,0,.029,'#394F56',cycle);
 function cable(n,points,r,p=cycle,col=ice){
   const path=new T.CatmullRomCurve3(points.map(q=>new T.Vector3(...q))), N=detail?31:16;
   add(n,new T.TubeGeometry(path,N,r,detail?8:6,false),mat(col,.62,.13),p);
   if(detail)for(let i=1;i<13;i++){
     const t=i/13,k=path.getPointAt(t);
     const m=add('Rib in icy tube',new T.TorusGeometry(r*1.05,.011,5,10),mat(iceL,.57,.06),p,k.x,k.y,k.z);
     m.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),path.getTangentAt(t).normalize());
   }
 }
 for(const x of [-1,1]){
   const p=new T.Group();p.position.set(x<0?-.485:.596,x<0?.819:.784,x<0?.210:.020);p.rotation.y=x*Math.PI/2;cycle.add(p);
   const shoulder=[[-.495,-.276],[-.498,.118],[-.325,.413],[.168,.447],[.355,.276],[.466,-.031],[.163,-.344],[-.291,-.356]];
   profile('Broad gold wing frame',shoulder,.097,.044,gold,0,0,.037,p);
   profile('Recessed blue-gray wing shoulder',shoulder.map(([a,b])=>[a*.835,b*.813]),.109,.034,'#4C4B68',0,0,.119,p);
   profile('Deep iron wing shoulder inset',shoulder.map(([a,b])=>[a*.682,b*.688]),.110,.030,'#333A46',0,0,.200,p);
   // Three layered fan blades; the far wing is posed higher, as in the reference.
   const finRoot=new T.Group();finRoot.position.set(-.150,x<0?.002:.148,.251);finRoot.rotation.z=x<0?.203:-1.54;finRoot.scale.x=x<0?1.220:1.130;p.add(finRoot);
   for(let j=0;j<3;j++){
     const offset=j*.18;
     const pts=[[-.991+j*.098,.455-offset],[-.906+j*.101,.547-offset],[-.682+j*.080,.512-offset],[.090,.319-offset],[.235,.155-offset],[-.004,.026-offset],[-.656+j*.075,.183-offset]];
     profile('Dark sculpted wing feather',pts,.130,.020,['#454956','#424752','#464958'][j],0,0,0,finRoot);
     const topo=pts.slice(1,5);
     profile('Pale metal bevel on a folded feather',topo.concat(topo.slice().reverse().map(([a,b])=>[a,b-.045])),.031,.006,white,0,0,.120,finRoot);
     profile('Gold wing tip',pts.slice(0,3).concat([[-.699+j*.092,.344-offset],[-.826+j*.100,.283-offset]]),.035,.014,gold,0,0,.125,finRoot);
     if(x>0){
       profile('Pale inner feather leading edge',topo.concat(topo.slice().reverse().map(([a,b])=>[a,b-.076])),.029,.006,'#AFBDD1',0,0,-.020,finRoot);
       profile('Gold on the inside of folded feather tip',pts.slice(0,3).concat([[-.699+j*.092,.344-offset],[-.826+j*.100,.283-offset]]),.029,.012,gold,0,0,-.020,finRoot);
     }
   }
   profile('Large icy faceted side hub',oct(.520,.502,.112),.104,.028,iceL,.093,-.057,.331,p);
   profile('Blue inner hub ring',oct(.373,.363,.084),.059,.018,'#729BC3',.093,-.057,.439,p);
   profile('Graphite center hex face',oct(.255,.257,.080),.082,.017,'#34494D',.093,-.057,.493,p);
   cable('Ribbed icy feed along foundation',[[x*.974,.681,.188],[x*1.079,.262,.331],[x*1.056,.119,.574],[x*.937,.043,.899],[x*.840,-.111,1.195]],.054,cycle);
 }
 // Resting head as a stylized stack of overlapping bevels. Muted champagne
 // tips and a blue brow identify this level's existing in-game art.
 const head=new T.Group();head.name='Eagle_Head_Pose';head.position.set(0,1.002,.011);head.rotation.x=.570;cycle.add(head);
 const layer=(n,a,b,h,x,y,z,c)=>slab(n,a,b,h,x,y,z,.036,c,head);
 layer('Dark blue-gray underside of Eagle head',.827,1.050,.342,0,-.179,0,'#53616D');
 layer('Light silver rim strip round head',.939,1.189,.091,0,.148,0,'#929BAC');
 layer('Elongated slate central head plate',.939,1.122,.234,0,.204,-.058,'#687885');
 for(const x of [-.282,.282]){
   const p=profile('Sculpted champagne folded head prong',[
    [-.216,-.426],[.198,-.417],[.237,-.286],[.228,.426],[.172,.617],[-.170,.614],[-.225,.381]
   ],.151,.036,'#AC9385',x,.450,-.255,head);
   p.rotation.x=-Math.PI/2;p.rotation.z=x*.17;
   layer('Dark seam in upper head prongs',.045,.639,.020,x+.084,.635,-.136,'#655A5B');
 }
 const crest=[[-.355,.125],[-.188,.339],[0,.248],[.183,.339],[.347,.128],[.139,.133],[0,.010],[-.142,.129]];
 const v=profile('Purple-blue V crest across brow',crest,.110,.018,'#70628C',0,.613,-.066,head);v.rotation.x=-Math.PI/2;
 const tip=profile('Golden wedge beak',[[ -.322,.194],[.322,.197],[.246,.008],[.113,-.254],[-.078,-.312],[-.224,-.064]],.229,.046,gold,0,.138,.527,head);
 const lip=profile('Rounded champagne face of the folded head',[
   [-.301,-.077],[-.221,.087],[-.089,.154],[.196,.145],[.308,.017],[.274,-.106],
   [.148,-.184],[-.149,-.185]
 ],.121,.038,'#B59B87',0,.491,.409,head);lip.rotation.x=-Math.PI/2;
 for (const x of [-.449,.449]){
   layer('Polished edge of gray head carrier',.062,.917,.061,x,.282,.014,'#A2A9AE');
 }
 
 // Broad dull gold link visible under the folded head.
 slab('Raised front golden pedestal tab',.472,.548,.205,0,.205,.717,.025,nGold,cycle);
 const getHead=()=>head;
  // Hand-cut edges and original mineral patina are evaluated on geometry.
 function mineral(m,v){
   m.onBeforeCompile=sh=>{
     sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vm;').replace('#include <begin_vertex>','#include <begin_vertex>\nvm=position;');
     sh.fragmentShader=sh.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>\nfloat n=sin(vm.x*18.0+vm.z*9.0)*sin(vm.y*31.0-vm.z*19.0);diffuseColor.rgb*=1.0+${v.toFixed(3)}*(.41*n+.17*sin(vm.x*55.0+vm.z*22.0));`).replace('#include <common>','#include <common>\nvarying vec3 vm;');
   };m.customProgramCacheKey=()=>`eagle4-mottle-${v}`;
 }
 mineral(mat('#AC9385'),.14);mineral(mat('#B59B87'),.10);mineral(mat('#4C4B68'),.12);
 g.setHeadPose=({yaw=0,pitch=.570}={})=>{cycle.rotation.y=yaw;getHead().rotation.x=pitch;};
 return g;
}
