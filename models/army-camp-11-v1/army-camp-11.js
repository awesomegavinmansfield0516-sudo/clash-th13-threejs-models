// Original procedural level-11 camp from public visual comparison only.
export const armyCamp11Spec=Object.freeze({id:'army-camp-11',townHall:13,level:11,footprint:Object.freeze([4,4]),
  front:'+Z',origin:Object.freeze([0,0,0]),unitsPerTile:1,state:'lit'});
const cacheByThree=new WeakMap();
function shared(T){
 let v=cacheByThree.get(T);
 if(v)return v;
 const rough=(r,m=0,e=0,i=0)=>new T.MeshStandardMaterial({vertexColors:true,roughness:r,metalness:m,emissive:e,emissiveIntensity:i});
 const skins={paving:rough(.96),iron:rough(.70,.10),gold:rough(.52,.16),wood:rough(.90),coal:rough(.94,0,0x55230B,.095),
  core:new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}),
  rim:new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,transparent:true,opacity:.78,depthWrite:false,forceSinglePass:true})};
 for(const [key,m] of Object.entries(skins)){
   if(!m.isMeshStandardMaterial)continue;
   const frequency=key==='wood'?55:key==='paving'?25.0:34.0;
   const fine=key==='paving'?.154:key==='wood'?.230:key==='iron'?.161:.102;
   const broad=key==='paving'?.191:key==='wood'?.163:key==='iron'?.201:.137;
   m.customProgramCacheKey=()=>`camp11-patina-${key}`;
   m.onBeforeCompile=a=>{
     a.vertexShader=a.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 campFinishPoint; varying vec3 campFinish;')
       .replace('#include <begin_vertex>','#include <begin_vertex>\ncampFinish=campFinishPoint;');
     a.fragmentShader=a.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 campFinish;\n'
       +'float campH(vec3 x){return fract(sin(dot(x,vec3(19.31,54.43,89.71)))*10593.153);}'
       +'float campNoise(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(mix(campH(i),campH(i+vec3(1,0,0)),f.x),mix(campH(i+vec3(0,1,0)),campH(i+vec3(1,1,0)),f.x),f.y),mix(mix(campH(i+vec3(0,0,1)),campH(i+vec3(1,0,1)),f.x),mix(campH(i+vec3(0,1,1)),campH(i+vec3(1,1,1)),f.x),f.y),f.z);}')
       .replace('#include <color_fragment>',`#include <color_fragment>\n
        vec3 grain=campFinish*${frequency.toFixed(1)};${key==='wood'?'grain.y *= 0.17;':''}
        float atten=1.0-clamp(length(fwidth(grain))*.46,0.0,.92);
        float small=(campNoise(grain)-.50)*atten;
        float broad=campNoise(campFinish*vec3(7.7,5.2,7.7))-.44;
        diffuseColor.rgb*=1.0+${fine.toFixed(3)}*small+${broad.toFixed(3)}*broad;`);
   };
 }
 v={skins,templates:new Map()};cacheByThree.set(T,v);return v;
}
export function createArmyCamp11(T,{detail=true,batch=true}={}){
 const {skins,templates}=shared(T);
 if(batch&&templates.has(detail))return templates.get(detail).clone(true);
 const g=new T.Group();g.name='Army Camp · Level 11';g.userData={...armyCamp11Spec};
 const parts=[];
 const color=k=>new T.Color(k);
 const oct=(x,z,a)=>[[-x/2+a,-z/2],[x/2-a,-z/2],[x/2,-z/2+a],[x/2,z/2-a],[x/2-a,z/2],[-x/2+a,z/2],[-x/2,z/2-a],[-x/2,-z/2+a]];
 const fract=x=>x-Math.floor(x),rng=x=>fract(Math.sin(x*81.396+3.12)*9841.265);
 const make=(name,p,n,c,key,parent=g,finish=p)=>{
   const geo=new T.BufferGeometry();
   geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.setAttribute('color',new T.Float32BufferAttribute(c,3));
   geo.setAttribute('campFinishPoint',new T.Float32BufferAttribute(finish,3));
   if(n)geo.setAttribute('normal',new T.Float32BufferAttribute(n,3));else geo.computeVertexNormals();
   if(p.length===0)throw new Error(name+' has no geometry');
   const o=new T.Mesh(geo,skins[key]);o.name=name;o.castShadow=!['core','rim','coal'].includes(key);o.receiveShadow=!['core','rim'].includes(key);
   if(key==='rim')o.renderOrder=8;
   parent.add(o);parts.push([o,key]);return o;
 };
 function loft(name,rings,pal,key,parent=g,variant=0){
   const pt=[],clr=[],size=rings[0][1].length;
   const tones=pal.map(c=>new T.Color(c)),v=(x,y,z,t,d)=>{
      pt.push(x,y,z);clr.push(t.r*d,t.g*d,t.b*d);
   };
   for(let a=0;a<rings.length-1;a++){
     const [y,l]=rings[a],[Y,u]=rings[a+1],c=tones[Math.min(a,tones.length-1)];
     for(let i=0;i<size;i++){
       const k=(i+1)%size;
       const shade=.90+.128*rng(i+2.82*variant+.071)+.028*(l[i][0]+l[i][1]);
       const A=[...l[i]],B=[...l[k]],C=[...u[i]],D=[...u[k]];
       v(A[0],y,A[1],c,shade*.958);v(C[0],Y,C[1],c,shade*1.03);v(D[0],Y,D[1],c,shade*1.005);
       v(A[0],y,A[1],c,shade*.958);v(D[0],Y,D[1],c,shade*1.005);v(B[0],y,B[1],c,shade*.982);
     }
   }
   for(const end of [0,rings.length-1]){
     const [y,l]=rings[end],k=end===0?0:pal.length-1,t=tones[k];
     const tris=T.ShapeUtils.triangulateShape(l.map(q=>new T.Vector2(...q)),[]);
     for(const tri of tris){
       const [a,b,c]=tri.map(i=>l[i]);const ar=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
       if((end>0&&ar>0)||(end===0&&ar<0))tri.reverse();
       for(const i of tri)v(l[i][0],y,l[i][1],t,.956+.100*rng(variant+1.18*i));
     }
   }
   return make(name,pt,null,clr,key,parent);
 }
 function hearthLip(parent){
   const p=[],c=[];
   const a=[
      [.315,oct(1.648,1.642,.20),oct(1.194,1.181,.142)],
      [.385,oct(1.758,1.746,.216),oct(1.230,1.217,.146)],
      [.448,oct(1.663,1.662,.219),oct(1.307,1.292,.152)],
      [.487,oct(1.514,1.519,.200),oct(1.368,1.342,.158)],
   ];
   const col=['#46484A','#5D605D','#79807B','#B0AA99'];
   const to=(a,y)=>[a[0],y,a[1]];
   const tri=(v,t,k)=>{const C=color(t);for(let q=0;q<3;q++){p.push(...v[q]);const f=.885+.171*rng(k+q*.409)+.041*Math.sin(2.21*k);c.push(C.r*f,C.g*f,C.b*f);}};
   for(let j=0;j<a.length-1;j++){
     const [y,o,inn]=a[j],[Y,u,hole]=a[j+1];
     for(let i=0;i<8;i++){
       const z=(i+1)%8,A=to(o[i],y),B=to(o[z],y),C=to(u[i],Y),D=to(u[z],Y);
       tri([A,C,D],col[j],i+j*.4);tri([A,D,B],col[j],i+j*.4);
       const E=to(inn[i],y),F=to(inn[z],y),G=to(hole[i],Y),H=to(hole[z],Y);
       tri([E,F,H],i%3===2?'#70685C':'#555753',i+30+j);tri([E,H,G],'#625E54',i+31+j);
     }
   }
   for(const j of [0,a.length-1]){
     const [y,p0,p1]=a[j];
     for(let i=0;i<8;i++){
       const k=(i+1)%8,A=to(p0[i],y),B=to(p0[k],y),C=to(p1[i],y),D=to(p1[k],y);
       if(j===0){tri([A,D,C],col[j],i);tri([A,B,D],col[j],i+7);}
       else {tri([A,C,D],col[j],i);tri([A,D,B],col[j],i+7);}
     }
   }
   return make('Separate chipped gray hearth rim with an open inset',p,null,c,'iron',parent);
 }
 const group=(name,x=0,y=0,z=0)=>{const q=new T.Group();q.name=name;q.position.set(x,y,z);g.add(q);return q;};
 function stone(label,x,z,w,d,h,phi,j,ins=false){
   const N=9+(j%3);const phases=[];
   for(let i=0;i<N;i++){
     const a=(i+(rng(j*1.91+i)-.5)*.33)*2*Math.PI/N,f=.84+.29*rng(j*2.31+i*.91);
     phases.push([Math.sin(a)*w*.5*f,Math.cos(a)*d*.5*f]); // independent irregular edge, never traced
   }
   phases.reverse();
   const base=(!ins&&detail&&w*d>.213)?phases.flatMap(([x,z],i)=>{
     const [xx,zz]=phases[(i+1)%N];
     const t=.125+.055*rng(j+i*.7);
     return [[x+(xx-x)*t,z+(zz-z)*t],[xx-(xx-x)*t,zz-(zz-z)*t]];
   }):phases;
   const at=(k,delta=0)=>base.map(([x,z])=>[x*k+delta*.027,z*k-delta*.024]);
   const top=ins?['#817264','#938C80','#A69F91','#C2B8A6','#D1C9B9']:
  j%4===1?['#625C52','#908773','#B8AE97','#C7B9A4','#D4C8B1']:
  j%4===2?['#615F57','#8D877A','#B6AC9A','#C6BAA4','#D8CDB7']:
  ['#655F56','#A29887','#C4B9A3','#D1C6B0','#D9CEBA'];
   const o=loft(label,[[0,at(.893)],[h*.20,at(1.00)],[h*.55,at(.963)],[h*.86,at(.831,rng(j+17)*.54)],[h,at(.552,.28)]],
     top,ins?'coal':'paving',g,j);
   o.position.set(x,.004,z);o.rotation.y=phi;
   if(!ins){
     const b=new T.Box3().setFromObject(o,true),edge=1.990;
     if(b.min.x<-edge)o.position.x+=-edge-b.min.x;
     if(b.max.x>edge)o.position.x-=b.max.x-edge;
     if(b.min.z<-edge)o.position.z+=-edge-b.min.z;
     if(b.max.z>edge)o.position.z-=b.max.z-edge;
   }
   return o;
 }
 // Staggered branches in the paving rather than a continuous ring.
 // Large stones cluster in pairs around the firebox; corner pebbles are separate.
 const pathSide=[
  [1.081,-1.708,.744,.546,.10], [.435,-1.831,.587,.400,-.12],
  [-.058,-1.391,.751,.597,-.44], [-.461,-1.801,.404,.372,-.16],
  [-1.163,-1.766,.746,.547,.52],[-1.831,-.933,.545,.344,-.16],
  [-1.177,-1.095,.781,.691,-.23],[-1.586,-.355,.774,.588,.97],
  [-1.851,.398,.477,.469,-.43],
  [-1.561,.877,.751,.671,.18],
 ];
 // Individual offsets retain the uneven spacing between the rear, side and front clusters.
 const layout=[
   [-0.0351,-0.0351,1,1.014], [-0.0817,0.0349,0.985,1],
   [-0.0527,-0.111,1.07,1.091], [0.0788,-0.0086,1.095,1.059],
   [0.0029,-0.0263,1.045,1.045], [-0.0205,-0.0497,1.02,1.12],
   [-0.0176,-0.0759,1.01,1.02], [0.0758,-0.0992,1.096,1.003],
   [0.0086,-0.0788,1.044,1.041], [0.0671,-0.0203,1.072,1.031],
   [-0.1548,-0.009,1.115,1.014], [0.0353,0.1519,1.06,1.13],
   [-0.0992,0.0758,1.1,1.02], [-0.067,0.0787,1.116,1.034],
   [-0.0817,0.0349,1.12,0.99], [-0.0788,0.0086,1.1,1.058],
   [-0.219,-0.026,1.098,1.015], [-0.008,0.165,1.091,1.075],
   [0.029,-0.1459,1.04,0.995], [0.0261,-0.1197,1.08,1.015],
 ];
 let j=0;
 for(const [pi,[x,z,w,d,a]] of pathSide.entries()){
   const sx=x*.988,sz=z*.987,weight=(x>-.3||z>-.6)?1.07:1.033;
   const [lx,lz,lw,ld]=layout[2*pi], [rx,rz,rw,rd]=layout[2*pi+1];
   stone('Irregular pale stone in the left paving path',sx+lx,sz+lz,w*weight*lw,d*weight*ld,
     .111+.041*rng(j+17),a,j++);
   const drift=(rng(j*1.3)-.5)*.095;
   const mid=[[.028,-.005,.05,.04],[.043,-.025,-.015,.035],[-.019,.033,.035,-.036],[-.010,.006,.002,.029],
    [.030,-.031,.082,-.013],[-.038,.045,-.059,.05],[.048,-.018,.018,.08],[-.044,.040,.026,.013],
    [.040,-.031,.039,-.019],[-.061,.011,.025,-.036]][pi];
   stone('Irregular pale stone in the right paving path',-sz+drift+mid[0]+rx,-sx-drift+mid[1]+rz,(d*weight*(.91+.11*rng(j))+mid[2])*rw,(w*weight*(.92+.115*rng(j+3))+mid[3])*rd,
     .108+.039*rng(j+17),-a-.12+mid[1]*3,j++);
 }
 for(const [x,z,w,d,a] of [[1.697,-1.706,.326,.341,.41],[-1.778,-1.630,.330,.307,-.45],[1.615,1.736,.349,.328,.31]]){
   stone('Corner flag, separately shaped',x,z,w,d,.111,a,j++);
 }
 // Broad front flag is a bespoke irregular control shape, not a repeated pebble.
 const frontPts=[[-1.957,1.375],[-1.977,1.608],[-1.953,1.759],[-1.848,1.864],[-1.697,1.978],
    [-1.497,1.989],[-1.337,1.945],[-1.291,1.830],[-1.404,1.743],[-1.582,1.641],[-1.774,1.556]].reverse();
 const fc=[-1.713,1.701],frontRing=s=>frontPts.map(([x,z])=>{
   const u=x-fc[0],v=z-fc[1],t=1.04*(u+v)*.5,n=1.32*(u-v)*.5;
   return [Math.max(-1.99,fc[0]-.058+(t+n)*s),Math.min(1.99,fc[1]-.078+(t-n)*s)];
 });
 loft('Broad asymmetric front corner flag',[[.004,frontRing(.986)],[.026,frontRing(1.003)],[.062,frontRing(.982)],
  [.094,frontRing(.871)],[.108,frontRing(.615)]],['#645B4F','#998C76','#BDAC8F','#CAC0A9','#D2C4AB'],'paving',g,14);
 for(const [x,z,w,d,phi] of [[.593,-1.024,.523,.487,-.27],[1.065,-.549,.493,.472,.24],
   [-1.012,.468,.361,.417,-.21],[-.470,1.012,.384,.440,.32],[-.505,-1.047,.312,.288,.35],
   [1.049,.510,.347,.362,.12]]){
   stone('Inner pale flag tucked against the iron seams',x,z,w,d,.086+.061*rng(j),phi,j++);
 }
 // Low square charcoal frame around a shallow, raised square combustion bed.
 const c=group('Heavy square hearth and ash recess');c.scale.set(.899,1,.906);
 loft('Dark slate lower foundation',[[.012,oct(1.99,1.99,.255)],[.094,oct(2.085,2.085,.255)],
   [.269,oct(1.93,1.93,.225)],[.379,oct(1.772,1.772,.222)]],
   ['#30302F','#4A4943','#666054','#847B6B'],'iron',c,21);
 hearthLip(c);
 loft('Gray-brown recessed ash bed',[[.425,oct(1.327,1.313,.16)],[.454,oct(1.323,1.291,.158)]],['#4D4A40','#797163'],'coal',c,12);
 let rocks=0;
 for(const [x,z,w,d,h,k] of [
    [-.54,.495,.289,.248,.125,4],[.49,.459,.303,.285,.147,8],[-.54,-.34,.275,.277,.109,12],
    [.53,-.266,.298,.231,.118,7],[.318,-.536,.279,.198,.108,11],[-.16,.548,.248,.204,.101,4],
    [.014,-.537,.268,.181,.092,5],[-.477,.235,.232,.238,.097,6],[.414,.275,.237,.229,.106,22],
    [.19,-.373,.202,.155,.073,3],[-.314,-.458,.216,.221,.083,9],[.227,.510,.191,.207,.087,15],
    [-.439,.027,.189,.149,.071,31],[.487,.011,.184,.158,.081,43],[-.108,-.399,.209,.164,.056,11],
    [-.219,.228,.142,.136,.059,18],[.318,.307,.131,.154,.062,17],
  ]){
   if(!detail&&rocks++%5===4&&w<.245)continue;
   const o=stone('Visible cream and gray fragments in the ash bed',x,z,w,d,h,.43*(rng(k)-.5),k,true);
   o.position.y=.452+.014*rng(k);
   if(k%4===0){
     const c=o.geometry.attributes.color,dim=color('#A29B89');
     for(let i=0;i<c.count;i++)c.setXYZ(i,c.getX(i)*.69+dim.r*.29,c.getY(i)*.66+dim.g*.30,c.getZ(i)*.65+dim.b*.31);
   }
 }
 for(let k=0;k<4;k++){
   const a=k*Math.PI/2;
   const r=group('Crossframe edge rail',Math.sin(a)*.965,.034,Math.cos(a)*.965);r.rotation.y=a;
   loft('Faceted block of dark iron side framing',[[.007,oct(.814,.289,.070)],[.105,oct(.897,.345,.073)],
      [.201,oct(.815,.325,.075)],[.264,oct(.723,.243,.059)]],
    ['#222329','#34363A','#515351',k%2?'#7B766D':'#717269'],'iron',r,k);
   for(const dx of [-.441,.441]){
    const wing=loft('Outer chamfered rail bracket',[[.046,oct(.163,.334,.051)],[.166,oct(.185,.350,.057)],
      [.245,oct(.146,.264,.046)]],['#313237','#5E5A5A','#746D62'],'iron',r,k);
    wing.position.x=dx;
   }
   // The bevel has a short exposed scrape; it is not a light stripe along the whole beam.
   const ch=loft('Exposed worn bevel on outer edge',[[.196,oct(.304,.050,.013)],
     [.223,oct(.275,.038,.012)],[.233,oct(.200,.024,.011)]], ['#696964','#A3A18F','#C0BAA6'],'iron',r,k+4);
   ch.position.set(k%2?.104:-.079,0,.155);ch.rotation.y=(k%2?.025:-.045);
 }
 for(const [x,z] of [[.804,-.804],[.769,.769],[-.804,.804],[-.774,-.774]]){
   const a=Math.atan2(x,z),rear=x>0&&z<0,front=x<0&&z>0,side=!rear&&!front;
   const base=group('Dark round-corner guard with golden level-11 crest',x,0,z);base.rotation.y=a+.07+(x===z?.047:0);
   loft('Layered black cast guard base',[[.011,oct(.77,.77,.181)],[.089,oct(.834,.825,.193)],
     [.272,oct(.685,.675,.151)],[.436,oct(.561,.565,.132)],[.483,oct(.504,.515,.122)]],
     ['#2C2D31','#3A3C40','#505251','#706F62','#857F70'],'iron',base,19);
   base.scale.y=front?.98:rear?1.02:1.0;
   const crest=group('Raised directional gold crest seated into guard',x,front?.430:rear?.450:.439,z);
   crest.rotation.y=a+.06+(side?.22:0);crest.scale.set(side?1.04:.968,side?.80:rear?1.18:1.02,side?1.15:.984);
   loft('Dark steel cuff surrounding the gold crest',[[.000,oct(.369,.406,.109)],[.061,oct(.397,.407,.108)],[.125,oct(.327,.365,.087)]],
     ['#49463F','#62625A','#858171'],'iron',crest,15);
   const shape=[[-.109,-.084],[-.066,-.151],[.059,-.150],[.107,-.073],[.109,.033],[.044,.105],
     [-.042,.124],[-.099,.053]];
   const lean=side?.055:rear?-.020:-.009;
   loft('Twin-faceted pointed gold crest',[[.083,shape.map(([a,b])=>[a*.80,b*.88])],[.136,shape],
     [.260,shape.map(([a,b])=>[a*.802-.013,b*.714-.031+lean])],[.289,shape.map(([a,b])=>[a*.523-.014,b*.443-.025+lean*1.38])]],
     ['#81501B','#B57C20','#E4AD30','#FBC553'],'gold',crest,9);
   // Open crescent-shaped gold yoke hugs the central notched point, not a painted ring.
   const op=[],ip=[],N=detail?11:8;
   for(let k=0;k<=N;k++){
      const ang=(-(side?.87:1.07)+k/N*(Math.PI+(side?1.74:2.14)));
      op.push([Math.sin(ang)*.189,.092+Math.cos(ang)*.149]);
      ip.push([Math.sin(ang)*.123,.092+Math.cos(ang)*.096]);
   }
   const yoke=op.concat(ip.reverse());
   loft('Open crescent-shaped trim around gold crest',[[.089,yoke],[.145,yoke.map(([x,z])=>[x*.983,z*.989])]],
     ['#A5711D','#EFC04D'],'gold',crest,2);
 }
 // Split wood is made of shaped closed beams, with separate burnt tips and accurate end facets.
 const logs=[
  [-.76,.508,.506,-.035,.641,.004,.154],
  [-.606,.516,.606,-.109,.668,.039,.122],
  [.286,.512,.665,.040,.642,-.005,.162],
  [.427,.517,.548,.106,.673,-.003,.146],
  [.622,.500,-.319,.084,.626,-.052,.154],
  [.670,.485,-.115,.108,.655,.011,.105],
  [-.11,.504,-.645,.043,.638,-.078,.139],
  [-.43,.502,-.472,-.005,.660,-.067,.129],
  [-.54,.53,.102,.115,.684,.146,.098],
  [.215,.582,-.452,-.145,.703,.091,.108],
  [-.397,.514,.436,.082,.613,-.014,.132],[.372,.559,-.176,-.153,.698,-.209,.117],
  [.293,.503,.635,.094,.687,.042,.138],[.453,.511,-.493,.161,.670,-.054,.106],
 ];
 function timber(p,i){
   const [x,y,z,x2,y2,z2,d0]=p,d=d0*(.94+.26*rng(i*3.4+8)),
     start=new T.Vector3(x*.86,y,z*.86),end=new T.Vector3(x2+.065*Math.sin(i*3.1),y2+.032*Math.cos(i*2.3),z2+.064*Math.sin(i*2.4)),a=new T.Vector3().subVectors(end,start);
   if(i===0||i===1||i===10||i===12){
     start.lerp(end,.075);
     a.subVectors(end,start);
   }
   const q=group('Split kindling slat '+(i+1),start.x,start.y-.02*Number(i%3!==1),start.z);
   q.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),a.clone().normalize());
   q.rotateY((rng(i+21)-.5)*.65);
   const len=a.length(),cross=oct(d,.76*d,.029);
   const levels=[[0,cross.map(([x,z])=>[x*.81,z*.81])],[.042,cross],[len*.63,cross.map(([x,z])=>[x*.96,z*.91])],
    [len*.84,cross.map(([x,z])=>[x*.83-.008,z*.88])],[len,cross.map(([x,z])=>[x*.54-.012,z*.64+.006])]];
   loft('Cedar and softwood layers',levels,i%3===0?['#AA7547','#C89660','#885636','#553222']:['#A5744A','#C39155','#98653B','#593820'],'wood',q,i);
   for(let j=0;j<(detail?3:1);j++){
     const u=.027*(j-1),Z=d*.383,p0=.067+rng(i*2+j)*.094,p1=len*(.67+rng(i+j)*.077);
     make('Narrow split-grain ridge on the wood face',
       [u,p0,Z,u+.007,p1,Z,u+.015,p0+.016,Z+.002],null,
       [...color(j===1?'#553325':'#D2A16C').toArray(),...color(j===1?'#724228':'#A87442').toArray(),...color(j===1?'#754823':'#DBAD75').toArray()],'wood',q);
   }
 }
 (detail?logs:logs.filter((_,i)=>i!==7&&i!==10&&i!==11)).forEach(timber);
 // A low, stylized flame: pointed meshes with a dark ember base and a hot orange core.
 const flame=group('Low lit orange campfire',-.064,.565,.032);flame.scale.set(1.82,1.085,1.73);
 function tongue(seed,x,z,h,r,rot,inner=false){
   const pal=inner?['#E43E0B','#F86D11','#FCA223','#FFCB65']:
       ['#83301A','#E9510D','#FD7112','#FFAA27'];
   const levels=[[0,oct(r*.86,r*.90,r*.14)],[h*.30,oct(r*1.07,r*.61,r*.16)],
     [h*.64,oct(r*.58,r*.44,r*.10)],[h,oct(r*.052,r*.044,r*.011)]];
   const bend=.23+(rng(seed+9)-.5)*.39,dir=(rng(seed)-.5);
   const shape=levels.map(([y,poly])=>[y,poly.map(([x,z])=>[x+y*bend,z+dir*y*.36])]);
   const o=loft(inner?'Gold core of bent flame':'Saturated orange bent flame',shape,pal,inner?'core':'rim',flame,seed);
   o.position.set(x,inner?.035:0,z);o.rotation.y=rot;
 }
 let f=0;
 for(const [x,z,h,d,a] of [[.015,.007,.357,.147,.55],[-.106,.022,.313,.138,.18],[.111,-.079,.278,.126,-1.3],
   [.031,.146,.234,.116,.86],[-.121,-.091,.244,.112,1.66],[.173,.028,.191,.115,2.22],[-.170,.11,.164,.091,-1.60],[.075,.119,.228,.093,.92],[-.013,-.201,.221,.12,-.22],[.207,-.086,.12,.094,1.85],[-.181,.132,.097,.114,-.51]]){
   tongue(f++,x,z,h,d,a);tongue(f+31,x*.86,z*.85,h*.72,d*.68,a+.41,true);
 }
 for(let i=0;i<(detail?16:9);i++){
  const x=(rng(i+217)-.5)*.50,z=(rng(i*1.4+36)-.5)*.49,r=.027+.048*rng(i+55);
  const o=stone('Ember bed fragment under the fire',x,z,r*2.6,r*1.7,r*.80,rng(i)*4,i,true);
  const col=o.geometry.attributes.color;
  for(let j=0;j<col.count;j++){
    const t=rng(j*.41+i),b=new T.Color(i%3?'#512A24':'#A54A20').lerp(new T.Color('#FF6423'),.56*t);col.setXYZ(j,b.r,b.g,b.b);
  }
  o.position.y=.515;o.castShadow=false;
 }
 if(detail)for(let i=0;i<8;i++){
    const a=i*2.28,x=Math.sin(a)*(.06+.18*rng(i+82)),z=Math.cos(a)*(.11+.13*rng(i+35));
    const h=.050+.063*rng(i+71);
    tongue(i+87,x,z,h,.018+.018*rng(i+40),a+.5,i%3===1);
 }
 // Thin red-orange cores seated among angular charcoal, never floating over the footprint.
 for(let j=0;j<(detail?7:4);j++){
    const a=j*2.399,dist=.085+.200*rng(70+j),x=dist*Math.cos(a),z=dist*Math.sin(a);
    const r=.035+.014*rng(j+42);
    const chip=loft('Firelit charcoal chip under the split wood',[[.451,oct(r*2.34,r*1.80,r*.29)],
      [.534,oct(r*1.68,r*1.37,r*.24)]],j%2?['#522F22','#94552D']:['#583427','#AD6434'],'coal',g,j);
    chip.position.set(x,0,z);
 }
 if(batch){
   g.updateMatrixWorld(true);
   const inv=g.matrixWorld.clone().invert(),m=new T.Matrix4(),nm=new T.Matrix3(),v=new T.Vector3(),n=new T.Vector3();
   const map=new Map();
   for(const [o,key] of parts){
     const tag=[key,o.castShadow,o.receiveShadow,o.renderOrder].join('/');
     if(!map.has(tag))map.set(tag,{key,cast:o.castShadow,receive:o.receiveShadow,order:o.renderOrder,p:[],n:[],c:[],finish:[],names:[]});
     const a=map.get(tag),geo=o.geometry,pp=geo.attributes.position,nn=geo.attributes.normal,cc=geo.attributes.color;
     m.multiplyMatrices(inv,o.matrixWorld);nm.getNormalMatrix(m);
     for(let i=0;i<pp.count;i++){
       v.fromBufferAttribute(pp,i).applyMatrix4(m);a.p.push(v.x,v.y,v.z);
       n.fromBufferAttribute(nn,i).applyNormalMatrix(nm);a.n.push(n.x,n.y,n.z);a.finish.push(pp.getX(i),pp.getY(i),pp.getZ(i));
       a.c.push(cc.getX(i),cc.getY(i),cc.getZ(i));
     }
     a.names.push(o.name);o.removeFromParent();
   }
   // All construction groups are now empty; only the actual material batches travel to the planner.
   g.clear();
   for(const a of map.values()){
      const o=make(a.key+' · combined camp parts',a.p,a.n,a.c,a.key,g,a.finish);
      o.userData.partNames=a.names;o.castShadow=a.cast;o.receiveShadow=a.receive;o.renderOrder=a.order;
   }
 }
 if(batch)templates.set(detail,g);
 return batch?g.clone(true):g;
}
/**
 * Create one InstancedMesh per batch category across many camps.
 * transforms are pre-positioned THREE.Matrix4 tile transforms; the factory does not rescale tile units.
 * Preview-only diagnostics and individually editable parts are available through createArmyCamp11.
 */
export function instanceArmyCamp11(T,transforms,{detail=true}={}){
 if(!Array.isArray(transforms)||transforms.some(m=>!m?.isMatrix4))throw new TypeError('Provide a list of THREE.Matrix4 placements');
 const template=createArmyCamp11(T,{detail});
 const g=new T.Group();g.name='Instance group for Army Camp 11';if(!transforms.length)return g;
 template.updateMatrixWorld(true);
 const matrix=new T.Matrix4();
 template.traverse(part=>{
   if(!part.isMesh)return;
   const o=new T.InstancedMesh(part.geometry,part.material,transforms.length);
   o.name=part.name+' · placements';o.castShadow=part.castShadow;o.receiveShadow=part.receiveShadow;o.renderOrder=part.renderOrder;
   transforms.forEach((m,i)=>o.setMatrixAt(i,matrix.multiplyMatrices(m,part.matrixWorld)));
   o.instanceMatrix.needsUpdate=true;o.computeBoundingBox();o.computeBoundingSphere();g.add(o);
 });
 return g;
}
