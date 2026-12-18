// Native three.js stylized game prop. This models the posed art, not a working mechanism.
export const scattershot2Spec=Object.freeze({id:'scattershot-2',level:2,townHall:13,footprint:[3,3],front:'+Z',origin:[0,0,0]});
export function createScattershot2(T,{detail=true}={}){
 const root=new T.Group();root.name='Scattershot · Level 2';root.userData={...scattershot2Spec};
 const mats=new Map();
 const M=(c,r=.73,m=0)=>{let k=[c,r,m].join('/');if(!mats.has(k))mats.set(k,new T.MeshStandardMaterial({color:c,roughness:r,metalness:m}));return mats.get(k);};
 const unit=new T.BoxGeometry(),hex=new T.SphereGeometry(.080,10,6);
 const add=(n,geo,mat,p,x=0,y=0,z=0)=>{const m=new T.Mesh(geo,mat);m.name=n;m.position.set(x,y,z);p.add(m);m.castShadow=true;m.receiveShadow=true;return m;};
 function box(n,w,h,d,x,y,z,c,p=root){const o=add(n,unit,M(c),p,x,y,z);o.scale.set(w,h,d);return o}
 const oct=(w,h,c)=>[[-w/2+c,-h/2],[w/2-c,-h/2],[w/2,-h/2+c],[w/2,h/2-c],[w/2-c,h/2],[-w/2+c,h/2],[-w/2,h/2-c],[-w/2,-h/2+c]];
 function shape(n,pts,d,b,c,p,x,y,z){
  const s=new T.Shape(pts.map(q=>new T.Vector2(...q)));
  return add(n,new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:b>0,bevelSize:b,bevelThickness:b,bevelSegments:1,steps:1}),M(c),p,x,y,z);
 }
 function slab(n,w,d,h,b,c,p,x,y,z){
  const o=shape(n,oct(w,d,Math.min(w,d)*.20),h,b,c,p,x,y,z);o.rotation.x=-Math.PI/2;return o;
 }
 const cy=(n,r1,r0,h,c,p,x,y,z,N=12)=>add(n,new T.CylinderGeometry(r1,r0,h,N),M(c),p,x,y,z);
 const ice='#8EC9EE',icep='#ADDFF8',slate='#676970',iron='#3D4047',blue='#1E7585',light='#299AAD',gold='#CE9B41';
 function patina(m,amount,vertical){
   m.onBeforeCompile=shader=>{
     shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vWear;').replace('#include <begin_vertex>','#include <begin_vertex>\nvWear=position;');
     shader.fragmentShader=shader.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 vWear;
float shV(vec3 x) {return fract(sin(dot(x,vec3(13.107,61.1,103.69)))*17037.5);}
float shG(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(mix(shV(i),shV(i+vec3(1,0,0)),f.x),mix(shV(i+vec3(0,1,0)),shV(i+vec3(1,1,0)),f.x),f.y),mix(mix(shV(i+vec3(0,0,1)),shV(i+vec3(1,0,1)),f.x),mix(shV(i+vec3(0,1,1)),shV(i+vec3(1,1,1)),f.x),f.y),f.z);}
`).replace('#include <color_fragment>',`#include <color_fragment>
float wear=0.70*shG(vWear*vec3(29.0,${vertical?'7.0':'18.0'},25.0))+0.30*shG(vWear*81.0);
diffuseColor.rgb*=1.0+${amount.toFixed(2)}*(wear-.38);`);
   };
   m.customProgramCacheKey=()=>`scatter-2-${amount}-${vertical}`;
 };
 patina(M(ice),.49,true);patina(M(icep),.39,true);patina(M(slate),.35,false);patina(M('#6C6D74'),.39,false);
 const angle0=.454;
 cy('Dark floating collar under turntable',1.014,1.063,.356,'#36454B',root,0,.324,0,12);
 cy('Turquoise armor drum',1.022,1.036,.272,blue,root,0,.490,0,12);
 cy('Narrow orbit of inset yellow trim',1.036,1.037,.062,'#AF833A',root,0,.400,0,12);
 cy('Plate under swivel',.913,.943,.145,iron,root,0,.700,0,12);
 for(let i=0;i<4;i++){
   const q=new T.Group();q.rotation.y=angle0+i*Math.PI/2;root.add(q);
   const foot=new T.Group();foot.position.z=1.126;q.add(foot);
   cy('Lower icy splayed gate foot',.282,.334,.405,ice,foot,0,.205,0,8).rotation.y=Math.PI/8;
   cy('Broad graphite girdle over ice',.296,.310,.362,slate,foot,0,.516,0,8).rotation.y=Math.PI/8;
   cy('Pale ice rising through graphite clamps',.244,.298,.340,icep,foot,0,.792,0,8).rotation.y=Math.PI/8;
   slab('Raised dark pin over each ice buttress',.321,.244,.081,.024,iron,foot,0,.973,-.017).rotation.z=.075;
   const stud=shape('Square-headed gold edge stud',oct(.146,.146,.025),.042,.012,gold,foot,0,.544,.294);stud.rotation.z=Math.PI*.25;
   if(detail)for(const [x,h,d] of [[-.086,.23,.222],[.078,.29,.210],[.165,.19,.148]])box('Pale icy vertical seam',.012,h,.013,x,.808,d,'#B0DDF2',foot);
 }
 for(let i=0;i<4;i++){
   const p=new T.Group();p.rotation.y=i*Math.PI/2-.331;root.add(p);
   shape('Sloped broad graphite drum armor',[[-.345,.197],[.336,.221],[.321,.653],[.242,.746],[-.240,.729],[-.339,.671]],.166,.039,slate,p,0,0,.868);
   const pin=add('Gold thumb plug at turntable',hex,M(gold,.55,.1),p,.338,.773,.733);pin.scale.set(1.06,.59,1.10);
 }
 const swivel=new T.Group();swivel.name='Scattershot_Yaw';swivel.position.y=.864;swivel.rotation.y=Math.PI-.22;root.add(swivel);
 cy('Black yaw shoulder',.467,.566,.143,'#282E36',swivel,0,.032,0,16);
 cy('Rounded gray yaw plate',.481,.491,.112,'#4D555D',swivel,0,.157,0,16);
 const pedestal=cy('Ice-blue central strut below the display prop',.248,.318,.331,'#6E96B2',swivel,0,.432,.094,8);
 pedestal.rotation.x=-.116;
 const hinge=cy('Dark outer swivel at yoke shoulder',.278,.299,.121,'#333E48',swivel,0,.629,.021,12);
 hinge.rotation.z=Math.PI/2;
 const crest=new T.Group();crest.name='Scattershot_DisplayArm';crest.position.y=.758;crest.rotation.x=-.082;swivel.add(crest);
 for(const x of [-.594,.594]){
   const arm=shape('Heavy graphite yoke cheek',[[-.752,-.111],[-.678,-.197],[.350,-.161],[.521,-.025],[.529,.205],[.397,.309],[-.557,.262],[-.721,.128]],.297,.078,'#6C6D74',crest,x+.148,0,0);
   arm.rotation.y=-Math.PI/2;
   for(const z of [-.483,.275]){const pin=cy('Gold yoke discs',.119,.126,.066,gold,crest,x+Math.sign(x)*.272,.077,z,12);pin.rotation.z=Math.PI/2;}
 }
 slab('Deep teal timber rising through graphite yoke',.850,1.184,.235,.04,blue,crest,0,.080,-.105);
 for(let i=0;i<5;i++)slab('Turquoise top plank seam',.106,.965,.024,.007,[light,'#237E91','#258C9E'][i%3],crest,-.251+i*.125,.332,-.118);
 const cup=new T.Group();cup.name='Rope-bound stone scoop';cup.position.set(-.228,-.296,.854);cup.scale.set(.94,.97,.92);crest.add(cup);
 const R=.578;
 const profile=[[0,0],[.366,0],[.458,.079],[.538,.198],[.561,.302],[.523,.394],[.454,.394],[.456,.284],[.401,.219],[.340,.183],[0,.183]];
 add('Hollow lantern-teal scoop',new T.LatheGeometry(profile.map(q=>new T.Vector2(...q)),detail?30:16),M(blue,.61),cup);
 const band=add('Brighter rounded scoop lip',new T.TorusGeometry(.488,.063,9,24),M('#2E99A8',.60),cup,0,.386,0);band.rotation.x=Math.PI/2;
 for(const x of [-1,1]){const riv=add('Side of scoop gold plug',hex,M(gold,.55,.11),cup,.495*x,.287,.195);riv.scale.set(.66,1,1);}
 const load=new T.Group();load.name='RopeBundle';load.position.set(.021,.506,.011);cup.add(load);
 const stone=add('Faceted warm bundled stone',new T.DodecahedronGeometry(.370,0),M('#BEB2A0',.91),load);stone.scale.set(1.065,.876,1.025);
 for(const az of [.19,1.19,2.19]){
  const pts=Array.from({length:32},(_,j)=>{const t=j/32*2*Math.PI,k=.365+.011*Math.sin(j*.82+az);
    return new T.Vector3(Math.cos(t)*k*Math.cos(az),Math.sin(t)*k*.994,Math.cos(t)*k*Math.sin(az));});
  add('Irregular golden-fiber strand over stone',new T.TubeGeometry(new T.CatmullRomCurve3(pts,true),detail?45:24,.031,7,true),M('#C3A56B',.94),load);
 }
 if(detail)for(const [x,y,z] of [[-.143,.312,.167],[.211,.138,.247],[.059,.420,.074]]){
  const knot=add('Coiled rope knot',new T.TorusGeometry(.056,.013,6,12),M('#A78846'),load,x,y,z);knot.rotation.x=.39;knot.rotation.z=.48;
 }
 root.setLoaded=show=>{load.visible=!!show;};
 root.setYaw=radians=>{swivel.rotation.y=Math.PI-.22+radians;};
 return root;
}
