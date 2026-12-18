// Original procedural B.O.B.’s Hut. Reference art belongs only to the separate viewer.
export const bobHutSpec=Object.freeze({id:'bob-hut',level:1,footprint:[2,2],front:'+Z',origin:[0,0,0],optional:true});
export function createBobHut(T){
 const root=new T.Group();root.name='B.O.B.’s Hut';root.userData={...bobHutSpec};
 const cache=new Map(),boxGeo=new T.BoxGeometry(1,1,1);
 const mat=(color,roughness=.8,metalness=0)=>{
   const k=[color,roughness,metalness].join(':');if(!cache.has(k))cache.set(k,new T.MeshStandardMaterial({color,roughness,metalness}));return cache.get(k);
 };
 const mesh=(name,geo,m,p,x,y,z)=>{
  const o=new T.Mesh(geo,m);o.name=name;p.add(o);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;return o;
 };
 const box=(n,w,h,d,x,y,z,c,p=root)=>{const o=mesh(n,boxGeo,mat(c),p,x,y,z);o.scale.set(w,h,d);return o};
 const oct=(w,h,r)=>[[-w/2+r,-h/2],[w/2-r,-h/2],[w/2,-h/2+r],[w/2,h/2-r],[w/2-r,h/2],[-w/2+r,h/2],[-w/2,h/2-r],[-w/2,-h/2+r]];
 const extr=(n,points,d,b,col,p,x,y,z)=>{
   const shape=new T.Shape(points.map(a=>new T.Vector2(...a)));
   return mesh(n,new T.ExtrudeGeometry(shape,{depth:d,bevelEnabled:b>0,bevelThickness:b,bevelSize:b,bevelSegments:1,steps:1}),mat(col),p,x,y,z);
 };
 const deck=(n,w,d,c,depth,b,x,y,z,col,p=root)=>{
   const t=extr(n,oct(w,d,c),depth,b,col,p,x,y,z);t.rotation.x=-Math.PI/2;return t;
 };
 const wood=new T.Group();wood.position.set(.061,0,-.217);wood.scale.set(.865,1.035,.901);root.add(wood);
 deck('Chunky purple-gray stone plinth',1.329,1.171,.106,.221,.036,0,.036,0,'#65667C',wood);
 for(const x of [-.459,0,.459]){
   for(const z of [-.484,.489]){
     const bevel=extr('Purple-gray individual splayed stone',[
       [-.221,.010],[.210,.006],[.196,.060],[.175,.224],[.117,.276],[-.151,.277],[-.191,.180]
     ],.159,.005,x>0?'#6D6E84':'#77778E',wood,x,.006,z);
     bevel.rotation.y=z<0?.039:0;
   }
 }
 for(const z of [-.344,-.010,.319]){
   const block=extr('Chamfered broken edge of side plinth',[
     [-.138,.013],[.137,.012],[.164,.060],[.111,.257],[-.112,.277],[-.162,.083]
   ],.16,.006,'#72748A',wood,-.521,.006,z);
   block.rotation.y=-Math.PI/2;
 }
 deck('Inky spacer under cabin',1.341,1.166,.080,.051,.018,0,.305,0,'#302D32',wood);
 // Separated blocks and bevel catches around the plinth, including the visible corner.
 for(const x of [-.46,0,.46])for(const z of [-.49,.49]){
  const c=z<0?'#5A5C72':'#74758A';
  deck('Individual bevel at stone edge',.432,.180,.031,.145,.015,x,.079,z,c,wood);
 }
 for(const x of [-.474,.474])for(const z of [-.438,.429]){
  const p=extr('Warm chamfered corner timber',oct(.196,.764,.024),.178,.010,x<0?'#A47B43':'#926638',wood,x,.753,z-.09);
  p.rotation.z=x<0?.023:-.023;
  for(const [xx,hh] of [[-.049,.34],[.021,.42],[.053,.19]])box('Subtle timber grain',.013,hh,.006,xx,.15,.187,'#926936',p);
 }
 const darkwood=['#7E5533','#95673D','#81583A','#8E613B'];
 for(let i=0;i<4;i++){
  const k=-.359+i*.239;
  box('Back cabin plank',.235,.693,.057,k,.741,-.445,darkwood[i],wood);
  box('Far wall plank',.054,.693,.233,.473,.741,k,darkwood[(i+2)%4],wood);
 }
 const slate='#74788D';
 box('Slate under copper inset',.089,.258,.610,-.465,.482,-.019,slate,wood);
 box('Slate top rail',.091,.112,.614,-.466,1.031,-.019,slate,wood);
 for(const z of [-.297,.267])box('Slate inset jamb',.088,.514,.081,-.462,.771,z,slate,wood);
 box('Copper painted recess',.030,.303,.513,-.422,.789,-.012,'#8F4937',wood);
 box('Recessed copper door back',.728,.609,.039,0,.771,.168,'#5B3126',wood);
 box('Dark door floor',.700,.043,.401,0,.361,.265,'#54372C',wood);
 box('Upper beam above open entry',.920,.095,.090,0,1.052,.452,'#5D4738',wood);

 const roof=new T.Group();roof.position.set(0,1.183,.01);roof.rotation.z=-.035;roof.rotation.x=.106;wood.add(roof);
 const boardColors=['#40383B','#433B3E','#474043','#453C40','#443C3C'];
 for(let i=0;i<5;i++){
  const a=deck('Broad dark roof plank',.272,1.325+(i%2)*.022,.039,.083,.015,-.550+i*.275,0,((i%3)-1)*.018,boardColors[i],roof);
  a.rotation.z=-.013+i*.003;
  for(const [j,w] of [[0,.30],[1,.32]])box('Fine grooves along roof boards',.012,.006,w,-.594+i*.275+(j*.085),.102,-.224+j*.445,'#312A30',roof);
 }
 const antenna=new T.Group();antenna.position.set(.045,.126,-.136);antenna.scale.y=1.115;roof.add(antenna);
 const cyl=(n,rt,rb,h,y,c,N=16,r=.55,mt=.11)=>mesh(n,new T.CylinderGeometry(rt,rb,h,N),mat(c,r,mt),antenna,0,y,0);
 cyl('Lower gold collar dark edge',.273,.253,.055,.034,'#A77725',10);
 cyl('Broad golden antenna flange',.265,.284,.068,.083,'#DAA339',10);
 cyl('Gold beveled flange crown',.230,.265,.033,.132,'#F4C553',10);
 cyl('Blue antenna bottom collar',.134,.152,.054,.163,'#687FB6');
 cyl('Blue central antenna spindle',.063,.076,.359,.346,'#4B5F96');
 const points=[];
 for(let i=0;i<=88;i++){const f=i/88;const ang=f*6.7*Math.PI;const radius=.114-.048*f;points.push(new T.Vector3(Math.cos(ang)*radius,.183+f*.324,Math.sin(ang)*radius));}
 mesh('Continuous blue antenna spring',new T.TubeGeometry(new T.CatmullRomCurve3(points),72,.021,7,false),mat('#6E8DCE',.50,.13),antenna,0,0,0);
 cyl('Antenna gold knob neck',.044,.057,.053,.515,'#C39534',12);
 mesh('Golden antenna finial',new T.SphereGeometry(.082,14,10),mat('#EAB849',.43,.18),antenna,0,.578,0);

 const ramp=new T.Group();ramp.position.set(.053,.228,.637);ramp.rotation.x=.675;root.add(ramp);
 const rampColors=['#B87834','#C28A45','#C68C48','#C8914F'];
 for(let i=0;i<4;i++){
  const z=-.274+i*.184;
  deck('Riveted amber ramp plank',.735,.172,.018,.039,.008,0,.007,z,rampColors[i],ramp);
  for(const x of [-.248,.248]){
    const rivet=mesh('Rounded cool steel bolt cap',new T.SphereGeometry(.043,10,6),mat('#AEB8C5',.53,.17),ramp,x,.056,z);
    rivet.scale.y=.53;
  }
  box('Edge grain on a ramp plank',.557,.003,.010,.020,.057,z+.052,'#AD7A41',ramp);
 }
 return root;
}
