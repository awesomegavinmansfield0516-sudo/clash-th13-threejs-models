// TH13 original procedural rebuild. No game art is sampled by the asset.
export const townHall13Spec=Object.freeze({id:'town-hall-13',townHall:13,footprint:[4,4],front:'+Z',origin:[0,0,0],state:'idle'});
export function createTownHall13(T,{detail=true}={}){
 const g=new T.Group();g.name='Town Hall 13 · idle';g.userData={...townHall13Spec};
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
 const stone=['#3C403F','#424656','#525467','#535369','#626476'];
 const pierAsh=['#89899D','#73778D','#9A99AB'];
 const teal='#137D88', tealDark='#1B6269',tealLip='#36A3AF',plum='#733C69',coal='#263238';
 const rand=(()=>{let seed=13;return()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)})();
 // Cobalt inset channel is continuous under the controlled discontinuities in the stone rim.
 slab('Dark irregular foundation',3.54,3.54,.107,0,.016,0,.015,stone[0]);
 slab('Inset blue ice channel',3.57,3.57,.067,0,.131,0,.020,mat('#486DFC',.35,.0,.34));
 for(let s=0;s<4;s++){
   const side=new T.Group();side.rotation.y=s*Math.PI/2;g.add(side);
   for(let j=0;j<7;j++){
     const x=(j-3)*.493;if(s===0&&Math.abs(x)<.69)continue;
     const o=slab('Irregular perimeter stone',.425+rand()*.061,.230+rand()*.141,.148+rand()*.08,x,.072,1.764+rand()*.019,.036,stone[(j+s)%stone.length],side);
     o.rotateZ((rand()-.5)*.28);
     if((j+s)%2===0){
       const shard=slab('Small angular ice facet inside perimeter',.259,.249,.051,x+.031,.177,1.574,.014,['#6382FF','#476DDF','#6A8DFF'][(j+s)%3],side);
       shard.rotateZ((rand()-.5)*.61);
       if(detail)slab('Broken cyan ice shard',.149,.139,.054,x+.050,.224,1.617,.016,'#87B0FE',side);
     }
   }
   const end=slab('Chamfered corner key stone',.496,.457,.166,1.687,.072,1.687,.046,stone[2],side);end.rotateZ(.15);
   slab('Punched violet corner stone',.225,.223,.102,1.742,.214,1.755,.029,plum,side);
 }
 // Interior mass with separate facade jambs; the entry is actually inset.
 slab('Lower slate building core',2.705,2.68,1.49,0,.203,-.04,.035,'#404456');
 slab('Upper teal main cornice foundation',3.13,3.12,.45,0,1.916,0,.055,tealDark);
 slab('Violet rim below the roof boards',2.576,2.586,.143,0,2.467,0,.034,plum);
 for(const x of [-1,1])for(const z of [-1,1]){
   const p=new T.Group();p.position.set(x*1.147,0,z*1.154);p.rotation.y=x===1&&z===1?0:x===1?Math.PI/2:z===-1?Math.PI:-Math.PI/2;g.add(p);
   loft('Dark splayed corner boot',[[.165,oct(.801,.787,.130)],[.287,oct(.773,.756,.12)],[.763,oct(.478,.483,.082)],[.812,oct(.482,.484,.079)]],[stone[0],stone[1],stone[2],stone[1]],p);
   slab('Recessed purple boot collar',.489,.493,.126,0,.780,0,.016,'#5E3453',p);
   loft('Ashlar tower shaft',[[.896,oct(.481,.489,.074)],[1.844,oct(.492,.494,.071)],[2.214,oct(.516,.514,.075)]],[pierAsh[1],pierAsh[0],pierAsh[2]],p);
   for(const off of [-1,1]){
     const a=new T.Group();a.position.set(off*.292,0,.246);a.rotation.y=off*.38;p.add(a);
     loft('Angular masonry toe',[[.167,oct(.346,.352,.064)],[.234,oct(.350,.347,.060)],[.624,oct(.243,.252,.042)],[.726,oct(.192,.193,.031)]],[stone[0],stone[1],stone[3],stone[2]],a);
     const gl=profile('Black cutout in masonry toe',[[-.052,.403],[.052,.407],[.043,.484],[-.064,.490]],.015,.004,'#263841',0,0,.164,a);gl.rotation.x=-.074;
   }
   for(let i=0;i<2;i++)slab('Pale cap ashlar course',.662+i*.022,.644+i*.018,.184,0,2.066+i*.194,0,.025,pierAsh[i],p);
   const cutCrown=oct(.805,.794,.142);
   loft('Black crown casing',[[2.427,oct(.675,.675,.128)],[2.471,cutCrown],[2.800,oct(.854,.855,.124)],[2.861,oct(.815,.811,.136)]],
    ['#2A3439','#20292F','#38454B','#465259'],p);
   const across=[
     [-.569,.025],[-.544,-.163],[-.351,-.309],[-.114,-.144],[.087,-.150],[.352,-.315],
     [.548,-.175],[.577,.038],[.409,.184],[.111,.321],[-.106,.320],[-.410,.190]
   ];
   const shape=across.map(([u,v])=>[(u*1.085+v)*Math.SQRT1_2,(v-u*1.085)*Math.SQRT1_2]);
   const icy=fac=>shape.map(([a,b])=>[fac*a-.049,fac*b-.049]);
   const glacier=loft('Broad overhanging angulated glacier',[[2.654,icy(.934)],[2.741,icy(1.015)],[2.918,icy(1.038)],[2.981,icy(.969)]],['#5074CF','#75B8FB','#9BD7FF','#9FD9FF'],p);
   glacier.material.onBeforeCompile=shader=>{
     shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 fr;').replace('#include <begin_vertex>','#include <begin_vertex>\nfr=position;');
     shader.fragmentShader=shader.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 fr;
float frost(vec3 p) {return fract(sin(dot(p,vec3(13.173,37.17,189.91)))*43758.54);}
float grain(vec3 p) {
 vec3 i=floor(p),f=fract(p); f=f*f*(3.0-2.0*f);
 return mix(mix(mix(frost(i),frost(i+vec3(1,0,0)),f.x),mix(frost(i+vec3(0,1,0)),frost(i+vec3(1,1,0)),f.x),f.y),
 mix(mix(frost(i+vec3(0,0,1)),frost(i+vec3(1,0,1)),f.x),mix(frost(i+vec3(0,1,1)),frost(i+vec3(1,1,1)),f.x),f.y),f.z);
}`).replace('#include <color_fragment>','#include <color_fragment>\nfloat mottle=grain(fr*17.0); diffuseColor.rgb*=0.86+0.26*mottle; diffuseColor.rgb+=vec3(.002,.009,.016)*pow(grain(fr*46.0),3.0);');
   };
   glacier.material.customProgramCacheKey=()=> 'th13-frost-a';
   for(let i=0;i<2;i++){
     let path=[[-.302,.367],[-.289,.449],[-.176,.467],[.274,.467],[.429,.354],[.450,.244],[.372,.215],[.257,.345]];
     if(i)path=path.map(([x,z])=>[z,x]).reverse();
     loft('External dark roof angle guard',[[2.538,path],[2.812,path],[2.874,path.map(([x,z])=>[x*.995,z*.995])]],['#253033','#31404A','#44535A'],p);
   }
 }
 // Two raised teal bands sweep across the doorway and continue across the other walls.
 for(let side=0;side<4;side++){
  const p=new T.Group();p.rotation.y=side*Math.PI/2;g.add(p);
  for(const [y,t,d,c,rise] of [[1.661,.233,.207,teal,.283],[2.078,.213,.202,teal,.245]]){
   const shape=[];const n=17;
   for(let i=0;i<=n;i++){const x=-1.415+i*(2.830/n);shape.push([x,y+t+rise*Math.sqrt(Math.max(0,1-(x/1.453)**2))]);}
   for(let i=n;i>=0;i--){const x=-1.415+i*(2.830/n);shape.push([x,y+rise*Math.sqrt(Math.max(0,1-(x/1.453)**2))]);}
   profile('Carved sweeping turquoise fascia',shape,d,.038,c,0,0,1.374,p);
   if(detail){const trim=shape.slice(0,n+1).map(([x,h])=>new T.Vector3(x,h-.054,1.374+d+.018));
    add('Thin raised turquoise beading',new T.TubeGeometry(new T.CatmullRomCurve3(trim),24,.020,6,false),mat(tealLip),p);}
  }
  if(side===0){
   const a=.566,y=.905;
   const arched=(r)=>Array.from({length:15},(_,k)=>[r*Math.cos(k*Math.PI/14),y+r*Math.sin(k*Math.PI/14)*.87]);
   profile('Pale ashlar arch with open mouth',arched(a+.183).concat([[-a-.183,.346],[-a,.346]],arched(a).reverse(),[[a,.346],[a+.183,.346]]),
    .157,.018,'#737386',0,0,1.467,p);
   for(let i=-3;i<=3;i++){
    const x=i*.143,h=.53+.473*Math.sqrt(Math.max(0,1-(x/.572)**2));
    profile('Gold-brown recessed door board',oct(.132,h,.013),.045,.023,mat(['#805520','#94642B','#AA7839'][(i+3)%3],.75,0,.09),x,h/2+.36,1.456,p);
   }
   const ramp=new T.Group();ramp.position.set(0,.222,1.652);ramp.rotation.x=.264;p.add(ramp);
   for(let j=0;j<8;j++)slab('Teal doorway ramp plank',.887+j*.015,.091,.040,0,.004,-.305+j*.082,.009,['#2D8390','#2A909D','#20818D'][j%3],ramp);
   for(const x of [-.597,.597]){const r=slab('Ashlar ramp rail',.226,.700,.099,x,.193,1.601,.034,stone[3],p);r.rotation.x=-Math.PI/2+.224;}
   for(const [x,y,w,h,c] of [[-.149,2.065,.29,.392,'#AA7933'],[.153,2.159,.272,.366,'#BF8D3C']]){
    const crest=profile('Split gold heraldry',[[-w*.51,h*.46],[w*.5,h*.5],[w*.43,-h*.37],[-w*.30,-h*.5]],.132,.024,mat(c,.51,.23),x,y,1.619,p);crest.rotation.z=x*1.04;
   }
  } else {
   const shield=[[ -.340,.200],[-.277,.314],[.264,.310],[.345,.219],[.309,-.173],[.188,-.289],[-.261,-.250]];
   profile('Raised dark central wall shield',shield,.103,.036,coal,-.142,1.971,1.591,p);
   profile('Inset purple-gray shield face',shield.map(([x,y])=>[x*.77,y*.79]),.024,.018,'#495461',-.142,1.972,1.701,p);
   for(const x of [-.659,.537]){
    profile('Dark oblong projecting window surround',oct(.318,.577,.070),.120,.027,'#364549',x,.928,1.434,p);
    profile('Gold window frame',oct(.170,.387,.049),.032,.016,'#A47C40',x,.946,1.570,p);
    profile('Tiny yellow light slit',oct(.058,.254,.023),.015,.009,mat('#F3B85B',.5,0,.35),x,.949,1.610,p);
   }
  }
 }
 // Steep four-sided crown, actually modeled as sloping teak-seamed teal boards.
 const roofB='#1D8B96', roofDark='#17636E';
 const roof=new T.Group();roof.position.y=2.567;g.add(roof);
 loft('Deep teal underlay between roof boards',[[0,oct(2.505,2.505,.067)],[.878,oct(.042,.042,.008)]],['#21505A','#236F7A'],roof);
 for(let s=0;s<4;s++){
   const f=new T.Group();f.rotation.y=s*Math.PI/2;roof.add(f);
   const P=(u,v)=>{
    const width=1.229*(1-v)+.015*v;
    return [u*width,Math.pow(v,.88)*1.264+.018*Math.sin(Math.PI*v),width+.013*Math.sin(Math.PI*v)];
   };
   for(let j=0;j<6;j++){
     const l=-1+j/3+.005,r=-1+(j+1)/3-.005;
     const pts=[P(l,0),P(r,0),P(r,.50),P(r,1),P(l,1),P(l,.50)];
     
     const positions=[];for(const tri of [[0,1,2],[0,2,5],[5,2,3],[5,3,4]])for(const k of tri)positions.push(...pts[k]);
     const geom=new T.BufferGeometry();geom.setAttribute('position',new T.Float32BufferAttribute(positions,3));geom.computeVertexNormals();
     const col=[roofB,'#2898A4',roofB,'#17818E','#238F9C',roofDark][j];
     const m=mat(col,.73);m.side=T.DoubleSide;add('Scored individual teal roof face',geom,m,f);
     if(detail&&j%2===0&&j!==0){
       const pp=[.12,.24,.36,.49,.60].map((v,i)=>{const q=P(l+.085+.012*Math.sin(i*2+j),Math.min(v,.61));q[1]+=.018;q[2]+=.008;return new T.Vector3(...q);});
       add('Fine seam on a painted roof board',new T.TubeGeometry(new T.CatmullRomCurve3(pp),15,.011,5,false),mat('#166977'),f);
     }
   }
   const trim=[];for(let i=0;i<=12;i++){const q=P(1,i/12);q[1]+=.024;q[2]+=.017;trim.push(new T.Vector3(...q));}
   add('Raised teal hip on roof ridge',new T.TubeGeometry(new T.CatmullRomCurve3(trim),20,.032,8,false),mat('#147784'),f);
   for(const x of [-.519,.574]){const clamp=slab('Paired dark roof catch',.270,.267,.079,x,.195,1.026,.020,coal,f);clamp.rotation.x=-Math.PI/2+.64;
     const metal=slab('Small graphite catch stripe',.266,.066,.056,x,.245,1.021,.014,'#515E61',f);metal.rotation.x=-Math.PI/2+.64;}
   const corner=slab('Violet roof attachment at corner',.303,.307,.182,1.081,-.009,1.081,.034,plum,f);corner.rotateZ(.30);
 }
 slab('Small teal crown seal',.119,.115,.072,0,3.780,0,.010,'#278F98');
 g.scale.set(.987,1,.987);
 return g;
}
