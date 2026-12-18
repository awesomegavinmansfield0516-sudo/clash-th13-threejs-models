// Original Wizard Tower TH13 level build. Default matches the empty exact-level gallery pose.
export const wizardTower13Spec=Object.freeze({id:'wizard-tower-13',level:13,townHall:13,footprint:[3,3],front:'+Z',origin:[0,0,0]});
export function createWizardTower13(T,{detail=true}={}){
 const g=new T.Group();g.name='Wizard Tower · Level 13';g.userData={...wizardTower13Spec};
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
 const blue='#456B95',blued='#334F73',blueP='#73B6F0',ice='#8FCEFB',
  rock=['#2B2347','#3B2855','#422957','#503365','#512F66'],
  violet='#643A6C',coal='#2F333D',gold='#B78C3E',gld='#DCB14B';
 const ring=(r,n,offset=0)=>Array.from({length:n},(_,i)=>{const a=(i/n)*2*Math.PI+offset;return [r*Math.cos(a),r*Math.sin(a)]});
 let seed=13013;
 const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
 function strata(n,vertices,faces){
   const pos=[],rgb=[];
   for(const [a,b,c,col,shade=1] of faces){const rgb0=new T.Color(col).multiplyScalar(shade);for(const k of [a,b,c]){pos.push(...vertices[k]);rgb.push(rgb0.r,rgb0.g,rgb0.b)}}
   const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3));geo.computeVertexNormals();
   return add(n,geo,new T.MeshStandardMaterial({vertexColors:true,roughness:.92,side:T.DoubleSide}),g);
 }
 // Irregular bedrock rise with a loose star-shaped skirt rather than a visible flat plate.
 const n=detail?20:14;
 const bands=[[.004,1.360],[.204,1.393],[.471,1.177],[.780,1.036],[.997,.853]];
 const rocky=[];
 for(let j=0;j<bands.length;j++)for(let i=0;i<n;i++){
  const th=i*2*Math.PI/n+(j%2===1?.045:0);
  const [h,r0]=bands[j];const r=r0*(.89+rand()*.175);
  const height=h+(j>0?(rand()-.5)*.221:0);
  rocky.push([r*Math.cos(th),height,r*Math.sin(th)]);
 }
 const faces=[];
 for(let j=0;j<bands.length-1;j++)for(let i=0;i<n;i++){
   const l=j*n+i,r=j*n+(i+1)%n,u=l+n,v=r+n;
   faces.push([l,u,v,rock[(i+j)%rock.length],.77+.27*rand()],[l,v,r,rock[(i+j+1)%rock.length],.82+.31*rand()]);
 }
 strata('Original dark violet fractured bedrock',rocky,faces);
 // Individual slanted fingers rise in the rear and along the two side seams.
 for(let i=0;i<(detail?15:10);i++){
   const a=i*Math.PI/(detail?7.5:5)+.09;
   const height=.67+(.57*(.5-.5*Math.sin(a)))+.34*rand();
   const f=new T.Group();f.position.set(Math.cos(a)*1.028,0,Math.sin(a)*1.031);f.rotation.y=-a;g.add(f);
   const hex=(w,d,y,z)=>[y,oct(w,d,Math.min(w,d)*.16).map(([u,k])=>[u+y*(.213+.041*Math.sin(a*3)),k+z])];
   loft('Raked chisel-faced purple stone splinter',[
     hex(.371,.400,.049,-.106),hex(.479,.456,.189,-.128),hex(.442,.376,height*.61,-.083),hex(.260,.245,height*.90,.018),
     hex(.032,.041,height,.102)
   ],[rock[i%5],rock[(i+2)%5],rock[(i+1)%5],rock[(i+3)%5],rock[(i+2)%5]],f);
 }
 const firstTowerChild=g.children.length;
 loft('Layered dark plinth above the fractured rock',
   [[.478,ring(.955,8,Math.PI/8)],[.769,ring(.879,8,Math.PI/8)],[.936,ring(.823,8,Math.PI/8)],
    [1.009,ring(.882,8,Math.PI/8)],[1.128,ring(.886,8,Math.PI/8)]],
   ['#363252','#45415E','#67537B','#77638B','#605470']);
 loft('Slate support below ice deck',
   [[1.009,ring(.876,8,Math.PI/8)],[1.225,ring(.914,8,Math.PI/8)],[1.848,ring(.867,8,Math.PI/8)],
    [2.208,ring(.903,8,Math.PI/8)],[2.449,ring(.923,8,Math.PI/8)]],
   ['#362F44','#4D395A','#47577C',blue,blued]);
 // Deep purple facade fields with gold U channels on each visible quarter.
 for(let i=0;i<4;i++){
   const p=new T.Group();p.rotation.y=i*Math.PI/2;g.add(p);
   const polygon=[[-.642,-.214],[.613,-.214],[.592,.213],[.339,.208],[.183,.101],[.101,-.024],[-.103,-.038],[-.188,.111],[-.345,.207],[-.605,.213]];
   profile('Purple field stepping into the golden U',polygon,.063,.021,violet,0,1.379,.695,p);
   const t=[[-.630,.226],[-.367,.227],[-.242,.191],[-.164,.085],[-.102,-.061],[.096,-.063],[.157,.080],[.234,.194],[.339,.239],[.609,.240]];
   const route=new T.CatmullRomCurve3(t.map(([x,y])=>new T.Vector3(x,y+1.467,.782)));
   add('Broad old gold U-trim',new T.TubeGeometry(route,24,.072,8,false),mat(gold,.63,.16),p);
   if(detail)add('Narrower gold edge highlight',new T.TubeGeometry(route,24,.035,7,false),mat(gld,.60,.11),p,0,.029,.038);
   profile('Sidewise blue octagonal deck apron',oct(1.167,.423,.115),.154,.029,i%2===0?blue:blued,0,2.267,.642,p);
 }
 // Four charcoal stone piers: broad boot, bright brass tie and outward upper clamp.
 for(const x of [-1,1])for(const z of [-1,1]){
   const p=new T.Group();p.position.set(x*.620,0,z*.627);p.rotation.y=Math.atan2(x,z);g.add(p);
   loft('Tall charcoal corner pier',[
    [.662,oct(.360,.403,.070)],[.866,oct(.373,.390,.065)],[1.180,oct(.309,.315,.053)],[2.176,oct(.270,.281,.049)],
    [2.294,oct(.406,.416,.082)],[2.567,oct(.397,.422,.071)]
   ],['#303744','#313A48','#37404D','#343944','#282F3D','#3D4655'],p);
   slab('Segmented brass pier strap',.418,.426,.164,0,1.127,0,.027,gold,p);
   slab('Thin gold catch on brass strap',.406,.421,.046,0,1.285,0,.019,gld,p);
   const block=slab('Dark prismatic clamp on icy ledge',.379,.461,.148,0,2.520,.067,.038,'#545966',p);
   block.rotation.x=-Math.PI/2+.195;
 }
 // Irregular tiled ice deck, gaps between separately modeled stones.
 const deckOuter=[[-.352,-.878],[.302,-.882],[.782,-.674],[.906,-.138],[.862,.421],[.488,.841],[-.146,.906],[-.698,.670],[-.917,.216],[-.868,-.344]];
 loft('Dark blue ice platform backing',[[2.296,deckOuter.map(([a,b])=>[a*.91,b*.91])],[2.417,deckOuter],[2.491,deckOuter.map(([a,b])=>[a*.966,b*.968])]],
   [blue,blueP,'#6396CC']);
 const tileRegions=[
  [[-.649,-.457],[-.310,-.820],[.267,-.834],[.463,-.511],[.037,-.334],[-.311,-.279]],
  [[.057,-.310],[.483,-.496],[.747,-.654],[.867,-.154],[.679,.060],[.405,.030]],
  [[-.320,-.261],[.029,-.316],[.394,.041],[.214,.395],[-.235,.371],[-.508,.069]],
  [[-.880,.185],[-.828,-.324],[-.659,-.445],[-.346,-.257],[-.524,.076],[-.594,.346]],
  [[-.594,.367],[-.502,.096],[-.242,.392],[-.165,.859],[-.649,.637],[-.852,.227]],
  [[-.224,.393],[.236,.408],[.479,.806],[-.141,.866]],
  [[.411,.055],[.690,.073],[.823,.367],[.491,.787],[.250,.401]],
 ];
 for(let i=0;i<tileRegions.length;i++){
   const original=tileRegions[i];const mx=original.reduce((t,a)=>t+a[0],0)/original.length,mz=original.reduce((t,a)=>t+a[1],0)/original.length;
   const pol=original.map(([x,z])=>[x*.972+mx*.028,z*.972+mz*.028]);
   const tile=profile('Individually cut frosty deck slab',pol.map(([x,z])=>[x,-z]),.046,.012,mat(i===2?'#99D7FA':['#82CAFB','#77BDF1','#90D4FD'][i%3],.50,.035),0,2.490+((i*7)%4)*.004,0,g);
   tile.rotation.x=-Math.PI/2;
   const tm=tile.material;
   tm.onBeforeCompile=shader=>{
     shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 frostUV;').replace('#include <begin_vertex>','#include <begin_vertex>\nfrostUV=position;');
     shader.fragmentShader=shader.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 frostUV;').replace('#include <color_fragment>',`#include <color_fragment>
float ripple=sin(frostUV.x*22.0+3.0*sin(frostUV.y*3.5))*sin(frostUV.y*18.0-frostUV.x*12.0);
diffuseColor.rgb*=.959+.049*ripple; diffuseColor.rgb+=vec3(.014,.027,.043)*exp(-1.86*(frostUV.x*frostUV.x+frostUV.y*frostUV.y));`);
   };
   tm.customProgramCacheKey=()=> 'wizard-13-frost';

 }
 const actorAnchor=new T.Group();actorAnchor.name='Optional Wizard Figure Anchor';actorAnchor.position.y=2.552;g.add(actorAnchor);
 const tower=new T.Group();tower.name='Narrow tower rising above the rock';tower.scale.set(.885,1,.885);
 const children=g.children.slice(firstTowerChild);g.add(tower);for(const node of children)tower.add(node);
 g.wizardAnchor=actorAnchor;
 return g;
}
