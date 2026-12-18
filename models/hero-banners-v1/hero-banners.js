// War Base Lab / Original geometry. One tile is one world unit, Y up, center at y=0.
// Board-aligned pad; flag faces the diagonal between -X and +Z.
// Four defensive placements at TH13; state is not a building level.
export const HERO_BANNER=Object.freeze({id:'hero-banner',townHall:13,maxPlaced:4,level:null,footprint:Object.freeze([2,2]),front:'diagonal (-X,+Z)',frontYaw:-Math.PI/4});
export const BANNER_STATES=Object.freeze({
  empty:'Empty',
  'barbarian-king':'Barbarian King',
  'archer-queen':'Archer Queen',
  'minion-prince':'Minion Prince',
  'grand-warden':'Grand Warden',
  'royal-champion':'Royal Champion',
});
const cache=new WeakMap(), PI=Math.PI;
const rough={stone:[.93,.025],wood:[.82,.02],iron:[.67,.13],cloth:[.98,0],crest:[.65,.06],crystal:[.68,.14]};
const colors={
 empty:null,'barbarian-king':['#d82b55','#ed6680','#fdb62a','#a05b12'],
 'archer-queen':['#64840e','#c3d85f','#ffc13c','#a66814'],
 'minion-prince':['#565592','#a3aee5','#ffbe34','#97631c'],
 'grand-warden':['#ae2ef7','#e382f0','#ffbe29','#986324'],
 'royal-champion':['#206bfd','#91bbff','#ffc02c','#96631a'],
};
function bank(T) {
 let b=cache.get(T);
 if(!b){
  b={materials:Object.fromEntries(Object.entries(rough).map(([name,[roughness,metalness]])=>{
   const m=new T.MeshStandardMaterial({roughness,metalness,vertexColors:true});
   m.name='hero-banner/'+name;
   const style={
    stone:`vec3 p=q*vec3(21.,28.,21.); float n=hbNoise(p)*.67+hbNoise(p*2.91)*.33;
      float dab=hbNoise(p*vec3(.37,.52,.37)); return .73+.22*n+.22*dab+.16*smoothstep(.61,.84,dab);`,
    wood:`vec3 p=q*vec3(52.,3.6,38.); float band=hbNoise(p*.66+vec3(hbNoise(q*8.)*1.4,0.,0.));
      float fine=hbNoise(p*.91)*(.95-smoothstep(.10,.78,length(fwidth(p))));
      float sap=hbNoise(q*vec3(10.,6.,9.)); return .78+.21*band+.11*fine+.12*sap;`,
    iron:`vec3 p=q*vec3(42.,38.,36.);
      float localTint=hbNoise(p*.29); return .85+.16*localTint+.12*hbNoise(p*.85)+.12*smoothstep(.53,.9,localTint);`,
    cloth:`vec3 p=q*vec3(180.,220.,48.);
      float weave=hbNoise(p) *(1.-smoothstep(.21,1.,length(fwidth(p))));
      return .964+.027*weave+.052*hbNoise(q*vec3(29.,24.,14.));`,
    crest:`float a=hbNoise(q*vec3(44.,42.,31.));return .955+.084*a;`,
    crystal:`float a=hbNoise(q*vec3(27.,21.,27.));return .87+.247*a;`,
   }[name];
   m.customProgramCacheKey=()=> 'wbl-banner-paint-v1/'+name;
   m.onBeforeCompile=shader=>{
    shader.vertexShader='attribute vec3 paintPosition; varying vec3 vHBP;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvHBP=paintPosition;');
    shader.fragmentShader=`varying vec3 vHBP;
     float hbHash(vec3 p){return fract(sin(dot(p,vec3(17.93,63.78,25.39)))*43758.54);}
     float hbNoise(vec3 p){vec3 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
       return mix(mix(mix(hbHash(i),hbHash(i+vec3(1,0,0)),f.x),mix(hbHash(i+vec3(0,1,0)),hbHash(i+vec3(1,1,0)),f.x),f.y),
                  mix(mix(hbHash(i+vec3(0,0,1)),hbHash(i+vec3(1,0,1)),f.x),mix(hbHash(i+vec3(0,1,1)),hbHash(i+vec3(1,1,1)),f.x),f.y),f.z);}
     float hbPaint(vec3 q){${style}}\n`+shader.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.rgb *= hbPaint(vHBP);');
   };
   return [name,m];
  })),models:new Map()};
  cache.set(T,b);
 }
 return b;
}
function combine(T,parts,grounded=false){
 const cp=parts.reduce((s,{g})=>s+g.attributes.position.count,0);
 const ci=parts.reduce((s,{g})=>s+(g.index?.count??g.attributes.position.count),0);
 const vertices=new Float32Array(cp*3), normals=new Float32Array(cp*3), colors=new Float32Array(cp*3), paint=new Float32Array(cp*3),indices=cp>65535?new Uint32Array(ci):new Uint16Array(ci);
 let vo=0,io=0;const v=new T.Vector3(),n=new T.Vector3(),normalMatrix=new T.Matrix3();
 for(const {g,matrix} of parts){
  const p=g.attributes.position,no=g.attributes.normal,co=g.attributes.color,paintPosition=g.attributes.paintPosition,ind=g.index;
  normalMatrix.getNormalMatrix(matrix);
  let min=0;
  if(grounded)for(let i=0;i<p.count;i++)min=Math.min(min,v.fromBufferAttribute(p,i).applyMatrix4(matrix).y);
  for(let i=0;i<p.count;i++) {
   v.fromBufferAttribute(p,i).applyMatrix4(matrix);
   if(min<0&&v.y<.155)v.y=.155*(v.y-min)/(.155-min);
   v.toArray(vertices,(vo+i)*3);
   n.fromBufferAttribute(no,i).applyMatrix3(normalMatrix).normalize().toArray(normals,(vo+i)*3);
   if(paintPosition)v.fromBufferAttribute(paintPosition,i).toArray(paint,(vo+i)*3);else v.toArray(paint,(vo+i)*3);
   colors[(vo+i)*3]=co.getX(i);colors[(vo+i)*3+1]=co.getY(i);colors[(vo+i)*3+2]=co.getZ(i);
  }
  const indexCount=ind?.count??p.count;
  for(let i=0;i<indexCount;i++)indices[io+i]=vo+(ind?ind.getX(i):i);
  vo+=p.count;io+=indexCount;
 }
 const g=new T.BufferGeometry();
 g.setIndex(new T.BufferAttribute(indices,1));
 g.setAttribute('position',new T.BufferAttribute(vertices,3));g.setAttribute('normal',new T.BufferAttribute(normals,3));g.setAttribute('color',new T.BufferAttribute(colors,3));g.setAttribute('paintPosition',new T.BufferAttribute(paint,3));
 g.computeBoundingBox();g.computeBoundingSphere();return g;
}
const clamp=(v,a,b)=>Math.max(a,Math.min(v,b)), lerp=(a,b,t)=>a+(b-a)*t;
function build(T,state,detail) {
 const groups=new Map(), matrix=()=>new T.Matrix4();
 let seed=1861;
 const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 function emit(g,kind,tone,mat=matrix(),variation=0){
  if(!g.attributes.normal)g.computeVertexNormals();
  const pos=g.attributes.position,colors=new Float32Array(pos.count*3),col=new T.Color();
  for(let i=0;i<pos.count;i++){
   const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i);
   if(typeof tone==='function')tone(col,x,y,z,i);else col.set(tone);
   const wobble=.43*Math.sin(16*x+11*y-19*z)+.28*Math.cos(31*x+17*y+14*z)+.29*Math.sin(52*x-22*y+15*z);
   col.multiplyScalar(1+variation*wobble).toArray(colors,3*i);
  }
  g.setAttribute('color',new T.BufferAttribute(colors,3));
  if(!groups.has(kind))groups.set(kind,[]);
  groups.get(kind).push({g,matrix:mat});return g;
 }
 const tr=(x,y,z,ry=0)=>matrix().makeRotationY(ry).setPosition(x,y,z);
 const sceneAngle=PI/4;
 const local=(u,y,w,a=sceneAngle)=>[u*Math.cos(a)+w*Math.sin(a),y,-u*Math.sin(a)+w*Math.cos(a)];
 function ringRaw(loop, heights, opts={}) {
  const center=opts.center??[0,0],n=loop.length,positions=[],ix=[];
  heights.forEach(([y,s,j=0],r)=>loop.forEach(([x,z],i)=>{
   const d=1+j*Math.sin(3.111*i+2.471*r);
   positions.push(center[0]+x*s*d,y+(r?j*.18*Math.cos(i*2.083):0),center[1]+z*s*d);
  }));
  for(let r=0;r<heights.length-1;r++)for(let i=0;i<n;i++){
   const k=(i+1)%n,a=r*n+i,b=r*n+k,c=(r+1)*n+k,d=(r+1)*n+i;
   ix.push(a,d,b,b,d,c);
  }
  function cap(r,top){
   const off=positions.length/3;positions.push(center[0],heights[r][0],center[1]);
   for(let i=0;i<n;i++){const a=r*n+i,b=r*n+(i+1)%n;if(top)ix.push(off,b,a);else ix.push(off,a,b);}
  }
  cap(0,false);cap(heights.length-1,true);
  let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(positions,3));g.setIndex(ix);
  if(opts.flat!==false)g=g.toNonIndexed();
  g.computeVertexNormals();return g;
 }
 function tileLoop(w,d,ch=.095,j=.02) {
  const u=w/2,v=d/2,c=ch;
  return [[-u+c,-v], [u-c,-v],[u,-v+c],[u,v-c],[u-c,v],[-u+c,v],[-u,v-c],[-u,-v+c]].map(([x,z])=>[x+(rand()-.5)*j,z+(rand()-.5)*j]);
 }
 function step(w,d,ch,heights,kind,color,dy=0,angle=sceneAngle,x=0,z=0,j=.027){
  return emit(ringRaw(tileLoop(w,d,ch,j),heights),kind,color,tr(x,dy,z,angle),kind==='stone'?.12:.10);
 }
 // Small domains of worn masonry rather than a uniform bevel around the entire plinth.
 function bakedStep(w,d,ch,heights,color,{dx=0,dz=0,angle=sceneAngle,fractured=false,seeded=.026}={}){
  const loop=tileLoop(w,d,ch,seeded);
  const lo=heights[0][0],hi=heights.at(-1)[0],h=hi-lo;
  function paint(g,darker=0) {
   const normal=g.attributes.normal;
   return (c,x,y,z,i)=>{
    const ny=normal.getY(i),t=clamp((y-lo)/h,0,1);
    const left=clamp(.50-(x*Math.cos(angle)+z*Math.sin(angle))*.69,0,1);
    const light=.48+.57*Math.pow(Math.max(0,ny),.56)+.237*t+.07*Math.sin(5.9*x-2.64*z)+.06*Math.sin(11.6*x+7.7*z+.5);
    const darkSide=.225*left*left+(.11+.03*left)*Math.sin(Math.PI*(1-t)*.55)*(ny<.50?1:.15);
    c.set(color).multiplyScalar(Math.max(.24,light-darkSide-darker));
   };
  }
  function put(g,darker=0) {return emit(g,'stone',paint(g,darker),tr(dx,0,dz,angle),.146);}
  if(!fractured) return put(ringRaw(loop,heights));
  const middle=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t)];
  const pts=[];
  loop.forEach((p,i)=>{
   pts.push(p);
   if(i%2===0){const q=middle(p,loop[(i+1)%8],.38+.22*rand());pts.push(q);}
  });
  const stops=[1,4,7,10],m=pts.length;
  const core=ringRaw(loop,heights.map(([y,k,j])=>[lo+(y-lo)*.89,k*.917,j??0]));
  put(core,.31);
  for(let j=0;j<4;j++){
   const i=stops[j],e=stops[(j+1)%4]+(j===3?m:0);
   const gap=.073+rand()*.028;
   const first=middle(pts[i],pts[(i+1)%m],gap),last=middle(pts[e%m],pts[(e-1)%m],gap*.84);
   const section=[first];for(let k=i+1;k<e;k++)section.push(pts[k%m]);section.push(last);
   const ip=middle(last,[0,0],.79+rand()*.10),iq=middle(first,[0,0],.81+rand()*.11);
   section.push(ip,iq);
   const cx=section.reduce((a,p)=>a+p[0],0)/section.length,cz=section.reduce((a,p)=>a+p[1],0)/section.length;
   const g=ringRaw(section.map(([x,z])=>[x-cx,z-cz]),heights.map(([y,k,jitter],i)=>[y+(i===0&&lo===.001?0:.008*Math.sin(j*2.5+i*.3)),k,jitter??.012]),{center:[cx,cz]});
   put(g,.03+.09*rand());
  }
 }
 function stoneCrack(points,width,tone){
  const p=[],ix=[],n=points.length;
  for(let i=0;i<n;i++){
   const [x,y,z]=points[i],j=i===n-1?i-1:i+1,[a,,b]=points[j],d=Math.hypot(a-x,b-z)||1;
   const w=width*(i===n-1?.16:i===0?.80:.99);p.push(x+w*(b-z)/d,y,z-w*(a-x)/d,x-w*(b-z)/d,y,z+w*(a-x)/d);
  }
  for(let i=0;i<n-1;i++){const a=i*2,b=a+1,c=a+2,d=a+3;ix.push(a,c,b,b,c,d,a,b,c,b,d,c);}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);emit(g.toNonIndexed(),'stone',tone,matrix(),.09);
 }
 function facetedDisk(x,y,z,rings,kind,color,n=8,angle=PI/8,j=.005) {
  const loop=Array.from({length:n},(_,i)=>[Math.cos(2*PI*i/n),Math.sin(2*PI*i/n)]);
  return emit(ringRaw(loop,rings.map(([h,r])=>[h,r,j])),kind,color,tr(x,y,z,angle),kind==='stone'?.14:.07);
 }
 function roundBox(w,h,d,e,x,y,z,kind,color,a=0) {
  const c=Math.min(e,w/4,d/4,h/4),p=tileLoop(w,d,c,0);
  const q=[[0,(w-2*c)/w],[c,1],[h-c,1],[h,(w-2*c)/w]];
  // Bottom and top facet radii are kept nonzero to avoid degenerate edges.
  return emit(ringRaw(p,q),kind,color,tr(x,y-h/2,z,a),kind==='wood'?.13:.06);
 }
 function bar(a,b,rt,rb,kind,color,n) {
  const u=new T.Vector3(...a),v=new T.Vector3(...b),d=v.clone().sub(u);
  const m=matrix().compose(u.clone().addScaledVector(d,.5),new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d.clone().normalize()),new T.Vector3(1,1,1));
  return emit(new T.CylinderGeometry(rt,rb,d.length(),n??(detail?10:7),1,false),kind,color,m,kind==='wood'?.12:.06);
 }
 const board=(w,d,h,u,y,v,col,rot=sceneAngle)=>{
  const [x,yy,z]=local(u,y,v);
  return roundBox(w,h,d,.018,x,yy,z,'wood',col,rot);
 };
 // Distinct footings, not recolors of the neutral post.
 let socketTop=.36;
 if(state==='empty'){
  bakedStep(1.435,1.436,.096,[[.001,.935],[.024,.988],[.109,1],[.158,.983],[.184,.955]],'#8c988f',{dz:-.088,seeded:.037});
  bakedStep(1.212,1.216,.126,[[.167,.98],[.307,1],[.336,.966]],'#a1aea1',{dx:.017,dz:-.091,seeded:.042});
  stoneCrack([[-.439,.337,-.421],[-.323,.3375,-.317],[-.229,.338,-.250],[-.190,.338,-.226]],.013,'#46564f');
  if(detail) stoneCrack([[.665,.178,-.257],[.654,.182,-.222],[.619,.185,-.194]],.009,'#6d7e73');
  socketTop=.475;
  if(detail) for(const [x,z,w] of [[.617,.553,.061],[.098,.967,.059],[.208,.921,.040],[-.39,-.52,.048],[-.66,.43,.036]]) facetedDisk(x,.006,z,[[0,w*.77],[.017,w],[.031,w*.62]],'stone','#9aa399',5,.17,.022);
 }
 if(state==='barbarian-king'||state==='royal-champion') {
  const king=state==='barbarian-king';
  bakedStep(king?1.566:1.458,king?1.569:1.457,.105,[[.001,.962],[.024,1],[.107,1],[.142,.981]],'#8a998f',{dx:-.008,dz:.017,seeded:.047,fractured:true});
  bakedStep(king?1.351:1.287,king?1.340:1.284,.096,[[.122,1.013],[.244,1],[.278,.943]],'#9aa795',{dx:-.019,dz:-.005,seeded:.043,fractured:true});
  bakedStep(1.124,1.146,.130,[[.262,1.032],[.352,.996],[.406,.956]],king?'#9aa99e':'#9ba696',{dx:-.023,dz:king?-.044:-.014,seeded:.038,fractured:king});
  if(king) stoneCrack([[-.43,.407,-.305],[-.315,.409,-.257],[-.249,.410,-.208],[-.148,.413,-.215]],.011,'#414c43');
  if(king){
   const rails=tileLoop(1.155,1.154,.113,.014);
   rails.forEach(([u,v],i)=>{
    const [u2,v2]=rails[(i+1)%8];
    bar(local(u,.373+.008*Math.sin(i),v),local(u2,.373+.008*Math.sin(i+1),v2),.028,.028,'crest','#deb64e',7);
   });
   socketTop=.550;
   // Inert gold-hilted sculpture mounted alongside the post.
   const pv=[],pi=[],bladeSections=[[.019,.044,.020],[.075,.104,.048],[.182,.121,.068],[.615,.118,.056],[.754,.106,.043]];
   const poly=[[-1,0],[-.60,-.57],[.58,-.57],[1,-.030],[.50,.47],[-.12,.92],[-.65,.45]];
   for(const [t,w,z0] of bladeSections)for(const [u,z] of poly)pv.push(u*w-.009*sinP(t),t,z*z0+.038);
   const span=poly.length;
   for(let j=0;j<bladeSections.length-1;j++)for(let i=0;i<span;i++){
    const a=j*span+i,b=j*span+(i+1)%span,c=a+span,d=b+span;pi.push(a,c,b,b,c,d);
   }
   for(let i=1;i<span-1;i++){pi.push(0,i,i+1);const k=(bladeSections.length-1)*span;pi.push(k,k+i+1,k+i);}
   function sinP(t){return Math.sin(t*4+.4);}
   const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pv,3));geo.setIndex(pi);
   const blade=geo.toNonIndexed();blade.computeVertexNormals();
   const no=blade.attributes.normal;
   const pivot=new T.Matrix4().compose(new T.Vector3(.555,.001,.691),new T.Quaternion().setFromEuler(new T.Euler(-.34,-.27,.294)),new T.Vector3(1,1,1));
   emit(blade,'iron',(c,x,y,z,i)=>c.set(no.getZ(i)>.11?(no.getX(i)>.19?'#b9e4ff':'#6396c5'):'#497ca8')
       .multiplyScalar(.95+.13*Math.cos(y*5+x*3)),pivot,.106);
   const ap=(x,y,z)=>new T.Vector3(x,y,z).applyMatrix4(pivot).toArray();
   bar(ap(-.224,.751,.036),ap(.199,.773,.052),.073,.071,'crest',(c,x,y,z)=>c.set(x>.017?'#c59b64':'#926435'),9);
   if(detail)bar(ap(-.191,.807,.034),ap(.163,.836,.050),.014,.017,'crest','#d2a970',5);
   bar(ap(0,.777,.04),ap(0,1.011,.042),.055,.059,'wood','#986145',7);
   const pom=new T.SphereGeometry(.085,detail?9:6,detail?5:4);emit(pom,'crest','#b88e4b',tr(...ap(0,1.037,.043)),.09);
   if(detail)for(let i=0;i<3;i++)bar(ap(-.050,.825+i*.045,.069),ap(.052,.837+i*.046,.072),.009,.011,'wood','#533225',5);
   for(const [x,z,a] of [[-.83,.08,-.28],[.88,-.18,.45],[.64,.59,-.55],[-.50,.79,.12]]){
    if(Math.abs(x)>.82&&Math.abs(z)>.55)continue;
    facetedDisk(x,0,z,[[0,.050],[.019,.074],[.043,.052]],'stone','#8d9b8f',5,a,.06);
   }
   bar([.726,.228,.131],[1.026,.161,.205],.048,.037,'stone','#efe9d3',7);
   for(const [x,y,z] of [[.732,.234,.106],[.716,.228,.157],[1.033,.169,.187],[1.021,.161,.231]])emit(new T.IcosahedronGeometry(.039,0),'stone','#e2dfc6',tr(x,y,z),.09);
  } else {
   const shape=Array.from({length:8},(_,i)=>{
    const a=i*PI/4+PI/8,j=.992+.016*Math.sin(i*1.93+.2);return [Math.cos(a)*j,Math.sin(a)*j];
   });
   const h=[.379,.411,.481,.540,.565],outer=[.644,.681,.680,.665,.627],inner=[.463,.464,.467,.491,.502];
   const pos=[],ix=[];for(const rs of [outer,inner])for(let j=0;j<h.length;j++)for(const [x,z] of shape)pos.push(x*rs[j],h[j]+.006*Math.cos(x*8-z*11),z*rs[j]);
   function join(k,l,reverse=false){for(let i=0;i<8;i++){const a=k*8+i,b=k*8+(i+1)%8,c=l*8+i,d=l*8+(i+1)%8;if(reverse)ix.push(a,b,c,b,d,c);else ix.push(a,c,b,b,c,d);}}
   for(let i=0;i<4;i++){join(i,i+1);join(i+5,i+6,true);}join(4,9);join(0,5,true);
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(ix);
   const ring=g.toNonIndexed();ring.computeVertexNormals();const ng=ring.attributes.normal;
   emit(ring,'iron',(c,x,y,z,i)=>{
    const ny=ng.getY(i),toward=ng.getX(i)*x+ng.getZ(i)*z;
    c.set(toward<-.02?(x<-.13?'#354455':'#667b94'):ny>.39?'#becbe1':'#7187a7')
     .multiplyScalar(.93+.16*Math.sin(3.8*x+5*z));
   },tr(.015,0,-.022),.098);
   const deck=ringRaw(shape,[[.373,.496],[.405,.497],[.419,.481]]);
   emit(deck,'wood',(c,x,y,z)=>{
    const u=x*.833+z*.554,band=Math.floor((u+.51)*5.60),grain=.10*Math.sin(47*u+3.4*Math.sin(7*z));
    c.set(['#976748','#93593e','#a17558','#935b40','#a77956','#8e5c40'][clamp(band,0,5)]).multiplyScalar(.79+.29*Math.max(0,x)+grain);
   },tr(.014,0,-.022),.12);
   for(const sep of [-.284,-.127,.064,.231,.345]){
    const l=Math.sqrt(.472*.472-sep*sep);
    const a=[sep*.833-l*.554,.421,sep*.554+l*.833-.019],b=[sep*.833+l*.554,.421,sep*.554-l*.833-.019];
    bar(a,b,.009,.010,'wood','#40291d',5);
   }
   const stem=ringRaw(tileLoop(.426,.399,.053,.022),[[.403,1],[.471,.984],[.546,.764],[.567,.742]]);
   stem.computeVertexNormals();
   emit(stem,'iron',(c,x,y,z,i)=>c.set(stem.attributes.normal.getY(i)>.35?'#91a8c9':'#627a9b'),tr(.007,0,.000,sceneAngle),.105);
   socketTop=.565;
  }
 }
 if(state==='archer-queen') {
  step(1.63,1.63,.06,[[0,.962],[.071,1],[.150,.98]],'wood','#774431',0,sceneAngle,0,0,.02);
  for(let i=0;i<5;i++)board(.303,1.54,.045,(i-2)*.309,.143,0,['#915839','#a36547','#995b3b','#9b613e','#87523c'][i]);
  step(1.063,1.065,.045,[[.147,.976],[.206,1],[.505,1],[.534,.969]],'wood','#664329',0,sceneAngle,-.002,-.023,.016);
  // Purple saddle crosses the wooden pedestal and continues down the front and back.
  const strap=(c,x,y,z)=>c.set(y>.021?'#7652ca':z>0?'#5735a8':'#4d2a8c')
                         .multiplyScalar(1+.155*Math.sin(8*x+9*z));
  for(const side of [-1,1]){
   const [x,y,z]=local(side*.222,.523,-.007);
   roundBox(.315,.040,1.117,.013,x,y,z,'cloth',strap,sceneAngle);
   for(const end of [-1,1]){
    const [xx,yy,zz]=local(side*.222,.357,end*.536);
    roundBox(.313,.329,.060,.012,xx,yy,zz,'cloth',(c,x,y,z)=>c.set(side<0?'#5133a0':'#603ab9').multiplyScalar(.73+.42*Math.pow(clamp(y/.329,0,1),.42)),sceneAngle);
    if(detail){
     const [sx,sy,sz]=local(side*.222,.216,end*.569);
     roundBox(.281,.033,.017,.006,sx,sy,sz,'cloth',side<0?'#6347ab':'#7958ca',sceneAngle);
    }
   }
  }
  for(const high of [false,true])for(const u of [-1,1])for(const v of [-1,1]){
   const r=high?.462:.748, [x,y,z]=local(u*r,high?.469:.154,v*r);
   const plateH=high?.211:.132,g=ringRaw(tileLoop(high?.324:.297,high?.287:.277,.044,.019),[[0,.872],[.031,1],[plateH-.044,1],[plateH,.92]]);
   const no=g.attributes.normal;
   emit(g,'iron',(c,a,b,z,i)=>c.set(no.getY(i)>.59?'#aacae5':a<-.01?'#446687':'#668fb1'),tr(x,y-plateH/2,z,sceneAngle),.14);
   facetedDisk(x,y+plateH/2-.003,z,[[0,.065],[.014,.065],[.020,.051]],'iron','#426785',detail?9:6);
   facetedDisk(x+.002,y+plateH/2+.005,z,[[0,.039],[.022,.041],[.035,.030]],'iron','#9ec8ef',detail?8:6);
  }
  const center=[.694,.303,.517], norm=new T.Vector3(.56,.13,.82).normalize();
  const at=d=>new T.Vector3(...center).addScaledVector(norm,d).toArray();
  // Rear of the leaning practice disc is unseen. A plain brace seats it against the deck instead of floating.
  bar([.514,.136,.329],[.669,.291,.478],.036,.044,'wood','#654228',detail?8:6);
  for(const [rad,h,d,co] of [[.310,.064,0,'#8b2524'],[.296,.036,.048,'#ad312c'],[.255,.028,.074,'#d94c47'],[.186,.013,.094,'#fce7ad'],[.093,.014,.104,'#b73728']])
    bar(at(d-h/2),at(d+h/2),rad,rad*.974,'wood',co,detail?26:14);
  socketTop=.622;
 }
 if(state==='minion-prince'){
  const N=detail?23:14;
  const p=Array.from({length:N},(_,i)=>{
   const a=i*PI*2/N,r=.733+.047*Math.sin(3*a+.7)+.056*Math.cos(5*a+2)+.029*Math.sin(9*a);return [r*Math.cos(a)*(1-.155*Math.pow(Math.max(0,Math.sin(a)),3)),r*Math.sin(a)*1.049];
  });
  const rock=ringRaw(p,[[.001,.65],[.040,.878,.032],[.091,.994,.036],[.142,1.017,.051],[.258,1.008,.063],[.361,.853,.071],[.407,.612,.061],[.435,.42,.064],[.452,.21,.034]]);
  const no=rock.attributes.normal;
  emit(rock,'stone',(c,x,y,z,i)=>{
   const up=Math.max(no.getY(i),0),stratum=.085*Math.exp(-Math.pow((y-.126+.029*Math.sin(9*x+4*z))/.038,2));
   c.set('#ad8b70').multiplyScalar(.31+.53*Math.pow(up,.81)+.37*y+.13*Math.sin(7*x-2*z)-stratum);
  },tr(-.018,0,.105,-.137),.28);

  function crystal(from,to,radius,color,k=0){
   const u=new T.Vector3(...from),v=new T.Vector3(...to),axis=v.clone().sub(u),n=detail?5:4;
   const coords=[],indices=[];
   const matrix0=matrix().makeRotationFromQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),axis.clone().normalize())).setPosition(u);
   for(let l=0;l<3;l++){
    const radiusT=[.46,1,.67][l],y=[-.051,.16,.694][l]*axis.length();
    for(let i=0;i<n;i++){
     const a=2*PI*i/n+k;const r=radius*radiusT*(.81+.24*Math.sin((i+1)*2.4+k));
     coords.push(Math.cos(a)*r,y+(l>0?Math.sin(i*2.12+k)*.035:0),Math.sin(a)*r);
    }
   }
   coords.push(-radius*.19,axis.length(),radius*.12,0,-.051*axis.length(),0);
   for(let i=0;i<n;i++){
    const j=(i+1)%n;
    indices.push(n*3+1,i,j);
    for(let l=0;l<2;l++){
     const a=l*n+i,b=l*n+j,c=a+n,d=b+n;
     indices.push(a,c,b,b,c,d);
    }
    indices.push(2*n+i,3*n,2*n+j);
   }
   const geom=new T.BufferGeometry();geom.setAttribute('position',new T.Float32BufferAttribute(coords,3));geom.setIndex(indices);
   const gg=geom.toNonIndexed();gg.computeVertexNormals();const normals=gg.attributes.normal;
   emit(gg,'crystal',(c,x,y,z,i)=>c.set(color).multiplyScalar(.83+.31*Math.max(0,normals.getZ(i))+.24*Math.max(0,normals.getX(i))+.17*Math.sin(x*19-z*13)),matrix0,.13);
  }
  const clusters=[
    [[-.310,.253,-.232],[-.560,.739,-.362],.224,'#1d2c54',.37],
    [[-.383,.292,-.126],[-.642,.667,-.255],.181,'#3c4c85',.88],
    [[-.476,.270,-.312],[-.666,.458,-.519],.105,'#3f5183',1.1],
    [[-.229,.299,-.404],[-.295,.503,-.557],.131,'#354576',.61],
    [[.239,.226,-.406],[.342,.708,-.479],.166,'#5d70ae',.512],
    [[.397,.179,-.266],[.459,.471,-.347],.115,'#33456a',.171],
    [[-.496,.148,.173],[-.967,.361,-.058],.129,'#47578d',.42],
    [[-.556,.118,.149],[-1.037,.206,.189],.177,'#273457',1.1],
    [[.555,.136,.107],[1.069,.201,.189],.169,'#3d4f88',.18],
    [[.019,.079,.536],[-.012,.003,1.115],.215,'#46598e',.31],
    [[-.530,.230,.395],[-.632,.414,.475],.173,'#475989',1.4],
    [[.377,.250,.389],[.542,.422,.559],.195,'#344473',.0],
  ];
  clusters.forEach(p=>crystal(...p));
  if(detail)for(const [x,z,r] of [[.56,.595,.091],[-.53,-.54,.069],[-.37,.69,.101],[.24,-.643,.089],[.42,.71,.043]]){
   facetedDisk(x,.007,z,[[0,r*.71],[.031,r],[.056,r*.66]],'stone','#9e8065',5,.29,.12);
  }
  socketTop=.729;
 }
 if(state==='grand-warden'){
  bakedStep(1.630,1.585,.112,[[0,.944],[.042,1],[.103,1],[.154,.975]],'#8e9c93',{fractured:true,dx:.005,dz:.017,seeded:.046});
  const upper=ringRaw(tileLoop(1.465,1.459,.100,.028),[[.111,.949],[.159,1],[.238,1],[.288,.940]]);
  const uno=upper.attributes.normal;
  emit(upper,'iron',(c,x,y,z,i)=>c.set(uno.getY(i)>.5?'#d0e4f6':'#839eb8').multiplyScalar(.91+.17*Math.sin(2.4*x+4.7*z)),tr(0,0,0,sceneAngle),.13);
  const inset=tileLoop(1.28,1.278,.105,.010);
  for(let i=0;i<8;i+=2){
   const [u,w]=inset[i],[v,t]=inset[(i+1)%8],A=local(u,.292,w),B=local(v,.289,t);
   const mid=[(A[0]+B[0])*.5,.283,(A[2]+B[2])*.5],len=Math.hypot(B[0]-A[0],B[2]-A[2]),a=-Math.atan2(B[2]-A[2],B[0]-A[0]);
   roundBox(len,.047,.098,.013,...mid,'crest',(c,x,y,z)=>c.set('#ecd06b').multiplyScalar(.98+.13*Math.cos(9*x+11*z)),a);
   const C=local(u*.824,.289,w*.824),D=local(v*.824,.287,t*.824);
   // Fine recessed square that rails frame, kept visible from the rear as well.
   bar(C,D,.009,.009,'iron','#799cb9',5);
  }
  for(let i=0;i<4;i++){
   const a=i*PI/2+.009,x=Math.sin(a)*.902,z=Math.cos(a)*.905;
   const h=.145,wing=ringRaw(tileLoop(.287+(i===0?.026:0),.310,.052,.024),[[0,.898],[.027,1],[.094,1],[h,.883]]);
   const no=wing.attributes.normal;
   emit(wing,'iron',(c,u,v,w,j)=>c.set(no.getY(j)>.35?'#d4e9f7':'#8aacc7').multiplyScalar(.95+.13*Math.cos(5*u+8*w+i)),tr(x,.134,z,a),.08);
   if(detail)for(const [u,w,f] of [[-.055,-.111,.87],[.074,.104,.81]])facetedDisk(x+u,.011,z+w,[[0,.056*f],[.039,.082*f],[.066,.064*f]],'stone','#96a398',5,a,.10);
  }
  facetedDisk(0,.276,.006,[[0,.499],[.028,.50],[.053,.463],[.136,.455],[.160,.413]],'iron','#8ba8c2',8,PI/8);
  facetedDisk(.004,.409,.006,[[0,.434],[.017,.440],[.057,.396]],'iron','#d2e5f5',8,PI/8);
  facetedDisk(0,.460,.002,[[0,.319],[.043,.329],[.075,.292]],'stone','#b4452a',8,PI/8);
  facetedDisk(0,.511,.009,[[0,.229],[.055,.225],[.077,.188]],'crest','#dbad50',8,PI/8);
  socketTop=.586;
 }
 // Shared mounting and crossbar. Champion and Warden seat the post directly in a metal collar.
 if(!['royal-champion','grand-warden'].includes(state)){
   const high=state==='minion-prince', queen=state==='archer-queen';
   const h=high?.312:queen?.100:.157,w=high?.329:queen?.351:.301;
   roundBox(w,h,w*.98,.030,0,socketTop-h/2,.014,'wood',high?'#9b5f41':'#8f5133',sceneAngle);
 }
 const yTop=3.121, postW=.197,poleAngle=.28;
 const wood=(c,x,y,z)=>c.set('#7b3e25').multiplyScalar(.82+.12*Math.sin(104*x+4*y+2*Math.sin(9*z))+.15*Math.sin(46*x+19*z)+.23*Math.max(0,12*x));
 roundBox(postW,yTop-socketTop+.040,postW*.94,.022,.008,(socketTop+yTop)/2,.009,'wood',wood,poleAngle);
 if(detail){
  for(const [x,z,y,h,t] of [[.061,.107,1.49,.91,'#a4603e'],[-.055,.111,.727,.38,'#602f1b'],[.093,-.048,1.738,.84,'#64301e'],[.014,.118,.98,.340,'#945136']]){
   if(y-h/2<socketTop+.05)continue;
   bar([x,y-h/2,z],[x-.009,y+h/2,z-.004],.0034,.0042,'wood',t,4);
  }
 }
 const upperWood=new T.Color('#c27246'),middleWood=new T.Color('#aa512a'),underWood=new T.Color('#491b0b');
 const cross=(c,x,y,z)=>{
  const t=-.755*x-.656*z;
  if(t>.005)c.copy(middleWood).lerp(upperWood,clamp((t-.005)/.034,0,1));
  else c.copy(underWood).lerp(middleWood,clamp((t+.048)/.053,0,1));
  c.multiplyScalar(1+.085*Math.sin(29*x+2*y+1.4*Math.sin(7*z))+.045*Math.cos(86*x));
 };
 bar([-.714,yTop,0],[.712,yTop,0],.119,.116,'wood',cross,detail?20:12);
 // Fine hand-hewn rim on the face of the crossbar. A tiny dark bevel below it makes the beam look rounded.
 if(detail){
  bar([-.546,yTop-.056,.111],[.543,yTop-.055,.109],.008,.006,'wood','#62351c',5);
  bar([-.552,yTop+.045,.108],[.544,yTop+.049,.107],.004,.006,'wood','#d28e66',4);
 }
 for(const sign of [-1,1]){
  const x=sign*.608;
  bar([x-.064,yTop,0],[x+.065,yTop,0],.128,.128,'iron','#24394f',10);
  bar([x-.055,yTop+.005,.007],[x+.054,yTop+.005,.007],.145,.145,'iron',(c,x,y,z)=>c.set(x<-.028?(sign<0?'#d9f1ff':'#a1ddf5'):x>.065?(sign<0?'#515a9b':'#3b6681'):(sign<0?'#9ab2da':'#5789ac')),10);
  bar([x+.050,yTop,.001],[x+.063,yTop,.001],.137,.137,'iron','#435568',10);
 }
 if(state!=='empty'){
  const [clothBase,hemColor,face,outline]=colors[state];
  const c0=new T.Color(clothBase),c1=new T.Color(hemColor);
  const fillBand={'barbarian-king':.14,'archer-queen':.07,'minion-prince':.11,'grand-warden':.16,'royal-champion':.14}[state];
  const fabricX=.672, top=3.105, low=1.283;
  function silhouette(u,v) {
   const a=Math.abs(u),tail=low+.536*Math.pow(a,1.23)+.065*Math.pow(a,8);
   const edgeEase=1-.042*Math.pow(clamp((v-.82)/.18,0,1),1.77)*Math.pow(a,3);
   const x=fabricX*u*edgeEase-.013-.004*v+.008*Math.sin(v*3.1)*u;
   const topSag=.069*(1-u*u)+.007*Math.sin(PI*u);
   const y=lerp(top-topSag,tail,v)+.008*Math.sin(7*u-2.1)*v*v;
   return [x,y];
  }
  function clothZ(x,y){const u=x/fabricX, v=clamp((top-y)/(top-low),0,1);
    return .145+.053*(1-u*u)*v-.030*v*v+.018*Math.sin(5.9*u+1.5*v)*(1-v)*v+.011*Math.cos(9*u-.60)*Math.pow(v,2);
  }
  const nu=detail?20:10;
  const vGrid=detail?[0,.021,.039,.060,.071,.088,.121,.175,.250,.34,.44,.55,.66,.76,.84,.91,.959,1]:[0,.034,.070,.107,.171,.275,.44,.64,.82,.93,1];
  const nv=vGrid.length-1,pc=[],icc=[],UV=[];
  for(let side=0;side<2;side++)for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){
   const v=vGrid[j],u=2*i/nu-1,[x,y]=silhouette(u,v);
   const tucked=Math.max(0,1-v/.056);
   pc.push(x,y+.070*tucked,clothZ(x,y)-.007*tucked-side*.023);UV.push(u,v,side);
  }
  const row=nu+1, count=row*(nv+1);
  for(let s=0;s<2;s++)for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){
   const a=count*s+j*row+i,b=a+1,c=a+row,d=c+1;
   if(s===0)icc.push(a,c,b,b,c,d);else icc.push(a,b,c,b,d,c);
  }
  const rim=[];for(let i=0;i<=nu;i++)rim.push(i);for(let j=1;j<=nv;j++)rim.push(j*row+nu);for(let i=nu-1;i>=0;i--)rim.push(nv*row+i);for(let j=nv-1;j>=1;j--)rim.push(j*row);
  for(let i=0;i<rim.length;i++){
   const a=rim[i],b=rim[(i+1)%rim.length];icc.push(a,b,a+count,b,b+count,a+count);
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pc,3));g.setIndex(icc);g.computeVertexNormals();
  emit(g,'cloth',(c,x,y,z,i)=>{
    const u=UV[3*i],v=UV[3*i+1],rear=UV[3*i+2];
    const shoulder=.23*Math.exp(-Math.pow((v-.235)*5.2,2)) + fillBand*Math.exp(-Math.pow((v-.247)*11.5,2));
    const selvedge=.12*Math.pow(Math.abs(u),7);
    const irregular=.038*Math.sin(4.9*u+2.4*v)+.025*Math.cos(9*u-7*v)+.015*Math.sin(22*u+31*v);
    const colorV=(shoulder+.92-irregular-selvedge-.19*v-.13*rear)*(v<.110?.88:1);
    c.copy(c0).multiplyScalar(colorV*(state==='royal-champion'?1.066:state==='grand-warden'?1.045:1));
    if(v<.135&&!rear){
     c.multiplyScalar(1-.41*Math.exp(-Math.pow((v-.025)*42,2)));
     c.lerp(c1,.12*Math.exp(-Math.pow((v-.072)*56,2)));
    }
  });
  // The light-catching fold is narrow and visibly turns into the sleeves.
  const lip=[],lipIndices=[],lipN=detail?22:12;
  for(let i=0;i<=lipN;i++){
   const u=i/lipN*2-1,x=u*.629-.012,y=3.013+.051*u*u+.004*Math.sin(u*6+1);
   const width=.020-.014*Math.pow(Math.abs(u),2.5),z=clothZ(x,y)+.016;
   lip.push(x,y-width*.63,z-.003,x,y+width*.53,z+.003);
   if(i<lipN){const j=2*i;lipIndices.push(j,j+2,j+1,j+1,j+2,j+3);}
  }
  const lipG=new T.BufferGeometry();lipG.setAttribute('position',new T.Float32BufferAttribute(lip,3));lipG.setIndex(lipIndices);
  emit(lipG,'cloth',(c,x,y,z,i)=>c.copy(c1).lerp(c0,i%2===0?.20:.035).multiplyScalar(1.18),matrix(),.025);
  function shape(draw){const s=new T.Shape();draw(s);s.closePath();return s;}
  function emblem(s,x,y,sx=1,sy=sx,zRaise=0){
   const opt={depth:.032,steps:1,bevelEnabled:true,bevelThickness:.014,bevelSize:.014,bevelSegments:1,curveSegments:detail?5:3};
   const g=new T.ExtrudeGeometry(s,opt),p=g.attributes.position;
   for(let i=0;i<p.count;i++){const xx=p.getX(i)*sx+x,yy=p.getY(i)*sy+y;p.setXYZ(i,xx,yy,p.getZ(i)+clothZ(x,y)+.007+zRaise+.014*(xx-x));}
   g.clearGroups();g.computeVertexNormals();
   const shadow=new T.ShapeGeometry(s,detail?5:3);
   const sp=shadow.attributes.position;
   for(let i=0;i<sp.count;i++){const X=sp.getX(i)*sx+x-.024,Y=sp.getY(i)*sy+y-.047;sp.setXYZ(i,X,Y,Math.min(clothZ(x,y)+.017,clothZ(X,Y)+.017)+sp.getZ(i));}
   shadow.clearGroups();shadow.computeVertexNormals();
   emit(shadow,'crest',state==='archer-queen'?'#253009':state==='barbarian-king'?'#500e22':state==='minion-prince'?'#22213a':state==='grand-warden'?'#410955':'#0b2146');
   emit(g,'crest',(c,xx,yy,zz,i)=>{
    // A burnished raised emblem with the dark recess on the bevel, not on the face.
    const depth=zz-clothZ(x,y)-zRaise;c.set(outline).lerp(new T.Color(face),clamp((depth-.002)/.041,0,1));
    c.multiplyScalar(1.37+.24*Math.tanh((yy-y)*2.55)+.055*Math.sin(10*xx+13*(yy-y)));
   },matrix(),.042);
  }
  const y=2.296;
  if(state==='barbarian-king'){
   emblem(shape(s=>{s.moveTo(-.276,.022);s.lineTo(-.328,.277);s.quadraticCurveTo(-.31,.33,-.224,.330);s.lineTo(-.178,.246);s.lineTo(-.138,.240);s.lineTo(-.138,.350);s.quadraticCurveTo(.055,.375,.142,.340);s.lineTo(.144,.249);s.lineTo(.185,.249);s.lineTo(.208,.327);s.quadraticCurveTo(.294,.326,.330,.292);s.lineTo(.279,.029);s.quadraticCurveTo(.107,.004,-.276,.022);}),-.031,y,1.07,1.14);
   emblem(shape(s=>{s.moveTo(-.30,-.086);s.quadraticCurveTo(-.17,-.005,0,-.008);s.quadraticCurveTo(.20,-.002,.296,-.096);s.quadraticCurveTo(.318,-.225,.225,-.300);s.lineTo(.157,-.296);s.lineTo(.164,-.170);s.quadraticCurveTo(.087,-.105,0,-.115);s.quadraticCurveTo(-.077,-.110,-.163,-.166);s.lineTo(-.159,-.293);s.quadraticCurveTo(-.286,-.339,-.320,-.207);s.lineTo(-.322,-.128);s.quadraticCurveTo(-.277,-.250,-.269,-.168);}),-.025,y-.065,1.06,1.11);
   emblem(shape(s=>{s.moveTo(-.093,-.183);s.quadraticCurveTo(0,-.140,.091,-.186);s.lineTo(.088,-.318);s.quadraticCurveTo(.049,-.385,-.058,-.363);s.quadraticCurveTo(-.101,-.338,-.093,-.183);}),-.025,y-.097,1.03,1.07,.008);
  }
  if(state==='archer-queen'){
   const bow=shape(s=>{s.moveTo(-.361,-.015);s.quadraticCurveTo(-.401,.087,-.331,.103);s.quadraticCurveTo(-.292,.080,-.315,.044);s.quadraticCurveTo(-.176,.174,-.025,.160);s.lineTo(.108,.212);s.quadraticCurveTo(.294,.168,.310,-.194);s.quadraticCurveTo(.339,-.227,.362,-.186);s.quadraticCurveTo(.400,-.143,.416,-.218);s.quadraticCurveTo(.406,-.320,.307,-.291);s.quadraticCurveTo(.229,-.289,.199,-.174);s.quadraticCurveTo(.177,-.057,.106,.012);s.quadraticCurveTo(-.137,.104,-.286,-.016);s.quadraticCurveTo(-.322,-.047,-.361,-.015);});
   emblem(bow,-.014,y-.025,1.10,1.13);
   emblem(shape(s=>{s.moveTo(-.309,-.021);s.lineTo(-.155,-.238);s.quadraticCurveTo(-.111,-.311,.201,-.255);s.lineTo(.191,-.208);s.lineTo(-.121,-.235);s.lineTo(-.255,-.010);}),-.014,y-.025,1.10,1.13);
   const arrow=shape(s=>{s.moveTo(-.074,-.232);s.lineTo(.010,.179);s.lineTo(-.026,.203);s.quadraticCurveTo(.033,.262,.215,.315);s.quadraticCurveTo(.271,.272,.284,.117);s.lineTo(.225,.132);s.lineTo(-.024,-.252);});
   const notch=new T.Path();notch.moveTo(.076,.138);notch.quadraticCurveTo(.115,.244,.172,.144);notch.lineTo(.076,.138);arrow.holes.push(notch);
   emblem(arrow,-.002,y-.016,1.11,1.14,.024);
   const eyeGeo=new T.ShapeGeometry(shape(s=>{
     s.moveTo(.078,.137);s.quadraticCurveTo(.123,.236,.174,.138);s.lineTo(.078,.137);
   }),6);
   eyeGeo.translate(.006,y-.001,clothZ(0,y)+.066);
   emit(eyeGeo,'crest','#394009');
  }
  if(state==='minion-prince'){
   for(const sign of [-1,1]){
    const h=shape(s=>{s.moveTo(sign*.341,.067);s.quadraticCurveTo(sign*.277,.253,sign*.151,.298);s.quadraticCurveTo(sign*.160,.215,sign*.254,.090);s.quadraticCurveTo(sign*.083,.083,sign*.076,-.060);s.lineTo(sign*.145,-.164);s.lineTo(sign*.207,-.191);s.lineTo(sign*.242,-.144);s.quadraticCurveTo(sign*.331,-.129,sign*.377,-.055);s.quadraticCurveTo(sign*.395,.016,sign*.341,.067);});
    emblem(h,-.008,y-.012,1.23,1.05);
   }
   emblem(shape(s=>{s.moveTo(-.161,-.211);s.lineTo(-.034,-.113);s.quadraticCurveTo(0,-.095,.037,-.121);s.lineTo(.160,-.209);s.quadraticCurveTo(.179,-.258,.127,-.292);s.lineTo(.037,-.365);s.quadraticCurveTo(0,-.389,-.037,-.357);s.lineTo(-.150,-.280);}),-.008,y-.112,1.02,1.01);
  }
  if(state==='grand-warden'){
   const shield=shape(s=>{s.moveTo(-.355,.205);s.quadraticCurveTo(-.246,.254,.004,.358);s.quadraticCurveTo(.188,.294,.342,.229);s.quadraticCurveTo(.401,-.163,.016,-.442);s.quadraticCurveTo(-.387,-.276,-.355,.205);});
   const aperture=new T.Path();aperture.absellipse(0,-.008,.130,.107,.06,2*PI+.06,true);shield.holes.push(aperture);emblem(shield,-.008,y+.014,1.10,1.19);
   emblem(shape(s=>{s.absellipse(-.006,-.008,.073,.064,0,2*PI);}),-.008,y+.014,1.09,1.18);
  }
  if(state==='royal-champion'){
   emblem(shape(s=>{s.moveTo(-.126,.117);s.lineTo(.014,.401);s.lineTo(.127,.111);s.lineTo(.004,.015);}),-.017,y+.050,.93,1.09);
   emblem(shape(s=>{s.moveTo(-.396,.054);s.quadraticCurveTo(-.410,.075,-.367,.081);s.lineTo(-.181,.064);s.quadraticCurveTo(-.101,.052,0,-.055);s.quadraticCurveTo(.092,.046,.181,.070);s.lineTo(.358,.089);s.quadraticCurveTo(.403,.090,.401,.038);s.lineTo(.401,-.144);s.quadraticCurveTo(.386,-.186,.305,-.176);s.quadraticCurveTo(.179,-.188,.027,-.319);s.quadraticCurveTo(-.016,-.347,-.061,-.317);s.quadraticCurveTo(-.237,-.191,-.355,-.177);s.quadraticCurveTo(-.401,-.179,-.403,-.131);}),-.019,y-.094,1.13,1.17);
  }
 }
 const axis=matrix().makeRotationY(-PI/4);
 const result=[...groups].map(([name,parts])=>[name,combine(T,parts,true).applyMatrix4(axis)]);
 for(const parts of groups.values())for(const {g} of parts)g.dispose();
 return result;
}
function validate(state){if(!Object.hasOwn(BANNER_STATES,state))throw new RangeError('Unknown TH13 banner state: '+state);}
function records(T,state,detail){validate(state);const b=bank(T),key=state+'/'+detail;let out=b.models.get(key);
 if(!out){out=build(T,state,detail).map(([k,g])=>[k,g,b.materials[k]]);b.models.set(key,out);}return out;}
