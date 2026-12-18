// Air Sweeper 7 – original, texture-free procedural geometry for War Base Lab.
// One unit per tile. Y up, origin at center/ground. The nozzle points along +Z.
export const airSweeper7Spec=Object.freeze({id:'air-sweeper-7',level:7,townHall:13,placements:2,footprint:Object.freeze([2,2]),front:'+Z',origin:Object.freeze([0,0,0]),rotationSteps:8});
const storage=new WeakMap(),PI=Math.PI,canonicalYaw=.136,modelScale=.815;
const families=Object.freeze({iron:[.54,.18],plate:[.66,.085],gold:[.60,.095],red:[.81,.018]});
function generate(T,F){
 const out=new Map(Object.keys(families).map(k=>[k,{p:[],n:[],c:[]}]));
 const Root=new T.Matrix4().makeRotationY(-canonicalYaw).scale(new T.Vector3(modelScale,modelScale,modelScale));
 const Id=new T.Matrix4(),Y=new T.Vector3(0,1,0);
 const V=(x,y,z)=>new T.Vector3(x,y,z), color=(s)=>new T.Color(s);
 const mat=(x=0,y=0,z=0,rx=0,ry=0,rz=0)=>new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,ry,rz,'YXZ')).setPosition(x,y,z);
 const mx=(a,b)=>a.clone().multiply(b);
 const oct=(w,d,c)=>[[-w/2+c,-d/2],[w/2-c,-d/2],[w/2,-d/2+c],[w/2,d/2-c],[w/2-c,d/2],[-w/2+c,d/2],[-w/2,d/2-c],[-w/2,-d/2+c]];
 const rect=(w,d)=>[[-w/2,-d/2],[w/2,-d/2],[w/2,d/2],[-w/2,d/2]];
 function write(k,a,b,c,co,m,normals=null,expect=null){
  let p=[a,b,c];const raw=b.clone().sub(a).cross(c.clone().sub(a));
  if(raw.lengthSq()<1e-14)return;
  let ns=normals??[raw.clone().normalize(),raw.clone().normalize(),raw.clone().normalize()];
  if(expect&&raw.dot(expect)<0){p=[a,c,b];ns=normals?[ns[0],ns[2],ns[1]]:ns.map(n=>n.clone().negate());}
  const o=out.get(k),world=Root.clone().multiply(m),nm=new T.Matrix3().getNormalMatrix(world);
  const cs=Array.isArray(co)?co:[co,co,co];
  for(let i=0;i<3;i++){
   const j=p[i]===b?1:p[i]===c?2:0;
   o.p.push(...p[i].clone().applyMatrix4(world).toArray());o.n.push(...ns[i].clone().applyNormalMatrix(nm).toArray());o.c.push(...cs[j].toArray());
  }
 }
 function loft(k,L,m=Id,{cap=true,variety=.06,paint=null,heightAt=()=>0,vertex=()=>1}={}){
  const orient=(p,i)=>V(p[(i+1)%p.length][1]-p[i][1],0,p[i][0]-p[(i+1)%p.length][0]);
  for(let j=0;j<L.length-1;j++){
   const [y,a,c]=L[j],[yy,b,cc]=L[j+1];
   for(let i=0;i<a.length;i++){
    const q=(i+1)%a.length;
    const interp=(pt,base,j,i)=>V(pt[0],base+heightAt(base,pt,j,i),pt[1]);
    const u=interp(a[i],y,j,i),v=interp(a[q],y,j,q),w=interp(b[i],yy,j+1,i),s=interp(b[q],yy,j+1,q);
    const f=1+variety*[.13,.84,-.24,-.55,-.19,.33,.83,.21][i%8];
    const e=orient(a,i);
    const light=paint?paint(e.clone().normalize(),i,j):1;
    const ca=color(c).multiplyScalar(f*light),cb=color(cc).multiplyScalar(f*light);
    const tint=(c,p,d,k)=>c.clone().multiplyScalar(vertex(p,d,k,i));
    const c1=tint(ca,u,j,i),c2=tint(ca,v,j,q),c3=tint(cb,w,j+1,i),c4=tint(cb,s,j+1,q);
    write(k,u,v,w,[c1,c2,c3],m,null,e);write(k,v,s,w,[c2,c4,c3],m,null,e);
   }
  }
  if(cap)for(const [j,e] of [[0,V(0,-1,0)],[L.length-1,Y]]){
   const [y,p,c]=L[j],ps=p.map(([x,z],i)=>V(x,y+heightAt(y,[x,z],j,i),z));
   for(const [a,b,d] of T.ShapeUtils.triangulateShape(p.map(p=>new T.Vector2(...p)),[]))write(k,ps[a],ps[b],ps[d],color(c),m,null,e);
  }
 }
 function beveled(k,w,d,h,b,c,m){
  if(!F){loft(k,[[-h/2,rect(w,d),c[0]],[h/2-b*.55,rect(w,d),c[1]],[h/2,rect(w-b,d-b),c[2]]],m);return;}
  const c1=Math.min(w,d)*.11,shape=(a)=>oct(w-2*a,d-2*a,Math.max(c1-a*.51,.004));
  loft(k,[[-h/2,shape(b),c[0]],[-h/2+b,shape(0),c[1]],[h/2-b,shape(0),c[1]],[h/2,shape(b*.7),c[2]]],m);
 }
 // Circular geometry uses smoothed arcs and hard normals between profiled bands.
 function spin(k,P,m=Id,N=F?32:12,phase=0,paint=null,warp=null){
  const normal=(a,dr,dy)=>V(Math.sin(a)*dy,-dr,Math.cos(a)*dy).normalize();
  for(let j=0;j<P.length-1;j++){
   const [r,y,c]=P[j],[rr,yy,cc]=P[j+1],dr=rr-r,dy=yy-y;
   if(Math.abs(dr)+Math.abs(dy)<1e-7)continue;
   for(let i=0;i<N;i++){
    const a=phase+i*2*PI/N,b=phase+(i+1)*2*PI/N;
    const shade=(t,len,radius)=>paint?paint(t,len,radius):1+.032*Math.cos(2*t+.39)+.019*Math.sin(5*t-.47);
    const ca=color(c).multiplyScalar(shade(a,y,r)),cb=color(c).multiplyScalar(shade(b,y,r));
    const da=color(cc).multiplyScalar(shade(a,yy,rr)),db=color(cc).multiplyScalar(shade(b,yy,rr));
    const mk=(radius,offset,angle)=>{
     const [rw,yw]=(warp&&F)?warp(radius,offset,angle):[radius,offset];return V(rw*Math.sin(angle),yw,rw*Math.cos(angle));
    };
    const A=mk(r,y,a),B=mk(r,y,b),C=mk(rr,yy,a),D=mk(rr,yy,b);
    const na=normal(a,dr,dy),nb=normal(b,dr,dy),e=normal((a+b)/2,dr,dy);
    write(k,A,B,C,[ca,cb,da],m,[na,nb,na],e);write(k,B,D,C,[cb,db,da],m,[nb,nb,na],e);
   }
  }
 }
 function frameSegment(k,points,columns,m=Id,pointHeight=()=>0){
  function facetQ(p){
   return p.flatMap((q,i)=>{
    if(i%2===0)return [q];
    const prev=p[(i+p.length-1)%p.length],n=p[(i+1)%p.length];
    const mx=(q[0]+n[0])/2,mz=(q[1]+n[1])/2;
    const bulge=Math.sign(mx*mz)===0?.014:.022;
    return [q,[mx+Math.sign(mx)*bulge,mz+Math.sign(mz)*bulge]];
   });
  }
  if(F){points=facetQ(points);columns=columns.map(([y,sh,c])=>[y,facetQ(sh),c]);}
  // A hollow polygonal profile: cross-section goes around the shell from bottom-out to inner rim.
  for(let i=0;i<points.length;i++){
   const q=(i+1)%points.length;
   const tween=(r,t)=>[r[i][0]+t*(r[q][0]-r[i][0]),r[i][1]+t*(r[q][1]-r[i][1])];
   const ring=columns.map(([y,sh,c])=>[.009,.991].map(t=>{const q=tween(sh,t);return [y+pointHeight(q),q,c]}));
   const segments=ring.map((r,j)=>[...r, ...ring[(j+1)%ring.length].slice().reverse()]);
   const shade=[1,.91,1.046,.918,.975,.937,.985,1.018,.899,.952,1.019,1.049][i];
   const mk=f=>color(f).multiplyScalar(shade*(F?(1+.038*Math.sin(f.charCodeAt(2)+i*1.2)):1));
   for(const s of segments){
    const pts=s.map(([y,[x,z]])=>V(x,y,z)),cl=s.map(v=>mk(v[2]));
    const j=segments.indexOf(s);
    if(F&&(j===1||j===2||j===3||j===4)){
     const c=pts[0].clone().add(pts[1]).add(pts[2]).add(pts[3]).multiplyScalar(.25);
     c.y+=.0013*Math.sin(i*1.63+j*.49);
     const wear=cl[0].clone().lerp(cl[2],.50).multiplyScalar(1+.064*Math.sin(i*1.68+j*.47));
     for(const [a,b] of [[0,3],[3,2],[2,1],[1,0]])write(k,pts[a],pts[b],c,[cl[a],cl[b],wear],m);
    } else {
     write(k,pts[0],pts[2],pts[1],[cl[0],cl[2],cl[1]],m);
     write(k,pts[0],pts[3],pts[2],[cl[0],cl[3],cl[2]],m);
    }
   }
   if(F)for(const ri of [0,1]){
    const s=ring.map(r=>r[ri]);
    for(let h=1;h<s.length-1;h++){
     const inds=ri===0?[0,h,h+1]:[0,h+1,h],pts=inds.map(i=>V(s[i][1][0],s[i][0],s[i][1][1]));
     write(k,...pts,color('#956527'),m);
    }
   }
  }
 }

 // Pump: three accordion folds on a beveled-square red body, dirt-brown lower shoe.
 loft('gold',[
  [.073,oct(.819,.861,.185),'#513527'],[.110,oct(.879,.919,.207),'#795937'],
  [.165,oct(.884,.919,.202),'#8e602f'],[.210,oct(.867,.904,.197),'#79502f']]);
 function pumpSection(a,b,c,j,lip){
   const o=oct(a,b,c);
   return o.flatMap((p,i)=>{
    const q=o[(i+1)%o.length],x=(p[0]+q[0])/2,z=(p[1]+q[1])/2;
    const t=i%2===0&&lip?.010:-.013;
    if(i%2!==0||!F)return [p];
    const lean=(i===0||i===4?j%2===0?.038:-.031:j%2===1?.029:-.032);
    return [p,[x+Math.sign(x)*t+(Math.abs(x)<.01?lean:0),z+Math.sign(z)*t+(Math.abs(z)<.01?lean:0)]];
   });
 }
 const folds=[];
 for(let j=0;j<3;j++){
  const y=.154+j*.231,w=1.073+j*.087,d=w+.021;
  const palette=[['#7b2118','#bc3225','#de4c38'],['#882618','#ca3327','#e04934'],['#92291b','#dd3a2a','#e74b35']][j];
  folds.push([y,pumpSection(w-.113,d-.106,.268,j,false),palette[0]]);
  if(F)folds.push([y+.045,pumpSection(w-.067,d-.062,.272,j,false),palette[0]]);
  folds.push([y+.166,pumpSection(w,d,.278,j,true),palette[1]],[y+.206,pumpSection(w+.018,d+.004,.285,j,true),palette[2]]);
  if(F)folds.push([y+.218,pumpSection(w-.028,d-.033,.279,j,true),palette[1]]);
 }
 folds.push([.897,pumpSection(1.224,1.245,.282,3,false),'#992f27']);
 loft('red',folds,mx(Id,new T.Matrix4().makeScale(.841,1.013,.834)),{variety:.14,
  paint:(e,i,j)=>.975+.47*Math.max(0,e.z)**1.6+.048*Math.sin(i*1.7+j*.68)-.11*Math.max(0,-e.x),
  heightAt:(y,[x,z],j,i)=>.014*(x+z)*Math.sin(y*7+.8)+.009*Math.sin(i*.81+y*4.45)
 });
 // Gray retaining strap and beveled, segmented yellow-gold armor ring.
 const w=1.162,d=1.171,crown=mat(.019,.044,-.048,.064,0,.047);
 const rimRise=([x,z])=>Math.max(0,(x-z)*.97)*.053+Math.max(0,-.205-z)*.276;
 loft('iron',[
  [.785,oct(w-.142,d-.145,.171),'#443e39'],[.847,oct(w-.018,d-.019,.206),'#81766a'],
  [1.027,oct(w,d,.246),'#776a5e'],[1.075,oct(w-.08,d-.08,.227),'#302c28']],crown,
 {heightAt:(y,point)=>rimRise(point)*Math.min(1,Math.max(0,(y-.785)*3.40))});
 const exterior=oct(w+.046,d+.05,.235);
 frameSegment('gold',exterior,[
  [.985,oct(w+.006,d+.015,.219),'#ac771f'],[1.035,exterior,'#d1a035'],
  [1.115,oct(w+.005,d+.010,.225),'#e0b349'],[1.144,oct(w-.063,d-.059,.205),'#f0c754'],
  [1.135,oct(0.875,0.881,.188),'#e0b74b'],[1.089,oct(0.849,0.858,.184),'#aa7028'],
  [1.006,oct(0.868,0.875,.188),'#885725'],
 ],crown,rimRise);
 for(let j=0;j<4;j++){
  const r=j*PI/2;
  const plate=mx(crown,mat(0,-.054,0,0,r,0));
  const clipRaise=rimRise([-Math.sin(r)*.531-Math.cos(r)*.241,Math.cos(r)*.531-Math.sin(r)*.241])*.65;
  const outer=mx(plate,mat(-.215,1.023+clipRaise,.565,.246,0,-.102));
  if(F)loft('gold',[
   [-.129,oct(.126,.106,.017),'#87591c'],[-.101,oct(.161,.138,.021),'#bb8331'],
   [.118,oct(.187,.116,.025),'#d6a547'],[.137,oct(.147,.076,.017),'#edc15a']
  ],outer,{variety:.17});else beveled('gold',.122,.110,.21,.016,['#8b6426','#be8a33','#d1a044'],outer);
  if(F)loft('gold',[
   [-.097,rect(.046,.028),'#a4752c'],[-.075,rect(.063,.027),'#d0a446'],
   [.092,rect(.061,.027),'#e2b657'],[.111,rect(.044,.017),'#d0a64c']
  ],mx(outer,mat(-.050,0,.062)),{variety:.20});
  const strut=mx(plate,mat(-.345,1.122+clipRaise*.27,.353,-.264,.49,-.14));
  if(F)loft('gold',[
   [-.019,oct(.060,.057,.007),'#986b25'],[.016,oct(.057,.052,.009),'#c08d35'],
   [.139,oct(.042,.037,.007),'#f0c559'],[.155,oct(.029,.022,.006),'#c58d37'],
  ],strut);
 }
 // Corner trims and four feet; the far corner is occluded in the reference view.
 for(const sx of [-1,1])for(const sz of [-1,1]){
  const i=(sx+1)+((sz+1)*2),seed=i%3;
  const px=sx*.617,pz=sz*.618,r=F?seed*.004:0;
  const toe=mat(px,0,pz,0,(sx*sz)*.019,0);
  const foot=(w,d,c)=>{
    return oct(w,d,c).map(([x,z],k)=>[
     x+sx*(k===2||k===5?r:0)+(k===4?-.014:0),z+sz*(k===4||k===7?r:0)+(k===2?.011:0)
    ]);
  };
  if(F){
   const skirt=(w,d,c)=>oct(w,d,c).flatMap(([x,z],k,ar)=>{
    const [xx,zz]=ar[(k+1)%ar.length],a=((i*5+k*3)%7)*.004;
    return [[x,z],[(x+xx)*.5+Math.sign(x+xx)*a,(z+zz)*.5+Math.sign(z+zz)*a]];
   });
   loft('iron',[[.002,skirt(.436,.442,.071),'#544d42'],[.020,skirt(.463,.471,.074),'#514b44'],
    [.043,skirt(.454,.462,.074),'#707071']],toe,{variety:.18,
      heightAt:(y,pt,j,k)=>y<.008?0:Math.sin(i*1.9+k*1.36)*((k+i)%4)*.004
    });
  }
  loft('plate',[
   [0,foot(.411,.421,.062),'#5c6a7b'],
   [.027,foot(.458,.467,.071),'#73879f'],
   ...(F?[[.061,foot(.459,.467,.074),'#8496aa']]:[]),
   [.347,foot(.312,.309,.059),'#a5b6c8'],
   [.388,foot(.256,.257,.049),'#f0ede4'],
   [.404,foot(.220,.222,.043),'#a8b1be'],
  ],toe,{variety:.13,
   paint:(e,k,j)=>1+.24*Math.max(0,-e.x)-.17*Math.max(0,e.z)**2+(j===2?.03:0),
   heightAt:(y,[x,z],j,k)=>y===0?0:Math.sin(k*1.19+i*.83)*.011*Math.min(1,y/.11),
   vertex:(p,j,k,f)=>1+(F?.092:.043)*Math.sin(i*2.75+j*.9+k*1.17)+.043*Math.sin((f+i*.5)*1.3+j*.27)
  });
  const socket=(w,d,c,dx=0,dz=0)=>oct(w,d,c).map(([x,z])=>[x+dx,z+dz]);
  loft('gold',[
   [.389,socket(.220,.216,.026),'#906521'],
   [.411,socket(.265,.257,.026),'#ca993a'],
   [.445,socket(.251,.245,.025,-sx*.008,-sz*.008),'#d7ab44'],
   [.480,socket(.206,.201,.023,-sx*.022,-sz*.022),'#e5bd52'],
  ],toe,{variety:.15});
  const shaft=mx(toe,mat(-sx*.019,.446,-sz*.018,-sz*.333,0,sx*.337));
  loft('iron',[
   [-.004,rect(.153,.154),'#514132'],[.038,oct(.181,.176,.027),'#7d654a'],
   [.391,oct(.176,.166,.025),'#514538'],[.457,oct(.185,.178,.026),'#5f503c'],
   [.556,oct(.204,.191,.030),'#736043'],
  ],shaft);
  beveled('gold',.209,.202,.061,.015,['#946a24','#b98733','#d4a94c'],mx(shaft,mat(0,.084,0)));
  const fc=sx!==sz;
  beveled('gold',fc?.180:.199,fc?.174:.206,fc?.044:.052,.012,['#927127','#c7963d','#e6bc51'],mx(shaft,mat(0,.436,0)));
  if(F&&fc){
   const side=mx(shaft,mat(-.027,.444,sz*.081,0,sz>0?0:PI,.06*sx));
   loft('gold',[
    [-.045,rect(.081,.062),'#956c25'],[-.021,rect(.107,.068),'#c4923a'],[.047,rect(.075,.047),'#e6bb56'],
   ],side);
  }
  for(const side of [0,1]){
   const yaw=side?(sx===1?PI/2:-PI/2):(sz===1?0:PI);
   const m=mx(toe,mat(0,.191,0,0,yaw,0));
   const inward=sx===sz?(side?sz:-sx)*.036:0;
   const q=mx(m,mat(inward,.018,.190,.222,0,.018*(1+i)));
   const rad=.101+(F?((i+side)%3)*.005:0);
   // Tapered square boss on each outward armor face, proud of an inset brass socket.
   if(F)loft('gold',[
    [0,rect(rad*2.12,rad*2.05),'#947234'],[.018,rect(rad*1.92,rad*1.96),'#c19741'],
   ],mx(q,mat(0,0,0,PI/2)));
   loft('gold',[
    [.009,rect(rad*1.95,rad*1.96),'#b1893d'],
    ...(F?[[.024,rect(rad*1.87,rad*1.86),'#e1b657']]:[]),
    ...(F?[[.084,rect(rad*.13,rad*.11).map(([x,z])=>[x+.013,z-.012]),'#eabd50']]:[]),
    [.108,rect(rad*.018,rad*.019).map(([x,z])=>[x+.013,z-.011]),'#f3c96b'],
   ],mx(q,mat(0,0,0,PI/2)),{variety:.14,paint:(e,i)=>[1.16,.89,.74,1.07][i%4],
    vertex:(p,j,k)=>1+.077*Math.sin(j*.81+k*1.2)});
   if(F){
    const strapQ=mx(shaft,mat(0,0,0,0,yaw,0));
    const high=sx!==sz&&side===0?.108:0;
    loft('gold',[[.107+high,rect(.078,.065),'#9b7129'],[.146+high,rect(.085,.068),'#c19233'],
     [.173+high,rect(.044,.049),'#e0b756']],mx(strapQ,mat(.018,0,.099)));
    const a=side?.33:-.38;
    const edge=mx(q,mat(a*.29,-.119,.057,0,0,side?-.296:.273));
    loft('plate',[[.003,rect(.081,.007),'#626d7a'],[.013,rect(.075,.008),'#84909c']],edge,{variety:.14});
   }
  }
  // Brass corner tongue: wide at its attachment and visibly beveled along steel strap.
  const a=Math.atan2(sx,sz),p=mat(Math.sin(a)*.649,1.008,Math.cos(a)*.654,.31,a,.076*sx);
  if(sx===sz){
   const ear=mx(toe,mat(sx*.106,.328,sz*.106,.11,a,.041*sx));
   loft('gold',[
    [0,rect(.160,.152),'#876123'],[.035,rect(.138,.123),'#b28737'],[.091,rect(.059,.046),'#c79538'],
    [.098,rect(.022,.017),'#e5b650']
   ],mx(ear,mat(0,-.013,.036,-.49)));
  }
  beveled('gold',sx===sz?.118:.059,.097,sx===sz?.227:.185,.016,['#8a621f','#bc8b33','#d9ab4a'],p);
  for(const side of sx===sz?[-1,1]:[]){
   const yaw=a+side*.61;
   const pm=mat(Math.sin(a)*.544+Math.sin(yaw)*.069,1.005,Math.cos(a)*.551+Math.cos(yaw)*.069,.237,yaw,.078*side);
   beveled('gold',.111,.107,.225,.023,['#90611e','#c39133','#eac058'],pm);
  }
  if(F&&sx===sz)beveled('gold',.058,.035,.172,.011,['#a47420','#d9ac49','#ebc463'],mx(p,mat(-.012,-.006,.057)));
 }

 // Red gasket atop the pump and rolled graphite stand collar.
 spin('red',[[.345,1.052,'#592526'],[.435,1.061,'#a2362c'],[.455,1.082,'#d74231'],[.439,1.139,'#dc543e'],[.424,1.155,'#da4b35'],[.340,1.151,'#a9372d'],[.318,1.112,'#782921']],mat(.032,.068,-.116),F?26:12);
 if(F)for(const j of [0,1,2,3]){
   const a=j*PI*.5+PI*.25;
   const foot=mat(Math.sin(a)*.318,1.109,Math.cos(a)*.318-.084,0,a,0);
   beveled('iron',.058,.114,.048,.010,['#29272a','#4b463d','#635045'],foot);
 }
 const turret=mat(.026,.143,-.050);
 spin('iron',[
  [0,1.098,'#302d2a'],[.288,1.098,'#323233'],[.336,1.121,'#575656'],[.344,1.154,'#393a40'],
  [.342,1.199,'#37383c'],[.315,1.225,'#55555a'],[.323,1.253,'#737277'],[.310,1.274,'#69696d'],
  [.279,1.290,'#393b40'],[.270,1.340,'#464549'],[.244,1.446,'#4a4849'],
  [.241,1.671,'#535154'],[.245,1.778,'#4d4c51'],[.249,1.799,'#625b59'],[.252,1.809,'#817674'],
  [.233,1.838,'#b9aeaa'],[.217,1.854,'#bbb1ad'],[0,1.854,'#c6bcb7'],
 ],mx(turret,new T.Matrix4().makeScale(.765,.985,.795)),F?28:14,0,(a,y)=>{
  if(y>=1.83)return .98+.035*Math.cos(a-2.33)+.026*Math.sin(a*7);
  if(y<1.32)return .65+.38*Math.pow((1+Math.cos(a-1.1))*.5,4);
  return .54+.50*Math.pow((1+Math.cos(a-1.00))*.5,2);
 },(r,y,a)=>{
  if(y<1.775)return [r,y];
  const seam=Math.sin(a*7+.30)*.0024;
  const d=.02*(1+Math.sin(a*9-.41));
  return [r*(1-d),y+(y>1.82?seam*Math.min(1,r/.211):0)];
 });
 // No visible impeller in either published still: a hollow nozzle with a recessed throat.
 // Rotation here is +Z exhaust pitched slightly down, the facing yaw stays positive-Z.
 const axis=mat(.021,1.672,-.054,PI/2+.134,canonicalYaw,0);
 spin('iron',[
  [.146,.015,'#3c3a43'],[.179,.092,'#555459'],[.188,.164,'#676166'],
  [.185,.256,'#827a7f'],[.191,.370,'#827a7c'],[.191,.410,'#5a5157'],[.206,.433,'#797173'],
  [.212,.475,'#777174'],[.226,.586,'#6c666a'],[.233,.653,'#514d52'],
 ],mx(axis,new T.Matrix4().makeScale(.965,1.096,.975)),F?32:14,0,(a,y)=>{
  const l=(1+Math.cos(a+2.41))*.5;
  const k=(1+Math.cos(a+2.52))*.5;
  return .46+.67*l+.61*Math.pow(k,26)*(y>.15?.97:.23)+.15*Math.sin(y*3.1)*l;
 });
 spin('red',[
  [.222,.584,'#9e312a'],[.237,.619,'#cf473b'],[.251,.659,'#e75546'],
  [.255,.763,'#e5503e'],[.251,.793,'#cf4639'],[.238,.823,'#ac392f'],
  [.223,.830,'#6c2b27'],
 ],mx(axis,new T.Matrix4().makeScale(.965,1.096,.975)),F?32:14,0,(a,y)=>{
  const l=(1+Math.cos(a+2.6))*.5;
  return .60+.50*l+.10*Math.pow(l,12)+.033*Math.sin(a*6-.7)-.028*Math.sin(y*19+.74)*Math.pow(l,4);
 });
 spin('plate',[
  [.237,.793,'#4f4547'],[.245,.817,'#8e867b'],[.245,.836,'#b4aaa3'],
  [.237,.856,'#b2a7a0'],[.222,.871,'#9c958e'],[.210,.877,'#665d56'],
  [.198,.865,'#4d4642'],[.191,.839,'#56514b'],
 ],mx(axis,new T.Matrix4().makeScale(.965,1.096,.975)),F?36:14,0,(a,y)=>{
  const l=(1+Math.cos(a+2.34))*.5;
  return (.49+.59*l+.62*Math.pow(l,21))*(1+.055*Math.sin(5*a+.21)+.047*Math.sin(9*a-.72));
 },(r,y,a)=>{
  const n=.0024*Math.sin(a*7+.76)+.0013*Math.sin(a*13+.26);
  const amt=Math.max(0,Math.min(1,(r-.192)*29));return [r+n*amt,y+n*amt*(y>.844?1.0:.52)];
 });
 spin('iron',[
  [.195,.847,'#353238'],[.190,.833,'#393435'],[.183,.806,'#464039'],[.171,.751,'#696056'],
  [.147,.708,'#81796d'],[.111,.676,'#8a827a'],[.064,.654,'#8e857a'],[0,.649,'#90877f']
 ],mx(axis,new T.Matrix4().makeScale(.965,1.096,.975)),F?36:14,0,(a,y,r)=>{
  const t=(1+Math.cos(a+.37))*.5;
  const k=(1+Math.cos(a+.87))*.5;
  return .32+.72*t*(.76+.20*Math.sin(y*10))+.28*Math.pow(k,7)+.49*(1-r/.20);
 });
 return [...out].map(([key,o])=>{
  const pos=[],nor=[],rgb=[],ix=[],seen=new Map();
  for(let j=0;j<o.p.length;j+=3){
   const q=[...o.p.slice(j,j+3),...o.n.slice(j,j+3),...o.c.slice(j,j+3)].map(Math.fround);
   const signature=q.map((v,i)=>Math.round(v*(i<3?1e6:1e5))).join(',');
   let n=seen.get(signature);
   if(n===undefined){n=pos.length/3;seen.set(signature,n);pos.push(...q.slice(0,3));nor.push(...q.slice(3,6));rgb.push(...q.slice(6,9));}
   ix.push(n);
  }
  const g=new T.BufferGeometry();g.name='Air Sweeper 7 / '+key;
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));g.setIndex(ix);g.computeBoundingBox();g.computeBoundingSphere();
  return [key,g];
 });
}
function data(T,detail){
 let c=storage.get(T);
 if(!c){c={geo:new Map(),mats:new Map(Object.entries(families).map(([k,[r,m]])=>[k,new T.MeshStandardMaterial({name:'Air Sweeper 7 / '+k,roughness:r,metalness:m,vertexColors:true})]))};storage.set(T,c);}
 if(!c.geo.has(detail))c.geo.set(detail,generate(T,detail).map(([k,g])=>[k,g,c.mats.get(k)]));
 return c.geo.get(detail);
}
function group(detail,batched){const g={...airSweeper7Spec,detail,batched};return g;}
function tag(o,k,shadows){o.name='Air Sweeper 7 / '+k;o.castShadow=shadows;o.receiveShadow=shadows;return o;}
export function createAirSweeper7(T,{detail=true,shadows=true,heading=0}={}){
 const g=new T.Group();g.name='Air Sweeper · Level 7';g.userData=group(!!detail,false);g.rotation.y=headingAngle(heading);
 for(const [k,p,m] of data(T,!!detail))g.add(tag(new T.Mesh(p,m),k,shadows));
 return g;
}
export function instanceAirSweeper7(T,matrices,{detail=true,shadows=true}={}){
 const g=new T.Group();g.name='Air Sweeper · Level 7 (instances)';g.userData=group(!!detail,true);
 if(!matrices.length)return g;
 for(const [k,p,m] of data(T,!!detail)){
  const o=tag(new T.InstancedMesh(p,m,matrices.length),k,shadows);
  matrices.forEach((a,i)=>o.setMatrixAt(i,a));o.instanceMatrix.needsUpdate=true;o.computeBoundingSphere();g.add(o);
 }
 return g;
}
function headingAngle(step){
 if(!Number.isInteger(step))throw new RangeError('Air Sweeper heading is a whole 45° step.');
 return (((step%8)+8)%8)*PI/4;
}
export function airSweeper7HeadingMatrix(T,x=0,z=0,heading=0,y=0){
 return new T.Matrix4().makeRotationY(headingAngle(heading)).setPosition(x,y,z);
}
export function batchAirSweeper7(T,placements,opts={}){
 return instanceAirSweeper7(T,placements.map(p=>p?.isMatrix4?p:p.matrix??airSweeper7HeadingMatrix(T,p.x??0,p.z??0,p.heading??0,p.y??0)),opts);
}
export function removeAirSweeper7(g){g.removeFromParent();g.traverse(o=>{if(o.isInstancedMesh)o.dispose();});g.clear();}
