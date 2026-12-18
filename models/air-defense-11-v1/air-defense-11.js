// Original static sculpture of the fictional Air Defense level 11 village prop.
export const airDefense11Spec=Object.freeze({id:'air-defense-11',level:11,townHall:13,placements:4,
 footprint:Object.freeze([3,3]),origin:Object.freeze([0,0,0]),front:'+Z',mode:'standard'});
const cached=new WeakMap(),PI=Math.PI;
function geometry(T,F){
 const V=(x,y,z)=>new T.Vector3(x,y,z),C=(s)=>new T.Color(s),U=V(0,1,0),D=V(0,-1,0),Z=V(0,0,1);
 const pos=[],nor=[],rgb=[],indices=[],vertices=new Map(),normalMatrix=new T.Matrix3(),I=new T.Matrix4();
 const M=(x=0,y=0,z=0,rx=0,ry=0,rz=0)=>new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,ry,rz,'YXZ')).setPosition(x,y,z);
 const mm=(A,B)=>A.clone().multiply(B);
 const shade=(s,a=1)=>C(s).multiplyScalar(a);
 const oct=(r,d=r,c=r*.15,x=0,z=0)=>[[-r+c,-d],[r-c,-d],[r,-d+c],[r,d-c],[r-c,d],[-r+c,d],[-r,d-c],[-r,-d+c]].map(([a,b])=>[a+x,b+z]);
 const rect=(r,d=r,x=0,z=0)=>[[-r,-d],[r,-d],[r,d],[-r,d]].map(([a,b])=>[a+x,b+z]);
 const points=poly=>poly.map(a=>new T.Vector2(...a));
 const vec=(p,y)=>V(p[0],y,p[1]);
 const sceneWind=(p,expect)=>p.dot(expect)<0;
 const silhouette=(y)=>.976;
 function add(p,n,c,A){
  const v=p.clone().applyMatrix4(A),t=n.clone().applyNormalMatrix(normalMatrix);
  const sc=silhouette(v.y),dy=(silhouette(v.y+.0002)-silhouette(v.y-.0002))/.0004;
  t.set(t.x/sc,t.y-dy*(t.x*v.x+t.z*v.z)/sc,t.z/sc).normalize();
  v.x*=sc;v.z*=sc;v.multiplyScalar(.94);
  const q=[...v.toArray(),...t.toArray(),c.r,c.g,c.b].map(Math.fround);
  const k=q.map((x,i)=>Math.round(x*(i<3?1e7:1e6))).join(',');
  let x=vertices.get(k);
  if(x===undefined){x=pos.length/3;vertices.set(k,x);pos.push(...q.slice(0,3));nor.push(...q.slice(3,6));rgb.push(...q.slice(6,9));}
  indices.push(x);
 }
 function tri(a,b,c,h,i,j,A=I,e=U,n=null){
  const N=b.clone().sub(a).cross(c.clone().sub(a));
  if(N.lengthSq()<1e-15)return;
  N.normalize();const flip=sceneWind(N,e);if(flip)N.negate();
  const nums=n?.every(v=>v.dot(N)>.62)?n:[N,N,N];normalMatrix.getNormalMatrix(A);
  add(a,nums[0],h,A);
  if(flip){add(c,nums[2],j,A);add(b,nums[1],i,A);}else{add(b,nums[1],i,A);add(c,nums[2],j,A);}
 }
 function quad(a,b,c,d,ca,cb,cc,cd,A,e,n=null){
  tri(a,b,c,ca,cb,cc,A,e,n?[n[0],n[1],n[2]]:null);tri(a,c,d,ca,cc,cd,A,e,n?[n[0],n[2],n[3]]:null);
 }
 function loft(rows,A=I,{top=true,bottom=true,mat=null,variance=.08,height=(y)=>y,finish=null}={}){
  for(let k=0;k<rows.length-1;k++){
   const [y,a,c]=rows[k],[h,b,d]=rows[k+1];
   for(let i=0;i<a.length;i++){
    const j=(i+1)%a.length;
    const wind=V(a[j][1]-a[i][1],0,a[i][0]-a[j][0]);
    const tone=mat?mat(i,k):1+variance*Math.sin(i*1.87+k*.62);
    const ca=shade(c,tone),cb=shade(d,tone);
    const p0=vec(a[i],height(y,a[i],k,i)),p1=vec(a[j],height(y,a[j],k,j)),p2=vec(b[j],height(h,b[j],k+1,j)),p3=vec(b[i],height(h,b[i],k+1,i));
    const f=finish?.(i,k);
    if(F&&f!==undefined&&f!==null){
     // A weathered tonal island is part of the face triangulation, never a coplanar decal.
     const cv=p0.clone().lerp(p1,.38).lerp(p3.clone().lerp(p2,.55),.37);
     const cc=ca.clone().lerp(cb,.37).multiplyScalar(f);
     const ps=[p0,p1,p2,p3],colors=[ca,ca.clone().multiplyScalar(.95),cb,cb.clone().multiplyScalar(1.04)];
     for(let l=0;l<4;l++){const n=(l+1)%4;tri(ps[l],ps[n],cv,colors[l],colors[n],cc,A,wind);}
    }else quad(p0,p1,p2,p3,ca,ca.clone().multiplyScalar(.95+variance*.48),cb,cb.clone().multiplyScalar(1.041),A,wind);
   }
  }
  for(const [k,up]of [[0,false],[rows.length-1,true]]){
   if(up?!top:!bottom)continue;
   const [y,P,c]=rows[k],xyz=P.map((p,i)=>vec(p,height(y,p,k,i)));
   for(const [a,b,e]of T.ShapeUtils.triangulateShape(points(P),[])){
    tri(xyz[a],xyz[b],xyz[e],shade(c,1.012),shade(c,1.04),shade(c,1.0),A,up?U:D);
   }
  }
 }
 function plate(w,d,h,b,colors,A=I,cut=null){
   const co=cut??Math.min(w,d)*.13, bevel=x=>oct(w-x,d-x,Math.max(.003,co-x*.44));
   if(F)loft([[-h/2,bevel(b),colors[0]],[-h/2+b,bevel(0),colors[1]],[h/2-b,bevel(0),colors[1]],[h/2,bevel(b*.67),colors[2]]],A);
   else loft([[-h/2,bevel(b*.55),colors[0]],[h/2-b,bevel(0),colors[1]],[h/2,bevel(b*.55),colors[2]]],A);
 }
 function edge3(poly,front,back,A,cl,side,paint=null){
  const p=poly.map(([x,y],i)=>V(x,y,front(x,y,i))),q=poly.map(([x,y],i)=>V(x,y,back(x,y,i)));
  const sign=Math.sign(poly.reduce((sum,[x,y],i)=>sum+x*poly[(i+1)%poly.length][1]-y*poly[(i+1)%poly.length][0],0));
  for(const [i,j,k]of T.ShapeUtils.triangulateShape(points(poly),[])){
   const colors=[i,j,k].map(k=>paint?paint(p[k],k):C(cl));
   tri(p[i],p[j],p[k],...colors,A,Z);
   tri(q[i],q[k],q[j],shade(side,.91),shade(side,.96),shade(side,.88),A,V(0,0,-1));
  }
  for(let i=0;i<p.length;i++){
   const j=(i+1)%p.length,e=V(poly[j][1]-poly[i][1],poly[i][0]-poly[j][0],0).multiplyScalar(sign);
   const c=shade(side,1+.12*Math.sin(i*1.43));
   quad(p[i],q[i],q[j],p[j],c,c,c,c,A,e);
  }
 }
 // Two plated slate runners. Their bases, not the center pod, establish ground contact.
 const frame=M(0,0,0,0,-1.570);
 const tone=(c,k,s=.10)=>shade(c,1+s*Math.sin(k));
 const shape=(x,z,y)=>V(x,y,z);
 const P=(y,r,d,c,s,x=0,z=0)=>[y,oct(r,d,c,x,z),s];
 const bridge=[P(.013,.398,.193,.071,'#211628'),P(.045,.435,.224,.065,'#35213e'),P(.106,.464,.221,.059,'#4b2b5a'),P(.159,.430,.207,.052,'#653771')];
 loft(bridge,mm(frame,M(0,0,.607)),{variance:.11,finish:(i,k)=>i%2===0&&k>0?.89+.15*Math.sin(i*.62+k):null});
 loft([P(.022,.407,.183,.055,'#261f31'),P(.108,.443,.198,.041,'#57395b'),P(.160,.432,.168,.044,'#674367')],
      mm(frame,M(0,0,-.650)),{variance:.11});
 function toeOutline(r,d,c,x,z,j,k){
  const poly=oct(r,d,c,x,z);
  if(!F)return poly;
  return poly.flatMap(([a,b],i)=>{
   const [u,v]=poly[(i+1)%poly.length],v0=.012*Math.sin(j*2.87+i*1.43+k*.72);
   const nick=(i===2||i===4||i===6)&&(k===1||k===2)?-.014*(.7+.30*Math.sin(i+j+k)):0;
   return [[a,b],[(a+u)*.5+Math.sign(a+u)*(v0+nick),(b+v)*.5+Math.sign(b+v)*(v0+nick*.5)]];
  });
 }
 for(const j of [0,1]){
  const sx=j===0?-.604:.604,R=mm(frame,M(sx,0,0,0,j===0?.020:-.027));
  const row=(y,r,d,c,s,x,z,k)=>[y,toeOutline(r,d,c,x,z,j,k),s];
  const runner=[
   row(0,.265,.920,.131,'#232832',0,.019,0),row(.041,.320,.948,.131,'#26283a',.001,.025,1),
   row(.133,.322,.922,.106,'#3d3b52',0,.006,2),row(.240,.304,.850,.087,'#44445d',0,-.011,3),
   row(.365,.272,.707,.093,'#4b4963',0,-.123,4),row(.498,.235,.528,.105,'#504e66',.007,-.206,5),
  ];
  loft(F?runner:runner.filter((_,i)=>i!==1&&i!==3),R,{variance:.15,
   finish:(i,k)=>k>=1&&k<=3&&[1,3,8,10,14].includes(i)?1+.28*Math.sin(i*2.94+j*2.1+k*.74):null});
  const toe=mm(R,M(0,.238,.700,.56));
  loft([P(-.025,.280,.221,.097,'#2b2f44'),P(.008,.306,.247,.106,'#383a53'),P(.076,.284,.231,.085,'#474966')],
    toe,{variance:.18,finish:(i,k)=>i%3===0&&k===1?.82+.075*j:null});
  const seat=mm(toe,M(j===0?.019:-.026,.085,.008,0,.13));
  const gem=[[-.134,.007],[-.030,.126],[.116,.036],[.071,-.112],[-.089,-.101]];
  const mount=gem.map(([x,z])=>[x*1.27,z*1.22]);
  loft([[0,mount,'#202c3f'],[.013,mount.map(([x,z])=>[x*.91,z*.93]),'#14212b'],[.022,gem,'#1e2e39']],seat,{variance:.19});
  const shelf=gem.map(([x,z],i)=>shape(x,z,.024+.008*Math.sin(i))),pk=V(-.032,.099,-.008);
  for(let i=0;i<shelf.length;i++){
   const k=(i+1)%shelf.length;
   const a=shelf[i],b=shelf[k],c0=tone(i===3?'#396e66':'#263f4a',i+j),c1=tone('#2c5457',i),c2=tone(i===3||i===4?'#8ebfb8':'#426c66',i+j);
   if(i===3||i===4){
    const crest=a.clone().lerp(pk,.72),side=a.clone().lerp(b,.24).lerp(pk,.71);
    tri(a,b,side,c0,c1,shade('#5c9f91'),seat,U);tri(a,side,crest,c0,shade('#75b6ac'),shade('#9bd9cb'),seat,U);
    tri(crest,side,pk,shade('#9bd9cb'),shade('#75b6ac'),c2,seat,U);tri(b,pk,side,c1,c2,shade('#5c9f91'),seat,U);
   }else tri(a,b,pk,c0,c1,c2,seat,U);
  }
  if(F){
   const chips=[[-.237,.064,.173],[-.209,.070,.195],[-.174,.068,.168],[-.234,.067,.128],
                 [.236,.061,-.165],[.192,.068,-.203],[.157,.067,-.197]];
   const cp=(i)=>V(...chips[i]);
   for(const [a,b,c] of [[0,1,2],[0,2,3],[4,5,6]])tri(cp(a),cp(b),cp(c),shade('#656b83',.88),shade('#41465f'),shade('#575b73',.96),toe,U);
  }
  // Folded warm braces in front of the raised ice shoulders, each visibly following the runner slope.
  const strap=mm(R,M(0,.383,.421,.36,0,j===0?-.025:.046));
  const crimp=[[-.298,-.025],[-.249,-.121],[.252,-.137],[.301,-.036],[.264,.075],[-.260,.072]];
  loft([[-.032,crimp.map(([x,z])=>[x*.958,z*.89]),'#7e551f'],[.016,crimp,j===0?'#94723a':'#b48a37'],[.074,crimp.map(([x,z])=>[x*.90,z*.92]),j===0?'#a98740':'#d7a944']],strap,{variance:.2,
   finish:(i,k)=>k===1?1+.17*Math.sin(i*1.46+j):null});
  const frosty=mm(R,M(j===0?-.058:.049,j===0?.209:.113,j===0?-.012:-.137,0,j===0?.061:-.060));
  const ice0=[[-.274,-.269],[-.122,-.345],[.192,-.336],[.306,-.233],[.305,.109],[.227,.291],
               [.119,.351],[-.220,.319],[-.304,.221],[-.312,-.113]];
  const ring=(ax,az,jj)=>ice0.map(([x,z],i)=>{
   const nick=F&&jj>0&&(i===2||i===5||i===8)?(.009+.005*Math.sin(j*1.76+i)):0;
   return [x*ax+(F?.013*Math.cos(i*2.43+j*2.31)*jj:0)-Math.sign(x)*nick,z*az+(F?.012*Math.sin(i*1.79+j*.72)*jj:0)-Math.sign(z)*nick*.35];
  });
  const icyShoulder=[[j===0?.247:.343,ring(.91,.98,0),'#37364c'],[.460,ring(1.10,1.07,0),'#45445f'],[.563,ring(1.13,1.04,1),'#555770'],
       [.604,ring(1.02,1,1),'#536f99'],[.648,ring(1.065,1.015,1),'#657fac'],[.749,ring(1.052,.981,1),'#94c3eb'],
       [.818,ring(.896,.890,1),'#c3eaff']];
  loft(F?icyShoulder:icyShoulder.filter((_,i)=>i!==1&&i!==5),frosty,{top:false,variance:.09,height:(y,[x,z],k,i)=>y+(y>=.732?(-.145*z+.010*Math.sin(i*1.81+j*2)):0)});
  const crystals=ring(.896,.890,1).map(([x,z],i)=>V(x,.818-.145*z+.010*Math.sin(i*1.81+j*2),z));
  const crest=V(-.027,.829,-.056); 
  for(let i=0;i<crystals.length;i++){
   const k=(i+1)%crystals.length;
   const a=crystals[i],b=crystals[k],h=tone(k%4===2?'#96cfea':'#bfe9ff',i+j,.17);
   const g=tone(k%6===1?'#e9f8ff':'#d0f1ff',k*.71,.13),c=shade('#b7eaff',1.23);
   if(F&&(i===1||i===3||i===7||i===8)){
    const t=a.clone().lerp(b,.33+.12*Math.sin(i)),j0=t.clone().lerp(crest,.29+(i%2)*.15);
    const q=shade(i%3===1?'#cff0fe':'#8ec5e7',1.13);
    tri(a,t,j0,h,h.clone().lerp(g,.36),q,frosty,U);
    tri(t,b,j0,h.clone().lerp(g,.36),g,q,frosty,U);
    tri(b,crest,j0,g,c,q,frosty,U);tri(crest,a,j0,c,h,q,frosty,U);
   }else tri(a,b,crest,h,g,c,frosty,U);
  }
  const sidePanel=mm(R,M(j===0?-.270:.270,.019,-.103,0,j===0?-PI/2:PI/2));
  const guard=[[-.264,.213],[-.231,.477],[-.165,.552],[.113,.555],[.237,.422],[.225,.164],[.086,.126],[-.177,.145]];
  edge3(guard,(x,y)=>.057-.039*y-.018*Math.abs(x),()=>-.035,sidePanel,'#1f2a35','#222537',(p,k)=>tone(k%3===0?'#20333e':'#232e3b',k*.80+j,.19));
  const socket=[[-.175,.405],[-.153,.556],[.080,.591],[.149,.547],[.155,.432]];
  edge3(socket,(x,y)=>.058-.039*y+.009,()=>-.015,sidePanel,'#31585d','#28414b',(p,k)=>tone(k%2?'#416d6d':'#385357',k*1.34+j,.21));
  const heel=mm(R,M(0,.397,-.741,0,j===0?.155:-.177));
  loft([P(-.052,.240,.170,.064,'#313346'),P(.032,.260,.191,.072,'#484459'),P(.074,.232,.153,.053,'#555063')],heel,{variance:.15});
  const dark=mm(heel,M(j===0?-.027:.039,.078,-.033,0,.21));
  const backStone=oct(.161,.127,.041);
  const peak=V(-.055,.151,.006);
  for(let i=0;i<backStone.length;i++){
   const k=(i+1)%backStone.length;
   tri(vec(backStone[i],.008),vec(backStone[k],.008),peak,tone('#244147',i,.15),tone('#436d67',i,.12),tone('#648e89',i*.7,.17),dark,U);
  }
  const curl=mm(R,M(j===0?-.281:.289,.028,-.540,0,j===0?-PI/2:PI/2));
  const wrap=[[-.077,.182],[-.089,.250],[-.040,.295],[-.021,.416],[-.071,.453],
               [-.038,.509],[.042,.484],[.072,.412],[.051,.295],[.027,.237],[-.004,.182]];
  const lip=F?wrap:wrap.filter((_,i)=>i!==2&&i!==7);
  const ground=(x,y)=>.050+(y-.293)*.077+.010*Math.sin(x*10);
  edge3(lip,ground,(x,y)=>ground(x,y)-.061,curl,'#ac7e33','#795421',(p,i)=>tone(i>=4&&i<=7?'#e1ad46':'#ad7e31',i*.93+j*1.7,.17));
  if(F){
   const line=[[-.058,.205],[-.072,.246],[-.031,.287],[-.016,.398],[.001,.399],[-.009,.284],[-.047,.247],[-.044,.210]];
   edge3(line,(x,y)=>ground(x,y)+.004,(x,y)=>ground(x,y)-.007,curl,'#d4a448','#a77836',(p,i)=>tone('#d7a947',i*1.21,.13));
  }

 }
 // The broad beveled teal vessel. Sector plate edges are in the mesh, never a paint texture.
 const bowl=mm(frame,M(0,0,-.008,0,.71));
 const fac=(r,phase=0)=>Array.from({length:8},(_,i)=>{
  const a=(i+.01)*PI/4+PI/8;return [.907*r*Math.sin(a)*(1+.022*Math.sin(i*2.5+phase)),.907*r*Math.cos(a)*(1+.013*Math.cos(i*1.78+phase))];
 }).reverse();
 const pod=[
  [.321,fac(.422),'#172735'],[.398,fac(.544,.15),'#203544'],
  [.526,fac(.603,.24),'#0c364a'],[.735,fac(.675,.29),'#0d4c66'],[.875,fac(.718,.38),'#143f53'],
  [.965,fac(.772,.41),'#15343e'],[1.048,fac(.834,.42),'#153c4b'],
  [1.113,fac(.851,.55),'#123e4d'],[1.200,fac(.839,.71),'#16485b'],[1.221,fac(.789,.8),'#1e6076'],
 ];
 loft(F?pod:pod.filter((_,i)=>![1,4,6].includes(i)),bowl,{variance:.17,mat:(i,k)=>([.81,.94,1.04,.92,.89,.92,1.04,1.11][i])*(.98+.10*Math.sin(i*2.10+k*.62)),
  finish:(i,k)=>k>=2&&k<=4?1+.29*Math.sin(i*1.87+k*.92):null});
 for(let i=0;i<8;i++){
  const A=mm(bowl,M(0,0,0,0,i*PI/4));
  const q=(x,y,z)=>V(x,y,z);
  const belt=[[-.224,-.008],[-.188,-.051],[.165,-.055],[.225,-.014],[.199,.060],[-.200,.071]].map(([x,y])=>[x,1.107+y]);
  edge3(belt,(_x,y)=>.715+(y-1.05)*.031,()=>.693,A,'#254753','#1b323c',(p,j)=>tone('#284956',i*1.79+j,.18));
  const x0=.188-.013*Math.sin(i*1.2),x1=.202+.018*Math.cos(i*2);
  const ha=(i%3-1)*.013;
  const panel=[[-x0,.553+ha],[-x1,.765],[-x1*.97,.915],[x1*.982,.919],[x1,.757],[x0*.991,.549+ha]];
  const face=(x,y)=>.516+(y-.530)*.265-.016*Math.abs(x);
  if(F||i%2===0)edge3(panel,face,(x,y)=>face(x,y)-.018,A,i%3===0?'#0f4d65':'#13506b','#1a3344',(p,j)=>tone(j<2?'#12435d':'#156078',i*1.21+j*.87,.24));
  if(F){
   const c0=i%2===0?-.107:.056, cut=[[c0,.555+ha],[c0+.043,.577+ha],[c0+.031,.709],[c0+.017,.649]];
   edge3(cut,(x,y)=>face(x,y)+.0017,(x,y)=>face(x,y)-.0033,A,'#3c6578','#294658',(p,j)=>tone('#39657a',i*.34+j,.24));
  }
  // Thin interruptions and sloped cap faces around the rail, readable as metal plates at phone scale.
  const p=q(-.242,1.129,.725),b=q(.235,1.126,.725),c=q(.227,1.237,.668),d=q(-.231,1.238,.669);
  quad(p,b,c,d,tone('#174f63',i,.12),tone('#226074',i*1.7,.19),tone(i%3===1?'#39798a':'#2b7089',i,.19),tone('#287487',i*.72,.22),A,U);
  if(F){const cut=((-1)**i)*.108,r=q(cut,1.210,.674),s=q(cut+.039,1.181,.694),e=q(cut+.021,1.198,.685);
   tri(r,s,e,tone('#5892a0',i),tone('#368294',i),tone('#255d70',i),A,U);}
 }
 // The four gold-and-slate display pieces are static sculptures. Each open decorative collar
 // has a return wall; the point is separate inset geometry. Nothing animates or fires.
 const rack=M(0,0,0,0,-PI/4);
 const pieces=[
  {cx:-.438,cz:-.093,hy:1.161,len:1.647,r:.296,dx:-.295,dz:-.036},
  {cx:.108,cz:-.345,hy:1.166,len:1.650,r:.281,dx:.032,dz:-.128},
  {cx:.430,cz:.059,hy:1.154,len:1.484,r:.294,dx:.347,dz:-.032},
  {cx:.008,cz:.347,hy:1.270,len:1.412,r:.320,dx:-.045,dz:.441},
 ];
 // Small braces visible below the near circular fitting, one green oxidized piece and one warm folded piece.
 for(const k of [-1,1]){
  const A=mm(rack,M(k*.255,1.258,.339,0,k*.063,k*.25));
  const q=[[ -.063,-.121],[ .064,-.112],[ .049,.181],[-.062,.136]];
  edge3(q,(x,y)=>.086-y*.18,()=>-.051,A,k<0?'#318763':'#a8532f',k<0?'#225942':'#613929',
    (p,i)=>tone(k<0?'#298860':'#a75b30',i*1.71+k,.18));
 }
 const axis=new T.Vector3(0,1,0);
 for(let j=0;j<pieces.length;j++){
  const {cx,cz,hy,len,r,dx,dz}=pieces[j];
  const A=mm(rack,new T.Matrix4().makeRotationFromQuaternion(new T.Quaternion().setFromUnitVectors(axis,V(dx,1,dz).normalize())).setPosition(cx,hy,cz));
  const N=F?24:(j===3?12:10),offset=j*.39;
  const turns=Array.from({length:N},(_,i)=>offset+i*2*PI/N);
  const num=(rr,yy,t,wig=1)=>{
   const edgeHt=Math.max(0,1-Math.abs(yy-(j===3?.956:.877))*23);
   const chip=.027*Math.pow(Math.max(0,Math.cos(t-(-.10+j*1.27))),16)+.019*Math.pow(Math.max(0,Math.cos(t-(2.88+j*.83))),18);
   const irregular=F?(.010*Math.sin(5*t+j*2.3+yy*13)+.006*Math.cos(9*t+j+.7*yy)-chip*edgeHt):0;
   const activity=yy>.98?.43:1;
   const a=r*(rr+irregular*wig*activity);
   return V(Math.cos(t)*a,yy*len+(F?.0034*Math.sin(t*3.4+yy*23+j)*wig*activity:0),Math.sin(t)*a);
  };
  const colors=['#976a22','#bc872b','#ad7a27','#25232c','#242632','#171c28','#1d2230','#f5b52b','#ffca32','#ffcc39','#ffdb63'];
  const gcol=(v,h,t,j)=>{
   const high=h>.943,neglect=(h>.70&&h<.921?.10:.046)*Math.pow(Math.max(0,Math.sin(5*t+j*4.7+h*11)),7);
   const factor=1+.111*Math.sin(t*2.17+j*.71)+(high?.026:.084)*Math.sin(t*4.9+h*47+j)+(high?.009:.051)*Math.sin(t*11+h*87)-neglect;
   return tone(colors[v],t+2*h,.04).multiplyScalar(factor*(v<=2?1.22:v>=7?1.16:1));
  };
  function bands(rows,{inside=false}={}){
   for(let k=0;k<rows.length-1;k++){
    const [u,a,c]=rows[k],[v,b,d]=rows[k+1];
    const dh=(v-u)*len,dr=(b-a)*r;
    for(let i=0;i<N;i++){
     const l=turns[i],h=turns[(i+1)%N],t=l+PI/N, outward=V(Math.cos(t),0,Math.sin(t)).multiplyScalar(inside?-1:1);
     const X=num(a,u,l),Y=num(a,u,h),Z0=num(b,v,h),W=num(b,v,l);
     const normal=(p)=>V(Math.cos(p)*dh,-dr,Math.sin(p)*dh).multiplyScalar(inside?-1:1).normalize();
     const normals=Math.abs(dh)+Math.abs(dr)>1e-8?[normal(l),normal(h),normal(h),normal(l)]:null;
     const c1=gcol(c,u,l,j),c2=gcol(c,u,h,j),c3=gcol(d,v,h,j),c4=gcol(d,v,l,j);
     const expect=normals?normal(t):Math.abs(v-u)<.0002?V(0,inside?-1:1,0):outward;
     quad(X,Y,Z0,W,c1,c2,c3,c4,A,expect,normals);
    }
   }
  }
  let main=[
   [0,.71,0],[.109,.83,0],[.160,.879,1],[.218,.899,2],[.235,.892,5],
   [.305,.927,5],[.320,.956,7],[.386,1.005,7],[.406,1.009,4],
   [.455,1.027,4],[.470,1.051,1],[.549,1.102,7],[.572,1.105,4],
   [.658,1.187,5],[.695,1.246,5],[.713,1.192,6],[.752,1.214,4],
   [.819,1.289,5],[.848,1.291,7],[.869,1.266,8],[.887,1.213,9],
   [.900,1.174,5],[.929,1.079,4],[.951,.978,6]
  ];
  if(j===3)main=[
   [0,.73,0],[.110,.824,1],[.160,.878,7],[.208,.902,4],
   [.262,.949,4],[.285,.970,7],[.331,.997,7],[.371,1.020,4],
   [.433,1.030,5],[.455,1.066,8],[.508,1.102,7],[.540,1.121,4],
   [.616,1.168,5],[.653,1.227,6],[.707,1.290,6],[.754,1.300,5],
   [.795,1.319,6],[.836,1.350,6],[.867,1.362,6],[.901,1.320,7],
   [.921,1.272,6],[.946,1.212,7],
  ];
  // Individual reference-observed band registration. The outer collar and nose still meet at the same terminal row.
  const bandProfile=(h)=>{
   const keys=j===1?[[0,0],[.34,.393],[.455,.551],[.549,.675],[.572,.697],[.658,.736],[.745,.788],[.819,.853],[.892,.923],[.951,.951]]:
    j===0?[[0,0],[.26,.278],[.397,.438],[.467,.515],[.55,.600],[.67,.701],[.82,.834],[.90,.907],[.951,.951]]:null;
   if(!keys||h>=.951)return h;
   for(let k=1;k<keys.length;k++){
    const [a,b]=keys[k-1],[c,d]=keys[k];if(h<=c)return b+(d-b)*(h-a)/(c-a);
   }
   return h;
  };
  main=main.map(([y,r,c])=>[bandProfile(y),r,c]);
  if(F)bands(main);
  else{
   // Far bands keep abrupt gold/charcoal boundaries with one surface strip per constant color.
   // Evaluating these end radii at the full outline preserves the flares instead of recoloring a cone.
   const radius=(y)=>{
    for(let k=0;k<main.length-1;k++){
     const [a,r]=main[k],[b,s]=main[k+1];
     if(y<=b)return r+(s-r)*Math.max(0,Math.min(1,(y-a)/(b-a)));
    }
    return main.at(-1)[1];
   };
   const ranges=j===3?[[0,.198,1],[.198,.282,4],[.282,.351,7],[.351,.455,5],[.455,.522,7],
    [.522,.654,5],[.654,.836,6],[.836,.905,6],[.905,.933,6],[.933,.946,7]]:
    [[0,.222,1],[.222,.318,5],[.318,.398,7],[.398,.467,4],[.467,.570,7],
     [.570,.700,5],[.700,.821,5],[.821,.847,6],[.847,.892,8],[.892,.951,5]];
   for(const [u,v,c]of ranges){const a=bandProfile(u),b=bandProfile(v);bands([[a,radius(a),c],[b,radius(b),c]]);}
  }
  // Rolled decorative lips, with real inner walls and an inset sculptural gold centerpiece.
  if(j===3){
   bands([[.946,1.212,7],[.956,1.202,8],[.964,1.150,8],[.967,1.117,7],[.967,1.019,4],[.969,.910,4],[.966,.817,5],[.950,.767,5]]);
   bands([[.860,.768,3],[.950,.767,5]],{inside:true});
   bands([[.860,.780,3],[.8603,.614,3],[.858,.455,5]]);
  }else{
   bands([[.951,.978,6],[.964,.969,6],[.965,.837,3],[.953,.802,5]]);
   bands([[.875,.801,3],[.953,.802,5]],{inside:true});
   bands([[.875,.816,3],[.8753,.661,3],[.874,.550,5]]);
  }
  const tipLength=j===3?1.19:j===2?1.227:j===0?1.227:1.231;
  const nose=j===3?[[.846,.532,3],[.913,.714,0],[.969,.734,1],[.993,.743,8],[1.038,.676,9],[1.082,.559,9],[1.137,.327,10],[tipLength,.018,10]]:
  [[.861,.623,3],[.902,.776,0],[.953,.799,1],[j===1?.996:.985,.816,8],[1.008,.789,9],[1.065,.616,9],[1.133,.393,10],[tipLength-.030,.107,9],[tipLength,.018,10]];
  bands(F?nose:nose.filter((_,i)=>![2,5,7].includes(i)||i===nose.length-1));
  const top=V(0,tipLength*len+.001,0);
  for(let i=0;i<N;i++){
   const a=turns[i],b=turns[(i+1)%N];tri(num(.018,tipLength,a,.21),num(.018,tipLength,b,.21),top,gcol(9,1,a,j),gcol(9,1,b,j),C(colors[10]),A,U);
  }
  if(F){
   // Original small, surface-following scuffs in the bright bands. Dark fill is still vertex color.
   const cuts=j===3?[.303,.485,.913,.932]:[.338,.485,.521,.868,.885];
   const sample=(y)=>{
     for(let k=0;k<main.length-1;k++){
      const [a,r]=main[k],[b,s]=main[k+1];
      if(y<=b)return r+(s-r)*Math.max(0,Math.min(1,(y-a)/(b-a)));
     }return main.at(-1)[1];
   };
   for(let m=0;m<cuts.length;m++){
    const t=.39+m*1.47+j*.80,y=bandProfile(cuts[m]),a=num(sample(y)+.007,y,t);
    const y1=y+.004,y2=y+.013,b=num(sample(y1)+.007,y1,t+.189),d=num(sample(y2)+.007,y2,t+.130);
    tri(a,b,d,tone('#ba873a',m,.16),tone('#efd069',m,.18),tone('#99723a',m,.18),A,V(Math.cos(t),0,Math.sin(t)));
   }
  }

 }
 const g=new T.BufferGeometry();g.name='Air Defense 11 / merged vertex finish';
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));
 g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));g.setIndex(indices);g.computeBoundingBox();g.computeBoundingSphere();
 return g;
}
function get(T,detail){
 let c=cached.get(T);
 if(!c){c={g:new Map(),m:new T.MeshStandardMaterial({name:'Air Defense 11 / shared vertex finish',vertexColors:true,roughness:.67,metalness:.026})};cached.set(T,c);}
 if(!c.g.has(detail))c.g.set(detail,geometry(T,detail));
 return {g:c.g.get(detail),m:c.m};
}
function group(T,detail,batched){
 const g=new T.Group();g.name='Air Defense · Level 11 '+(batched?'(instances)':'(standard)');
 g.userData={...airDefense11Spec,detail,batched};return g;
}
function draw(o,shadows){o.name='Air Defense 11 / merged vertex finish';o.castShadow=!!shadows;o.receiveShadow=!!shadows;return o;}
export function createAirDefense11(T,{detail=true,shadows=true}={}){
 const root=group(T,!!detail,false),{g,m}=get(T,!!detail);root.add(draw(new T.Mesh(g,m),shadows));return root;
}
export function instanceAirDefense11(T,matrices,{detail=true,shadows=true}={}){
 const root=group(T,!!detail,true);if(!matrices.length)return root;
 const {g,m}=get(T,!!detail),o=draw(new T.InstancedMesh(g,m,matrices.length),shadows);
 matrices.forEach((t,i)=>o.setMatrixAt(i,t));o.instanceMatrix.needsUpdate=true;o.computeBoundingBox();o.computeBoundingSphere();root.add(o);return root;
}
export function batchAirDefense11(T,placements,options={}){
 return instanceAirDefense11(T,placements.map(p=>{
  if(p?.isMatrix4)return p;if(p?.matrix?.isMatrix4)return p.matrix;
  if(!p||![p.x??0,p.y??0,p.z??0,p.rotation??0].every(Number.isFinite))throw new TypeError('Use a Matrix4, {matrix}, or {x,y,z,rotation} in radians.');
  return new T.Matrix4().makeRotationY(p.rotation??0).setPosition(p.x??0,p.y??0,p.z??0);
 }),options);
}
export function removeAirDefense11(g){g.removeFromParent();g.traverse(o=>{if(o.isInstancedMesh)o.dispose();});g.clear();}