function tag(g,state,detail){g.name='Hero Banner / '+state;g.userData={...HERO_BANNER,state,detail:detail?'full':'reduced'};return g;}
export function createHeroBanner(T,{state='empty',detail=true}={}) {
 const group=tag(new T.Group(),state,detail);
 for(const [k,g,m] of records(T,state,detail)){const mesh=new T.Mesh(g,m);mesh.name=k;mesh.castShadow=true;mesh.receiveShadow=true;group.add(mesh);}
 return group;
}
export function instanceHeroBanners(T,matrices,{state='empty',detail=true}={}) {
 const group=tag(new T.Group(),state,detail);
 if(!matrices.length)return group;
 for(const [k,g,m] of records(T,state,detail)){
  const mesh=new T.InstancedMesh(g,m,matrices.length);mesh.name=k;mesh.castShadow=true;mesh.receiveShadow=true;
  matrices.forEach((matrix,i)=>mesh.setMatrixAt(i,matrix));mesh.instanceMatrix.needsUpdate=true;mesh.computeBoundingBox();mesh.computeBoundingSphere();group.add(mesh);
 }
 return group;
}
// Best for a fixed mixed four-post layout. Rebuild a mixed batch when any hero or position changes;
// use createHeroBanner for independent selection/raycasting and live editor drag.
export function batchHeroBanners(T,placements,{detail=true}={}) {
 if(placements.length>HERO_BANNER.maxPlaced)throw new RangeError('TH13 supports at most four placed banners.');
 const root=tag(new T.Group(),'mixed',detail),buckets=new Map();
 for(const {state='empty',matrix=new T.Matrix4()} of placements){
  if(matrix.determinant()<=0)throw new RangeError('Mirror/degenerate transform is unsupported.');
  for(const [k,g,m] of records(T,state,detail)){
   if(!buckets.has(k))buckets.set(k,[]);buckets.get(k).push({g,matrix});
  }
 }
 for(const [k,parts] of buckets){
  const mesh=new T.Mesh(combine(T,parts),bank(T).materials[k]);mesh.name=k;mesh.castShadow=true;mesh.receiveShadow=true;root.add(mesh);
 }
 root.userData.ownsGeometry=true;return root;
}
export default createHeroBanner;
