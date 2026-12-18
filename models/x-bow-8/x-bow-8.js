// Original stylized poses of the X-Bow Level 8 game asset. Nonfunctional display prop.
export const xBow8Spec=Object.freeze({id:'x-bow-8',level:8,townHall:13,footprint:[3,3],front:'+Z',origin:[0,0,0]});
export function createXBow8(T,{mode='ground',detail=true}={}){
 const g=new T.Group();g.name='X-Bow · Level 8';g.userData={...xBow8Spec};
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
 const charcoal='#34333F',slate='#504C65',plum='#573459',ice='#93D5FA',leaf='#4D7776',
 teal='#267A8A',gold='#D6A337',glint='#F5C24B',bronze='#9B762D';
 const cyl=(n,rt,rb,h,x,y,z,c,p=g,N=14)=>add(n,new T.CylinderGeometry(rt,rb,h,N),typeof c==='string'?mat(c):c,p,x,y,z);
 const crown=new T.Group();crown.name='Foundation and turquoise deck';g.add(crown);
 slab('Small dark central base',1.773,1.773,.159,0,.014,0,.013,charcoal,crown);
 cyl('Purple ring around the timber deck',.845,.868,.211,0,.238,0,plum,crown);
 cyl('Deep teal circular deck',.799,.825,.120,0,.388,0,teal,crown);
 for(let j=-3;j<=3;j++){
   const x=j*.209;
   const depth=Math.sqrt(Math.max(0,.760**2-x*x))*2;
   slab('Individual worn teal deck board',.194,depth,.040,x,.453,.006,.013,['#278B9C','#247F91','#2C8B9E'][(j+3)%3],crown);
 }
 for(let i=0;i<4;i++){
   const p=new T.Group();p.rotation.y=i*Math.PI/2-Math.PI/4;crown.add(p);
   const foot=new T.Group();foot.position.z=.950;p.add(foot);
   loft('Splayed dark purple foundation foot',[[.006,oct(.738,.872,.115)],[.168,oct(.766,.902,.135)],[.329,oct(.613,.737,.113)],[.417,oct(.566,.652,.109)]],
     [charcoal,'#434354',slate,'#625871'],foot);
   loft('Icy cyan inset on the upper face',[[.393,oct(.545,.621,.102)],[.428,oct(.572,.649,.108)],[.480,oct(.495,.548,.094)]],
     ['#75B7E7','#8BD1F8',ice],foot);
   for(const x of [-.226,.226]){
      const tip=profile('Graphite facets with green tetra mark',[[ -.077,-.093],[.090,-.091],[.102,.018],[.011,.106],[-.071,.061]],.061,.013,'#2F3B44',x,.168,.388,foot);
      tip.rotation.y=x*.43;
      const small=profile('Mint triangle inset',[[-.037,-.027],[.043,-.025],[.014,.044]],.014,.003,leaf,x,.196,.456,foot);small.rotation.y=x*.43;
   }
 }
 // Broad segmented gold frame around a low board deck.
 for(let i=0;i<8;i++){
   const p=new T.Group();p.rotation.y=i*Math.PI/4-Math.PI/4;g.add(p);
   slab('Curving gold deck ring segment',.565,.160,.082,0,.488,.708,.025,i%2===0?gold:glint,p);
   if(i%2===1){
     const clip=profile('Wide gold flank reinforcement',[[-.124,.317],[.129,.317],[.141,.539],[.087,.589],[-.133,.555]],.121,.018,gold,0,-.031,.822,p);clip.rotation.x=-.41;
     const end = profile('Second slanted gold step at the ring flank',[
     [-.120,.007],[.118,.006],[.139,.211],[-.105,.252]
   ],.174,.027,'#B3812C',0,.157,.971,p);
   end.rotation.x=-.275;
   }else slab('Near visible gold tang overlapping ice',.175,.296,.089,0,.478,.821,.025,glint,p);
 }
 cyl('Dark yaw seat',.418,.504,.152,0,.563,0,'#373D45',g);
 cyl('Purple swivel collar above blue deck',.376,.383,.139,0,.665,0,plum,g);
 const stand=new T.Group();stand.name='Decorative pitch support';g.add(stand);
 loft('Sloped dark gray display support',[[.614,oct(.454,.416,.068)],[.816,oct(.384,.374,.067)],[1.085,oct(.329,.331,.052)]],['#4A4A51','#3E414A','#4C4B52'],stand);
 for(const side of [-1,1]){
   const hub=cyl('Octagonal gold shoulder pivot',.148,.154,.061,side*.179,1.020,.003,gold,stand,8);hub.rotation.z=Math.PI/2;
   for(let j=0;j<3;j++){
     const plate=slab('Dark bevel teeth alongside the support',.156,.147,.078,side*.138,.663+j*.106,.298+j*.027,.019,'#45474F',stand);
     plate.rotateZ(side*.24);
   }
 }
 const head=new T.Group();head.name='X-Bow_Display';head.position.set(0,1.188,.038);head.rotation.y=.324;g.add(head);
 // Slender visually separated dark channels and a golden split bracket.
 for(const x of [-.158,.158])slab('Long gray display rail',.226,1.278,.135,x,.022,.019,.026,'#575762',head);
 slab('Black inset between the gray rails',.090,1.350,.038,0,.151,.034,.008,'#30313B',head);
 for(const x of [-.270,.270]){
   const f=new T.Group();f.position.set(x,0,.490);f.rotation.y=Math.sign(x)*.15;f.rotation.x=-.174;f.scale.y=.87;head.add(f);
   profile('Chunky hex-edged gold bracket at front',[[ -.181,-.247],[.150,-.272],[.157,.234],[.095,.306],[-.162,.274],[-.190,.063]],
      .183,.032,gold,0,0,0,f);
   slab('Bright broad top of gold bracket',.328,.279,.069,0,.291,.081,.022,glint,f);
   profile('Dark inset at base of gold bracket',oct(.115,.131,.027),.020,.007,'#353943',0,-.068,.224,f);
   profile('Green beveled mark inside bracket',[[ -.042,-.033],[.042,-.030],[.014,.046]],.013,.003,leaf,0,-.063,.249,f);
 }
 slab('Thin dark ground-facing connector',.303,.276,.139,0,-.072,.714,.020,'#393B44',head);
 // Bright rear magazine is an open gold shell around a small magenta insert.
 const bin=new T.Group();bin.position.set(0,.284,-.609);head.add(bin);
 slab('Gold magazine lower floor',.392,.491,.087,0,0,0,.019,bronze,bin);
 for(const x of [-.191,.191])slab('Gold side plate of open magazine',.071,.505,.244,x,.051,0,.021,gold,bin);
 for(const z of [-.234,.236])slab('Gold front/back wall of open magazine',.321,.070,.242,0,.050,z,.019,z<0?gold:glint,bin);
 for(const x of [-.205,.205])for(const z of [-.219,.218]){
   const p=slab('Dark rectangular magazine corner column',.077,.086,.261,x,.030,z,.013,'#53515E',bin);
   const cap=cyl('Small metallic cap on top of magazine corner',.055,.054,.037,x,.302,z,'#B0A89C',bin,8);cap.rotation.x=Math.PI/2;
 }
 const gem=cyl('Magenta Elixir insert visible in open bin',.079,.087,.384,0,.142,-.012,mat('#A141A7',.57,0,.17),bin,10);gem.rotation.x=Math.PI/2;
 // The curved crosspiece and gold ends are decorative shells only.
 for(const s of [-1,1]){
   const a=[
    [s*.118,.496],[s*.380,.477],[s*.616,.369],[s*.807,.192],[s*.929,-.024],[s*.949,-.207],
    [s*.849,-.252],[s*.782,-.064],[s*.691,.089],[s*.542,.224],[s*.344,.324],[s*.137,.346]
   ];
   const limb=profile('Broad arcing graphite crosspiece',a,.123,.026,'#555763',0,.144,.011,head);
   limb.rotation.x=-Math.PI/2;
   const cap=slab('Wide ornamental golden end',.250,.226,.135,s*.904,.232,.221,.031,gold,head);cap.rotateZ(s*.298);
   for(let j=0;j<3;j++)slab('Raised rib in gold end cap',.038,.198,.051,s*(.833+j*.067),.359,.231,.009,glint,head);
   const cord=new T.CatmullRomCurve3([new T.Vector3(s*.901,.297,.206),new T.Vector3(s*.585,.322,-.098),new T.Vector3(s*.089,.288,-.485)]);
   add('Static tan cord on decorative yoke',new T.TubeGeometry(cord,detail?20:10,.022,7,false),mat('#BC9C5C',.92),head);
   if(detail)for(let j=0;j<8;j++){
      const pt=cord.getPoint((j+1)/10),torus=add('Fine raised fibers on display cord',new T.TorusGeometry(.024,.005,4,8),mat('#D7B677'),head,pt.x,pt.y,pt.z);
      torus.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),cord.getTangent((j+1)/10).normalize());
   }
 }
 g.setMode=v=>{if(v!=='ground'&&v!=='air')throw new RangeError('Expected ground or air');head.rotation.x=v==='ground'?.290:-.068;g.userData.mode=v;};
 g.setMode(mode);
 return g;
}
