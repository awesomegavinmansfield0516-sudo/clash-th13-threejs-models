// Original procedural display sculpture for the TH13 Elixir Collector.
// Factory is independent of the preview, public reference images and browser globals.
// Coordinates are tile units, Y up, with the front toward +Z.
export const elixirCollector15Spec=Object.freeze({id:'elixir-collector-15',level:15,townHall:13,footprint:Object.freeze([3,3]),front:'+Z',origin:Object.freeze([0,0,0]),unitsPerTile:1,states:Object.freeze(['full','inspection'])});
/**
 * Make a reusable 3×3 mesh group using the host application's Three.js instance.
 * Lower the mesh budget with detail:false. Set batch:false to edit named parts.
 * The inspection state is a reconstruction of another publicly shown static look.
 */
export function createElixirCollector15(T,{detail=true,state='full',batch=true}={}){
 if(state!=='full'&&state!=='inspection')throw new RangeError('state must be full or inspection');
 const g=new T.Group();g.name='Elixir Collector · Level 15';g.userData={...elixirCollector15Spec,state};
 const cache=new Map(),unit=new T.BoxGeometry(1,1,1);
 const mat=(color,r=.78,m=0,e=0)=>{const k=[color,r,m,e].join(':');if(!cache.has(k))cache.set(k,new T.MeshStandardMaterial({color,roughness:r,metalness:m,emissive:e?color:0,emissiveIntensity:e}));return cache.get(k);};
 const add=(n,geo,m,p,x=0,y=0,z=0)=>{const o=new T.Mesh(geo,m);o.name=n;p.add(o);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;return o;};
 const box=(n,w,h,d,x,y,z,c,p=g)=>{const o=add(n,unit,mat(c),p,x,y,z);o.scale.set(w,h,d);return o;};
 const oct=(w,d,c)=>[[-w/2+c,-d/2],[w/2-c,-d/2],[w/2,-d/2+c],[w/2,d/2-c],[w/2-c,d/2],[-w/2+c,d/2],[-w/2,d/2-c],[-w/2,-d/2+c]];
 const V=q=>q.map(a=>new T.Vector2(...a));
 // Small-scale breakup is procedural, with a world-independent part coordinate.
 function finish(m,type){
   m.userData.finishKind=type;
   m.customProgramCacheKey=()=>`elixir15-${type}`;
   const [amount,freq,ledge]=type==='stone'?[.079,34,.060]:
       type==='iron'?[.071,41,.057]:[.048,51,.072];
   m.onBeforeCompile=e=>{
     e.vertexShader=e.vertexShader.replace('#include <common>','#include <common>\n varying vec3 localFinish;')
       .replace('#include <begin_vertex>','#include <begin_vertex>\n localFinish = position;');
     e.fragmentShader=e.fragmentShader.replace('#include <common>',
       '#include <common>\n varying vec3 localFinish;\n float elH(vec3 p){return fract(sin(dot(p,vec3(117.16,83.29,41.21)))*4838.5453);}\n'+
       'float elNoise(vec3 p){vec3 i=floor(p), f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(mix(elH(i),elH(i+vec3(1,0,0)),f.x),mix(elH(i+vec3(0,1,0)),elH(i+vec3(1,1,0)),f.x),f.y),mix(mix(elH(i+vec3(0,0,1)),elH(i+vec3(1,0,1)),f.x),mix(elH(i+vec3(0,1,1)),elH(i+vec3(1,1,1)),f.x),f.y),f.z);}')
       .replace('#include <color_fragment>',`#include <color_fragment>\n vec3 f = localFinish * ${freq.toFixed(1)};
       float resolutionAttenuation = 1.0 - clamp(length(fwidth(f)) * 0.45, 0.0, 0.85);
       float pitted=elNoise(f);
       float abrasion=elNoise(localFinish*vec3(8.4,5.9,8.4));
       diffuseColor.rgb *= 1.0 + resolutionAttenuation*${amount.toFixed(3)}*(pitted-.55) + ${ledge.toFixed(3)}*(abrasion-.50);`);
   };
   return m;
 }
 function profile(n,pts,depth,b,material,x=0,y=0,z=0,p=g,holes=[]){
   const s=new T.Shape(V(pts));for(const q of holes)s.holes.push(new T.Path(V(q).reverse()));
   const shape=new T.ExtrudeGeometry(s,{depth,bevelEnabled:b>0,bevelThickness:b,bevelSize:b,bevelSegments:1,steps:1,curveSegments:5});
   const m=typeof material==='string'?mat(material):material;
   return add(n,shape,n.includes('forged eleven')?finish(m.clone(),'iron'):m,p,x,y,z);
 }
 function slab(n,w,d,h,x,y,z,b,c,p=g){
   const o=profile(n,oct(w,d,Math.min(.16,Math.min(w,d)*.18)),h,b,c,x,y,z,p);o.rotation.x=-Math.PI/2;return o;
 }
 function loft(n,levels,colors,p=g,bore=0){
   const poly=levels[0][1];
   const winding=poly.reduce((acc,[x,z],i)=>{const [xx,zz]=poly[(i+1)%poly.length];return acc+x*zz-z*xx;},0);
   if(winding<0)levels=levels.map(([y,pts])=>[y,pts.slice().reverse()]);
   const vs=[], cs=[];const push=(v,c,q=1)=>{vs.push(...v);const col=new T.Color(c).multiplyScalar(q);cs.push(col.r,col.g,col.b);};
   for(let j=0;j<levels.length-1;j++){
    const [y,l]=levels[j], [h,u]=levels[j+1];
    for(let i=0;i<l.length;i++){
     const k=(i+1)%l.length,c=colors[j];
     const zAvg=(l[i][1]+l[k][1])*.5,xAvg=(l[i][0]+l[k][0])*.5;
     const q=n.startsWith('Rounded but irregular')?
       .90+.47*Math.pow(Math.max(0,zAvg),2.0)-.11*Math.max(0,xAvg):
       [.82,.92,1.04,.93,1.00,.89,.96,.84][i%8];
     const a=[l[i][0],y,l[i][1]],b=[u[i][0],h,u[i][1]],d=[l[k][0],y,l[k][1]],e=[u[k][0],h,u[k][1]];
     for(const v of [a,b,e,a,e,d])push(v,c,q);
    }
   }
   if(bore>0){
     const radius=(levels.length>2?bore*1.035:bore);
     const getRing=(points,R)=>points.map(([x,z])=>{const len=Math.hypot(x,z);return [x*R/len,z*R/len];});
     for(let j=0;j<levels.length-1;j++){
       const [y,pl]=levels[j],[z,pu]=levels[j+1], lo=getRing(pl,j?radius:bore),hi=getRing(pu,j===levels.length-2?bore:radius);
       for(let i=0;i<lo.length;i++){
         const k=(i+1)%lo.length;
         const a=[lo[i][0],y,lo[i][1]],b=[hi[i][0],z,hi[i][1]],d=[lo[k][0],y,lo[k][1]],e=[hi[k][0],z,hi[k][1]];
         for(const v of [a,d,e,a,e,b])push(v,'#524742',.84);
       }
     }
     for(const at of [0,levels.length-1]){
       const [y,pl]=levels[at],line=getRing(pl,bore);
       for(let i=0;i<pl.length;i++){
         const j=(i+1)%pl.length,a=[pl[i][0],y,pl[i][1]], b=[pl[j][0],y,pl[j][1]],
           x=[line[i][0],y,line[i][1]],z=[line[j][0],y,line[j][1]];
         for(const v of (at?[a,x,z,a,z,b]:[a,z,x,a,b,z]))push(v,colors[at]);
       }
     }
   }else for(const index of [0,levels.length-1]){
    const [y,poly]=levels[index];const tris=T.ShapeUtils.triangulateShape(V(poly),[]);
    for(const tri of tris){
     const [a,b,c]=tri.map(i=>poly[i]);const area=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
     if((index>0&&area>0)||(index===0&&area<0))tri.reverse();
     for(const i of tri)push([poly[i][0],y,poly[i][1]],colors[index]);
    }
   }
   const geom=new T.BufferGeometry();geom.setAttribute('position',new T.Float32BufferAttribute(vs,3));geom.setAttribute('color',new T.Float32BufferAttribute(cs,3));geom.computeVertexNormals();
   if(bore>0)geom.userData.boreRadius=bore;
   const m = new T.MeshStandardMaterial({vertexColors:true,roughness:.74});
   const surface=n.includes('slate')?'stone':n.includes('brass')||n.includes('bronze')||n.includes('golden')?'gold':'';
   return add(n,geom,surface?finish(m,surface):m,p);
 }
 const gold='#A88438',glint='#DDB654',brass='#6B562D',violet='#724D7F';
 const N=detail?28:16;
 const cyl=(n,rt,rb,h,x,y,z,c,p=g,N0=N,m=.05)=>add(n,new T.CylinderGeometry(rt,rb,h,N0),typeof c==='string'?mat(c,.65,m):c,p,x,y,z);
 const ring=(n,r,t,x,y,z,c,p=g,N0=N)=>{const m=add(n,new T.TorusGeometry(r,t,detail?9:6,N0),mat(c,.55,.10),p,x,y,z);m.rotation.x=-Math.PI/2;return m;};
 const bottom=new T.Group();bottom.name='Grounded bevel-stone plinth with brass supports';bottom.scale.set(.935,1,.967);g.add(bottom);
 const blips=[1,.958,1.014,1.027,.976,1.019,1.008,.948,1.011,1.006,.956,1.019,1.018,.984,.968,.99];
 const rubble=(w,d,j=0)=>blips.map((n,i)=>{
   const a=i*Math.PI/8-.154;
   return [Math.sin(a)*w*.5*(1+j*(n-1)),Math.cos(a)*d*.5*(1+j*(n-1))];
 });
 loft('Rounded but irregular faceted slate base and chamfered top',[
  [.010,rubble(2.19,2.12,1)],[.028,rubble(2.29,2.19,1)],[.215,rubble(2.22,2.15,.72)],
  [.349,rubble(2.07,2.03,.65)],[.382,rubble(1.94,1.87,.65)]],
  ['#41454C','#818389','#767982','#7B7E87','#666B75'],bottom);
 // Small recessed oxblood liner visible in the slit beside the left column, not a full bright ring.
 const seamPlate=new T.Group();seamPlate.position.set(-.303,.365,.322);seamPlate.rotateY(-.5);bottom.add(seamPlate);
 slab('Small recessed oxblood mounting strip',.305,.396,.043,0,0,0,.013,'#703637',seamPlate);
 for(const [a,lift,size] of [[-2.70,0,.97],[-2.145,.031,.905],[-1.41,.019,.929],[-.696,0,.974],[.016,0,1.005],
    [.771,.019,.939],[1.515,.040,1.001],[2.34,.022,.94]]){
   const q=new T.Group();q.rotation.y=a;q.position.y=lift;q.scale.set(size,1.0,size);bottom.add(q);
   loft('Angled brass buttress with a warm beveled crown',[[.005,oct(.183,.297,.032)],[.055,oct(.201,.317,.039)],
    [.301,oct(.153,.193,.035)],[.397,oct(.151,.153,.025)],[.424,oct(.118,.108,.024)]]
     .map(([y,a])=>[y,a.map(([x,z])=>[x,z+1.232-y*.29-(z<0?.097*T.MathUtils.clamp((.426-y)/.122,0,1):0)])]),
     ['#754A25','#AC7529','#BC853A','#DCB552','#EBC666'],q);
 }
 for (const [x,z,yaw] of [[-.45,.88,-.36],[.14,.976,.12],[.70,.76,.55],[-.86,.49,-.79],[.50,-.86,2.60],[-.45,-.89,-2.63]]){
    const tone=x<-.2?'#646A74':x>.35?'#606673':'#727580';
    const stone=slab('Raised slotted castellated base block',.30,.23,.116,x,.294,z,.022,tone,bottom);
    stone.rotateZ(yaw);
 }
 const center=new T.Group();center.name='Center stepped elixir chamber';center.position.set(-.058,0,.043);center.scale.set(.90,1,.91);g.add(center);
 const chamberProfile=(n,levels,cols,bore=0)=>loft(n,levels.map(([y,w,d,c])=>[
    y-(y<.58?.056*(y/.58):0)+.13*Math.min(1,Math.max(0,(y-.55)/.57))-(y>1.55?(y-1.55)*.42:0),
    oct(w*(y>1.15?.89:.85),d*(y>1.15?.91:.84),c*.88)
 ]),cols,center,bore);
 chamberProfile('Dark sloped seat of central chamber',[[.251,1.30,1.27,.30],[.338,1.42,1.38,.31],[.430,1.36,1.30,.30]],['#473627','#785C2D','#987435']);
 chamberProfile('Lower cast-bronze plinth',[[.346,1.42,1.36,.29],[.455,1.24,1.22,.27],[.525,1.13,1.14,.22]],['#81612A','#9F7737','#C49942']);
 chamberProfile('Thin golden ledge under elixir glass',[[.488,1.14,1.12,.24],[.512,1.10,1.10,.22],[.535,1.05,1.07,.22]],['#986F25','#E0BE5B','#9F7937']);
 // Continuous rounded glass with hand-authored mesh shading, not an image or flattened decals.
 const k=detail?64:32, verts=[],rgb=[],tri=[];
 for(let j=0;j<9;j++){
    const f=j/8,y=.458+f*.760;
    const r=.417+.031*Math.sin(f*Math.PI*.90)-.019*Math.exp(-f*16)+.021*f;
    for(let i=0;i<=k;i++){
      const a=(i/k)*2*Math.PI,x=Math.sin(a),z=Math.cos(a),q=Math.pow(Math.pow(Math.abs(x),2.74)+Math.pow(Math.abs(z),2.74),-1/2.74);
      verts.push(r*x*q-.043,y,r*z*q+.037);
      const stripe=Math.exp(-((Math.atan2(Math.sin(a+.24),Math.cos(a+.24))/.16)**2));
      const fill=.42+.64*Math.sin(Math.PI*(.15+.71*f));
      const c=new T.Color('#763AA4').lerp(new T.Color('#B44BCA'),fill*.81);
      c.lerp(new T.Color('#CB94D6'),stripe*(.23+.19*Math.sin(f*Math.PI)));
      c.multiplyScalar(1-.38*Math.pow(1-Math.cos(a+.23),1.1)/2.14);
      rgb.push(c.r,c.g,c.b);
      if(j<8&&i<k){const u=j*(k+1)+i,v=u+k+1;tri.push(u,u+1,v,u+1,v+1,v);}
    }
 }
 const glassGeo=new T.BufferGeometry();
 glassGeo.setAttribute('position',new T.Float32BufferAttribute(verts,3));
 glassGeo.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
 glassGeo.setIndex(tri);glassGeo.computeVertexNormals();
 const full=state==='full';
 const optical = new T.MeshPhysicalMaterial({color:full?0xd8d1df:0xbacade,roughness:.37,metalness:.04,
      clearcoat:.42,clearcoatRoughness:.34,transparent:true,opacity:full?.14:.26,
      depthWrite:false,emissive:0x6e6b83,emissiveIntensity:.10,side:T.DoubleSide});
 const glass=add('Separate optical wall of the elixir receiver',glassGeo,optical,center);
 glass.castShadow=false;glass.receiveShadow=false;glass.renderOrder=4;
 if(full){
   const liquid=add('Three-dimensional inner plum liquid volume',glassGeo,
       new T.MeshPhysicalMaterial({vertexColors:true,roughness:.45,metalness:.00,clearcoat:.22,
         clearcoatRoughness:.34,emissive:0x63338b,emissiveIntensity:.22}),center);
   liquid.scale.set(.959,.997,.956);liquid.receiveShadow=false;liquid.castShadow=false;
   const surfaceMat=mat('#A35DA9',.46,.04,.13);
   add('Shallow liquid meniscus under the rim',
     new T.LatheGeometry([[0,1.140],[.324,1.141],[.383,1.148],[.423,1.173],
        [.431,1.172],[.429,1.143],[.403,1.120],[0,1.120]].map(a=>new T.Vector2(...a)),detail?32:19),
     surfaceMat,center);
 }
 if(state==='inspection'){
   const backwall=add('Curved rear inner lining of the partly clear tank',new T.CylinderGeometry(.425,.379,.613,
     N,1,true,Math.PI*.57,Math.PI*.86),mat('#61535D',.63,.08),center,0,.857,-.012);
   backwall.material.side=T.DoubleSide;
   const plate=new T.Group();plate.name='Lavender ring and recessed bronze center visible through glass';
   plate.position.set(0,.643,.120);plate.rotation.x=.345;center.add(plate);
   cyl('Cast brass tray seen through clear front glass',.365,.277,.145,0,-.042,0,'#C29A54',plate,detail?28:16);
   const ringGeo=new T.RingGeometry(.136,.311,detail?40:22);
   const o=add('Bright lavender inner ring seen through the partly clear pane',ringGeo,
      new T.MeshStandardMaterial({color:0xEB31E0,emissive:0xD741D5,emissiveIntensity:.86,roughness:.39,side:T.DoubleSide}),plate,0,.038,0);
   o.rotation.x=-Math.PI/2;
   const centerInsert=cyl('Visible recessed bronze center of receiver',.118,.138,.079,0,.047,0,'#9E7952',plate,9,.09);
   centerInsert.scale.set(1,.64,1); }
 for(const a of [-1.04,.85,2.14,-2.43]){
   const rail=new T.CatmullRomCurve3([
    [.470,.510],[.494,.551],[.518,.781],[.521,1.028],[.508,1.142]
   ].map(([r,y])=>new T.Vector3(r*Math.sin(a)-.041,y,r*Math.cos(a)+.027)));
   add('Curved pewter glass mullion',new T.TubeGeometry(rail,detail?18:10,.037,detail?9:6,false),
       mat(a<0?'#A2A9B2':'#727884',.49,.06),center);
 }
 chamberProfile('Round-edged joint between upper glass and cast lid',[[1.111,1.03,1.05,.20],[1.128,1.10,1.08,.22],
   [1.153,1.13,1.12,.25]],['#65606C','#53505C','#57545E'],.263);
 chamberProfile('Thick cast charcoal collar below the cap',[[1.022,1.19,1.17,.24],[1.078,1.28,1.24,.25],
   [1.169,1.40,1.36,.30],[1.248,1.42,1.36,.32]],['#34363E','#3B3B45','#3D3C42','#413C3A'],.265);
 chamberProfile('Chunky muted golden shoulder with brighter edge',[[1.187,1.39,1.34,.30],[1.237,1.53,1.47,.34],
  [1.544,1.62,1.54,.37],[1.573,1.59,1.51,.35],[1.612,1.49,1.44,.33]],['#805B27','#AF8739','#CA9B44','#E2BC64','#C2A053'],.263);
 chamberProfile('Graphite recessed band inside the shoulder',[[1.591,1.46,1.41,.33],[1.615,1.41,1.38,.31],[1.638,1.25,1.23,.28]],
   ['#433A32','#554940','#463E3A'],.261);
 chamberProfile('Thin inner gold rim around the throat',[[1.623,1.22,1.20,.27],[1.647,1.24,1.21,.29],[1.704,1.07,1.07,.25]],
   ['#A47D34','#D0A34A','#AF883B'],.260);
 chamberProfile('Beveled soot-colored bolted pipe flange',[[1.661,.94,.92,.21],[1.708,.98,.94,.22],[1.819,.87,.85,.19],
    [1.871,.80,.77,.18]],['#403F40','#353538','#6E655A','#4B4947'],.249);
 for(let j=0;j<8;j++){
   const a=(j+.5)*Math.PI/4;
   const x=Math.sin(a)*.349,z=Math.cos(a)*.337;
   cyl('Dark steel flange bolt mounting seat',.029,.035,.021,x,1.886,z,'#504844',center,7);
   cyl('Small warmed metal flange hex bolt',.023,.029,.026,x,1.902,z,'#A99A81',center,6);
 }
 // Rear feet and tube sockets are inferred from the visible tube endpoints.
 const cuff=(name,x,y,z,r,outer,p=g,shade='#746149')=>{
   const shape=new T.Shape(),hole=new T.Path();
   shape.absarc(0,0,outer,0,2*Math.PI,false);
   hole.absarc(0,0,r,0,2*Math.PI,true);shape.holes.push(hole);
   const m=add(name,new T.ExtrudeGeometry(shape,{depth:.067,bevelEnabled:true,bevelSize:.009,
     bevelThickness:.008,bevelSegments:1,curveSegments:detail?12:7}),mat(shade,.59,.14),p,x,y,z);
   m.rotation.x=-Math.PI/2;return m;
 };
 cuff('Separate dark machined pipe inlet with an open bore',-.095,1.883,.109,.205,.258,g,'#564D49');
 cuff('Hairline brass collar under the large inlet seal',-.095,1.875,.109,.209,.265,g,'#8B7545');
 for(const [x,z,top,r] of [[.075,-.609,1.424,.191],[.813,-.513,1.153,.204]]){
   cyl('Grounded rear receiver behind the fascia',r+.028,r+.056,top-.375,x,(top+.375)/2,z,'#434149',g,10);
   cyl('Lower cast seat fitted to the rear receiver',r+.061,r+.081,.093,x,.393,z,'#49464E',g,10);
   cuff('Banded rear iron return socket',x,top-.008,z,r-.008,r+.037,g,'#615651');
 }
 // Original rounded iron tee: two offset rear legs, then the third branch rolling into the lid.
 const branchMeta=[
   ['Rolls forward over the neck',[[-.095,1.905,.106],[-.084,2.045,.109],[-.042,2.134,.127],[.042,2.219,.082],[.138,2.300,-.073],[.123,2.374,-.244]],.215],
   ['Left rear return and crest',[[.075,1.231,-.609],[.087,1.651,-.609],[.093,1.973,-.593],[.086,2.263,-.542],[.098,2.413,-.463],[.110,2.487,-.333],[.160,2.371,-.221]],.198],
   ['Horizontal tee crossbar and right rear leg',[[.075,2.227,-.266],[.242,2.226,-.299],[.424,2.187,-.373],[.668,2.110,-.419],[.795,2.050,-.462],[.824,1.936,-.495],[.820,1.826,-.507],[.818,1.263,-.513],[.793,.987,-.508]],.207]
 ];
 function curve(q){return new T.CatmullRomCurve3(q.map(a=>new T.Vector3(...a)));}
 function seam(n,b,f,r,t,c){
     const m=add(n,new T.TorusGeometry(r,t,7,N),mat(c,.50,.13),g);
     m.position.copy(b.getPointAt(f));m.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),b.getTangentAt(f).normalize());
 }
 const steel=mat('#8D8692',.32,.08);
 // Open swept metal shells with a returned inner wall and solid end lips.
 function pipeShell(c,along,r,around,wall=.025,bulge=0){
   const outer=new T.TubeGeometry(c,along,r,around,false);
   const inside=new T.TubeGeometry(c,along,r-wall,around,false);
   const arr=[],normal=[],index=[];
   const len=outer.attributes.position.count,stride=around+1;
   const gainAt=f=>{
     const local=T.MathUtils.clamp((f-.047)/.55,0,1);
     return bulge*Math.pow(Math.sin(Math.PI*local),2);
   };
   const radiusDeltas=Array.from({length:along+1},(_,i)=>gainAt(i/along));
   const grads=radiusDeltas.map((_,i)=>{
     const a=Math.max(0,i-1),b=Math.min(along,i+1);
     return (radiusDeltas[b]-radiusDeltas[a])*along/((b-a)*c.getLength());
   });
   const axes=radiusDeltas.map((_,i)=>c.getTangentAt(i/along));
   const radial=new T.Vector3(),newNormal=new T.Vector3();
   for (const [i,m] of [outer,inside].entries()){
     const p=m.attributes.position,n=m.attributes.normal;
     for(let j=0;j<p.count;j++){
       const k=Math.floor(j/stride),delta=radiusDeltas[k];
       radial.fromBufferAttribute(n,j);
       arr.push(p.getX(j)+radial.x*delta,p.getY(j)+radial.y*delta,p.getZ(j)+radial.z*delta);
       newNormal.copy(radial).addScaledVector(axes[k],-grads[k]).normalize();
       const flip=i?-1:1;normal.push(newNormal.x*flip,newNormal.y*flip,newNormal.z*flip);
     }
     for(let k=0;k<m.index.count;k+=3){
       const a=m.index.getX(k),b=m.index.getX(k+1),c=m.index.getX(k+2);
       if(i)index.push(len+a,len+c,len+b);else index.push(a,b,c);
     }
   }
   const vert=(id,e)=>{
     const j=arr.length/3, p=3*id;
     arr.push(arr[p],arr[p+1],arr[p+2]);normal.push(e.x,e.y,e.z);return j;
   };
   for(const k of [0,along]){
     const n=c.getTangentAt(k===0?0:1).normalize().multiplyScalar(k===0?-1:1),offset=k*stride;
     for(let j=0;j<around;j++){
       const a=vert(offset+j,n),b=vert(offset+j+1,n),u=vert(len+offset+j,n),v=vert(len+offset+j+1,n);
       const A=new T.Vector3().fromArray(arr,a*3),B=new T.Vector3().fromArray(arr,b*3),U=new T.Vector3().fromArray(arr,u*3);
       if(B.sub(A).cross(U.sub(A)).dot(n)>0)index.push(a,b,u,b,v,u);
       else index.push(a,u,b,b,u,v);
     }
   }
   const result=new T.BufferGeometry();result.setAttribute('position',new T.Float32BufferAttribute(arr,3));
   result.setAttribute('normal',new T.Float32BufferAttribute(normal,3));result.setIndex(index);
   Object.assign(result.userData,{type:'hollow swept tube',outerRadius:r,wallThickness:wall,nativeRings:along+1,radiusDeltas,
     terminalPoints:[c.getPointAt(0).toArray(),c.getPointAt(1).toArray()]});
   outer.dispose();inside.dispose();return result;
 }
 const curves=branchMeta.map(([name,pts,r],branch)=>{
   const c=curve(pts),U=detail?44:24,V=detail?24:12;
   const gg=pipeShell(c,U,r,V,.025,branch===0?.010:0),P=gg.attributes.position,Nn=gg.attributes.normal,colors=[];
   const outerCount=(U+1)*(V+1);
   for(let i=0;i<P.count;i++){
     const f=Math.floor((i%outerCount)/(V+1))/U, nx=Nn.getX(i),ny=Nn.getY(i),nz=Nn.getZ(i);
     const front=Math.max(0,-nx*.29+ny*.62+nz*.72);
     const C=new T.Color(branch===1?'#746E79':branch===2?'#756F79':'#938C98').multiplyScalar(.75+.37*front+.18*ny);
     const flash=Math.pow(front,2.24)*(.36+.42*Math.pow(Math.sin(f*Math.PI),.72));
     C.lerp(new T.Color(branch===2?'#CBBDB5':'#C6BDBD'),flash*(branch===2?.79:.74));
     if(branch===2){
       const d=T.MathUtils.smoothstep(f,.54,.78);C.multiplyScalar(1-.195*d);
       const bright=Math.exp(-Math.pow((f-.272)/.133,2))*Math.pow(Math.max(0,nz*.53+ny*.76-nx*.27),2.0);
       C.lerp(new T.Color('#E8DDD1'),.60*bright);
     }
     if(i>=outerCount&&i<outerCount*2)C.multiplyScalar(.40);
     colors.push(C.r,C.g,C.b);
   }
   gg.setAttribute('color',new T.Float32BufferAttribute(colors,3));
   const tube=add(name,gg,new T.MeshPhysicalMaterial({vertexColors:true,roughness:.44,metalness:.09,clearcoat:.21}),g);
   if(branch===0)tube.receiveShadow=false; // The close flange's own thin seam should not alias across the silver.
   return c;
 });
 for(const [i,f,r] of [[0,.598,.217],[0,.618,.216],[1,.80,.198],[2,.257,.208],[2,.290,.209]]){
   seam('Pressed joint seam',curves[i],f,r,i===2?.006:.009,i===2?'#777175':'#5E555A');
   seam('Small raised seam lip',curves[i],f+.013,r+.001,i===2?.006:.008,i===2?'#B3A8A8':'#93898B');
 }
 const hexDock=new T.Group();hexDock.name='Golden service plug seated on the elbow';
 const dockingAt=.824,pivot=curves[0].getPointAt(dockingAt),t=curves[0].getTangentAt(dockingAt).normalize();
 const up=new T.Vector3(-.10,.64,.77);
 up.addScaledVector(t,-up.dot(t)).normalize();
 hexDock.position.copy(pivot).addScaledVector(up,.198);
 hexDock.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),up);
 hexDock.userData.seatsAt=pivot.toArray();
 g.add(hexDock);
 cyl('Saddle seat recessed into the silver elbow',.124,.137,.048,0,.018,0,'#746044',hexDock,detail?18:12,.11);
 const plugOct=r=>Array.from({length:8},(_,i)=>{
   const a=(i+.5)*Math.PI/4;return [r*Math.cos(a),r*Math.sin(a)];
 });
 const inset=profile('Cast chamfered gold rim with a recessed center',plugOct(.143),.043,.009,
     '#E3B345',0,.021,0,hexDock,[plugOct(.115)]);
 inset.rotateX(-Math.PI/2);inset.receiveShadow=false;
 const seat=profile('Satin eight-sided plate recessed inside its raised edge',plugOct(.105),.021,.004,
     mat('#F1B74A',.52,.09,.065),0,.036,0,hexDock);
 seat.rotateX(-Math.PI/2);seat.receiveShadow=false;
 cyl('Small dark retaining gasket beneath service plug',.145,.152,.019,0,.018,0,'#6F5632',hexDock,8,.09);
 // Unequal side modules and two prominent black valve wheels.
 for(const [side,xx,zz,r,h] of [[-1,-.807,-.049,.257,1.526],[1,.679,.237,.258,1.095]]){
   const q=new T.Group();q.name=side<0?'Tall left brass valve housing':'Lower right purple satellite receiver';
   q.position.set(xx,0,zz);g.add(q);
   cyl('Dark rounded root of smaller collector column',r*.87,r*.98,.298,0,.413,0,brass,q,9);
   cyl('Brass polygonal mid-body',r,r,.472,0,side>0?.752:.797,0,side>0?violet:brass,q,9);
   cyl('Lower gold ring around side column',r*1.095,r*1.001,.092,0,.593,0,gold,q,9);
   cyl('Bright stepped lip of side column',r*1.088,r*1.008,.105,0,h-.103,0,glint,q,9);
   cyl('Gold top plate on side vessel',r*.965,r*1.061,.089,0,h-.029,0,gold,q,9);
   if(side<0){
     const littleBend=curve([[0,h-.11,0],[0,h+.076,-.014],[.035,h+.201,-.018],
         [.090,h+.228,-.074],[.204,h+.216,-.139],[.371,h+.158,-.191]]);
     add('Rounded silver elbow above gold side collar',pipeShell(littleBend,detail?25:15,.179,detail?16:10,.025),
       mat('#858692',.44,.08),q);
     cyl('Additional brass belt around rear canister',r*1.058,r*1.026,.062,0,h-.24,0,gold,q,9);
     cyl('Second stepped band on left reservoir',r*1.045,r*1.032,.049,0,h-.408,0,'#AA8845',q,9);
   }else{
     const smallElbow=curve([[.007,.907,-.056],[.113,1.090,-.027],[.118,1.290,-.056],
       [.076,1.354,-.106],[-.005,1.389,-.172],[-.127,1.351,-.227]]);
     add('Rounded pewter return behind right-side standpipe',pipeShell(smallElbow,detail?24:14,.143,detail?16:10,.021),steel,q);
     const pr=[[.081,0],[.085,.021],[.082,.482],[.088,.494],[.085,.521],[.068,.533],[.057,.522],[.055,.505],[.054,.396],[0,.396]];
     add('Short open bronze standpipe with a dark bore',new T.LatheGeometry(pr.map(a=>new T.Vector2(...a)),N),
       mat('#764A27',.64,.10),q,-.163,h+.011,.314);
     ring('Warm narrow lip around open standpipe',.072,.008,-.163,h+.536,.314,'#AE8151',q);
     const bracket=slab('Chamfered gold service bracket behind standpipe',.095,.118,.318,.104,h+.074,.092,.018,'#B99549',q);
     bracket.rotateZ(-.077);
     slab('Beveled gold shoulder below standpipe',.471,.519,.071,0,h-.042,.098,.020,'#C19945',q);
     cyl('Rounded gold step around the purple satellite pane',r*1.096,r*1.033,.049,0,.589,0,'#AC8940',q,9);
     for(const [zz,xx] of [[.237,-.072],[.009,.238],[-.217,-.087]])
       box('Pewter trim line on smaller purple chamber',.044,.240,.047,xx,.748,zz,'#868194',q);
   }
   const wheel=new T.Group();wheel.name='Side valve wheel';
   wheel.position.set(side*(side<0?.305:.055),side<0?1.259:.473,side<0?.073:.503);
   wheel.rotation.set(side<0?.13:.15,side*(side<0?1.235:.14),side<0?-.1:-.11);q.add(wheel);if(side>0)wheel.scale.setScalar(1.08);
   // A steel seat and axle carry each separate wheel into the side casting.
   const axis=new T.Vector3(0,0,1).applyQuaternion(wheel.quaternion);
   const lateral=new T.Vector3(wheel.position.x,0,wheel.position.z).normalize();
   const base=lateral.clone().multiplyScalar(r*.92).setY(wheel.position.y);
   const nose=wheel.position.clone().addScaledVector(axis,-.036);
   const innerBearing=nose.clone().addScaledVector(axis,-.120);
   const shaft=(name,A,B,R,shade)=>{
      const m=A.clone().lerp(B,.5),vector=B.clone().sub(A);
      const o=cyl(name,R*.94,R,vector.length()+.006,m.x,m.y,m.z,shade,q,detail?14:9,.09);
      o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),vector.normalize());return o;
   };
   shaft('Valve bearing socket sunk into side canister',base.clone().addScaledVector(lateral,-.021),innerBearing,.092,'#665337');
   shaft('Dark valve axle connecting the wheel to its bearing',innerBearing,nose.clone().addScaledVector(axis,.080),.054,'#36353C');
   const saddle=shaft('Narrow retaining sleeve at valve hub',nose.clone().addScaledVector(axis,-.091),
       nose.clone().addScaledVector(axis,.023),.078,'#524950');saddle.geometry.computeBoundingBox();
   const toothP=[];
   for(let j=0;j<11;j++)for(const [r,k] of [[.189,.00],[.227,.21],[.227,.62],[.188,.84]]){
      const a=(j+k)*Math.PI*2/11;toothP.push([Math.cos(a)*r,Math.sin(a)*r]);
   }
   const inner=Array.from({length:detail?24:16},(_,i)=>{
      const a=i/(detail?24:16)*2*Math.PI;return [.127*Math.cos(a),.127*Math.sin(a)];
   });
   profile('Single bevel-forged eleven-tooth black valve wheel',toothP,.073,.013,
       '#4E484A',0,0,-.022,wheel,[inner]);
   const m=ring('Forged side lip of the valve wheel',.171,.018,0,0,.053,'#635A5D',wheel);
   m.rotation.x=0;
   for(let i=0;i<3;i++){
      const a=i*Math.PI*2/3+.17;const o=box('Valve spokes in triangular arrangement',.039,.17,.080,
          -.067*Math.sin(a),.067*Math.cos(a),-.001,'#30313A',wheel);o.rotation.z=a;
   }
   const hub=cyl('Darker valve hub seat',.093,.104,.099,0,0,.033,'#39373A',wheel,12,.10);hub.rotation.x=Math.PI/2;
   const plug=cyl('Gold nut in valve center',.073,.091,.083,0,0,.080,'#B98937',wheel,6,.11);plug.rotation.x=Math.PI/2;
   const face=cyl('Inset gold nut face',.063,.074,.017,0,0,.132,'#D1A64E',wheel,6,.09);face.rotation.x=Math.PI/2;
 }
 if(batch){
   g.updateMatrixWorld(true);
   const batchMap=new Map(),inv=g.matrixWorld.clone().invert();
   g.traverse(o=>{
     if(!o.isMesh||o.children.length||Array.isArray(o.material)||(o.geometry.userData.wallThickness||o.geometry.userData.boreRadius))return;
     const m=o.material;
     if(m.transparent||m.isMeshPhysicalMaterial||m.userData.finishKind||m.map||m.side!==T.FrontSide)return;
     const key=[m.roughness,m.metalness,m.emissive.getHex(),m.emissiveIntensity,o.castShadow,o.receiveShadow].join(':');
     if(!batchMap.has(key))batchMap.set(key,[]);
     batchMap.get(key).push(o);
   });
   for(const list of batchMap.values()){
     if(list.length<2)continue;
     const first=list[0],positions=[],normals=[],colors=[],indices=[];
     const v=new T.Vector3(),n=new T.Vector3(),matrix=new T.Matrix4(),normal=new T.Matrix3();
     for(const part of list){
       const geo=part.geometry,P=geo.attributes.position,N=geo.attributes.normal,C=geo.attributes.color;
       const m=part.material,offset=positions.length/3;
       matrix.multiplyMatrices(inv,part.matrixWorld);normal.getNormalMatrix(matrix);
       for(let j=0;j<P.count;j++){
         v.fromBufferAttribute(P,j).applyMatrix4(matrix);positions.push(v.x,v.y,v.z);
         n.fromBufferAttribute(N,j).applyNormalMatrix(normal);normals.push(n.x,n.y,n.z);
         const use=Boolean(m.vertexColors&&C),c=m.color;
         colors.push(c.r*(use?C.getX(j):1),c.g*(use?C.getY(j):1),c.b*(use?C.getZ(j):1));
       }
       for(let j=0;j<(geo.index?.count??P.count);j++)indices.push(offset+(geo.index?geo.index.getX(j):j));
       part.removeFromParent();
     }
     const geo=new T.BufferGeometry();
     geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));
     geo.setAttribute('normal',new T.Float32BufferAttribute(normals,3));
     geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.setIndex(indices);
     geo.computeBoundingBox();geo.computeBoundingSphere();
     const m=first.material.clone();m.color.set(0xffffff);m.vertexColors=true;
     const o=add(first.name+' · combined solids',geo,m,g);
     o.castShadow=first.castShadow;o.receiveShadow=first.receiveShadow;o.userData.parts=list.map(v=>v.name);
   }
 }
 return g;
}
