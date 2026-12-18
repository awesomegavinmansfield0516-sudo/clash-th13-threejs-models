// Original, non-functional, static illustration. Ready/Depleted are visual states only.
export const infernoTower7FarSpec=Object.freeze({id:'inferno-tower-7-far',level:7,townHall:13,placements:3,
 footprint:Object.freeze([2,2]),origin:Object.freeze([0,0,0]),unitsPerTile:1,up:'+Y',
 front:'+Z',maxAttackCssPx:21,attackOnly:true,heightByMode:Object.freeze({single:2.754350423812866,multi:2.8344175815582275}),modes:Object.freeze(['single','multi']),states:Object.freeze(['ready','depleted'])});
const cached=new WeakMap(),PI=Math.PI,COLOR_HEADROOM=1.20;
function buildGeometry(T,mode,charged){
 const V=(x,y,z)=>new T.Vector3(x,y,z),up=V(0,1,0),dn=V(0,-1,0),I=new T.Matrix4(),NMat=new T.Matrix3();
 const parts=[];const positions=[],normals=[],colors=[],emission=[],indices=[],vertexMap=new Map();
 const paint=(hex,v=1)=>new T.Color(hex).multiplyScalar(v);
 const matrix=(x=0,y=0,z=0,rx=0,ry=0,rz=0)=>new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,ry,rz,'YXZ')).setPosition(x,y,z);
 const at=(A,x=0,y=0,z=0,rx=0,ry=0,rz=0)=>A.clone().multiply(matrix(x,y,z,rx,ry,rz));
 const noise=(a,b=0,c=0)=>Math.sin(a*2.915+b*5.39+c*1.131);
 const oct=(w,d,c,x=0,z=0)=>[[-w+c,-d],[w-c,-d],[w,-d+c],[w,d-c],[w-c,d],[-w+c,d],[-w,d-c],[-w,-d+c]].map(([a,b])=>[a+x,b+z]);
 const len=(x,z)=>Math.hypot(x,z);
 const vf=([x,z],y)=>V(x,y,z);
 function section(y){
  const smooth=t=>{const a=Math.max(0,Math.min(1,t));return a*a*(3-2*a);};
  const foot=1-smooth(y/.891);
  const shoulder=smooth((y-1.62)/.22)*(1-smooth((y-2.17)/.21));
  return [1+.090*foot-.053*shoulder,.042*foot,.024*foot];
 }
 function add(p,n,c,A){
  const f=p.clone().applyMatrix4(A),nn=n.clone().applyNormalMatrix(NMat);
  const [sc,dx,dz]=section(f.y),a0=section(f.y-.0002),b0=section(f.y+.0002);
  const ds=(b0[0]-a0[0])/.0004,dyx=(b0[1]-a0[1])/.0004,dyz=(b0[2]-a0[2])/.0004;
  nn.set(nn.x/sc,nn.y-(nn.x*(ds*f.x+dyx)+nn.z*(ds*f.z+dyz))/sc,nn.z/sc).normalize();
  f.x=f.x*sc+dx;f.z=f.z*sc+dz;
  const v=Math.abs(f.x),u=Math.abs(f.z);
  const ease=a=>Math.pow(Math.max(0,a-.54)/.42,2);
  const ax0=f.x<0?0.011105:-0.0014717,az0=f.z<0?0.0006606:0.0011832;
  f.x+=Math.sign(f.x)*ease(v)*ax0;f.z+=Math.sign(f.z)*ease(u)*az0;
  nn.x/=(1+2*ax0*Math.max(0,v-.54)/(.42*.42));
  nn.z/=(1+2*az0*Math.max(0,u-.54)/(.42*.42));nn.normalize();

  if(mode==='single' && f.y>2.40){
   const eps=0.025771744378749184;
   f.y=2.40+(f.y-2.40)*(1+eps);nn.y/=(1+eps);nn.normalize();
  }
  const a=[...f.toArray(),...nn.toArray(),c.r,c.g,c.b].map(Math.fround);
  const e=charged?(c._glow??0):0;const hash=a.map((q,i)=>Math.round(q*(i<3?1e7:1e6))).join('/')+'/'+e;
  let id=vertexMap.get(hash);
  if(id===undefined){id=positions.length/3;vertexMap.set(hash,id);positions.push(...a.slice(0,3));normals.push(...a.slice(3,6));colors.push(...a.slice(6,9));emission.push(e);}
  indices.push(id);
 }
 function tri(a,b,c,ca,cb,cc,A=I,desired=up){
  const n=b.clone().sub(a).cross(c.clone().sub(a));if(n.lengthSq()<1e-14)return;n.normalize();
  NMat.getNormalMatrix(A);
  if(n.dot(desired)<0){n.negate();add(a,n,ca,A);add(c,n,cc,A);add(b,n,cb,A);}
  else{add(a,n,ca,A);add(b,n,cb,A);add(c,n,cc,A);}
 }
 function quad(a,b,c,d,cs,A,w){tri(a,b,c,cs[0],cs[1],cs[2],A,w);tri(a,c,d,cs[0],cs[2],cs[3],A,w);}
 function cap(P,C,A,w){
  for(const [a,b,c]of T.ShapeUtils.triangulateShape(P.map(v=>new T.Vector2(v.x,v.z)),[]))tri(P[a],P[b],P[c],C[a],C[b],C[c],A,w);
 }
 function loft(rows,A=I,{top=true,bottom=true,seed=0,worn=false,warp=null,radiance=null}={}){
  const points=rows.map(([y,p],k)=>p.map(([x,z],i)=>V(x,warp?warp(y,x,z,k,i):y,z)));
  const clr=rows.map(([,p,hex],k)=>p.map(([x,z],i)=>{
   const xcol=typeof hex==='function'?hex(x,z,k,i):hex;
   const c=paint(xcol,1+(worn?.123:.045)*noise(i,k,seed));
   ;
   ;
   return c;
  }));
  for(let k=0;k<rows.length-1;k++){
   const P=points[k],Q=points[k+1];
   for(let i=0;i<P.length;i++){
    const j=(i+1)%P.length,w=V(P[j].z-P[i].z,0,P[i].x-P[j].x);
    const cs=[clr[k][i],clr[k][j],clr[k+1][j],clr[k+1][i]];
    quad(P[i],P[j],Q[j],Q[i],cs,A,w);
   }
  }
  if(bottom)cap(points[0],clr[0],A,dn);if(top)cap(points.at(-1),clr.at(-1),A,up);
 }
 function breakEdge(P,seed,amp){
  return P.flatMap(([x,z],i)=>{
   const [u,v]=P[(i+1)%P.length],f=.27+.31*(.5+.5*noise(i,0,seed)),n=noise(i,2,seed)*amp;
   const r=len(v-z,x-u)||1;
   return [[x,z],[x+(u-x)*f+(v-z)*n/r,z+(v-z)*f+(x-u)*n/r]];
  });
 }
 function plate(A,w,d,h,b,cl,cut=Math.min(w,d)*.23,seed=0,wear=false){
  const f=(r)=>true&&Math.min(w,d)<.097?
   [[-w+r,-d+r],[w-r,-d+r],[w-r,d-r],[-w+r,d-r]]:
   oct(w-r,d-r,Math.max(.004,cut-r*.54));
  const deco=wear&&Math.max(w,d)>.176&&h>.103&&h<.209;
  const p=(r)=>f(r);
  const rows=true&&Math.min(w,d)<.099?[
    [-h/2,p(0),cl[0]],
    [h/2,p(b*.71),cl[2]]]:
    [[-h/2,p(b*.39),cl[0]],[h/2-b*.8,p(0),cl[1]],[h/2,p(b*.81),cl[2]]];
  // Exposed top facets receive chipped and worn paint as part of the geometry, not a decal.
  const textured=false;
  loft(rows,A,{seed,worn:deco,bottom:(true&&h>.14)||(h>.120&&Math.max(w,d)>.15),top:!textured});
  if(textured){
   const [y,Q,ch]=rows.at(-1),n=Q.length,poly=Q.map(p=>vf(p,y));
   const face=poly.map((p,i)=>{
    const c=paint(ch,1+.074*noise(i,0,seed)+.037*noise(p.x,p.z,5.893));
    const wear=.043+.031*noise(i,seed,.92);
    return c.lerp(paint('#9e6b37'),wear);
   });
   if(d<(w*2.8)){
    const hand=Q.map(([x,z],i)=>V(x*.966+(noise(i,1,seed)*.003),y+.0015,z*.948));
    for(let i=0;i<n;i++){
     const j=(i+1)%n,c=face[i],c1=face[j];
     quad(poly[i],poly[j],hand[j],hand[i],[c,c1,c1.clone().multiplyScalar(.98),c.clone().multiplyScalar(1.005)],A,up);
    }
    cap(hand,face,A,up);
   }else cap(poly,face,A,up);
  }

 }
 const O=(y,w,d,c,shade,x=0,z=0)=>[y,oct(w,d,c,x,z),shade];
 const P=(r,n,phase=0,seed=0,jitter=0)=>Array.from({length:n},(_,i)=>{
  const t=2*PI*i/n+phase,k=r*(1+jitter*noise(i,seed));return [Math.cos(t)*k,Math.sin(t)*k];
 });
 const gl=(hot,cold='#312427',e=.67)=>{
  const c=paint(charged?hot:cold);c._glow=charged?e:0;return c;
 };
 const shapeColor=(s,i,k=0,where=0)=>paint(s,1+.12*noise(i,k,where));
 function ring(profile,A,pts,phase=0,seed=0,{hot=false,rough=0}={}){
  const rows=profile.map(([y,r,lit,cold,e],k)=>{
   const poly=P(r,pts,phase,seed,rough);
   const pos=poly.map(([x,z],i)=>V(x,y+(rough?rough*.14*noise(i,k*.38,seed):0),z));
   const color=pos.map((_,i)=>{
    const apply=hot&&k>3&&charged&&Math.sin(i/pts*2*PI-.80)>.31;
    const q=gl(lit,cold??lit,e??0);
    if(hot&&k>3){
     q.lerp(paint(apply?'#c8412d':charged?'#592b25':'#292633'),.13+.15*Math.abs(noise(i,k,seed)));
     if(apply)q._glow=Math.min(.62,(e??0)+.18*(k-3));
    }
    q.multiplyScalar(1+(rough?.18:.083)*noise(i,k,seed));return q;
   });return [pos,color];
  });
  for(let k=0;k+1<rows.length;k++){
   const [a,c]=rows[k],[b,d]=rows[k+1];
   for(let i=0;i<pts;i++){
    const j=(i+1)%pts;
    const u=b[i].clone().sub(a[i]).cross(b[j].clone().sub(a[i]));
    const v=b[j].clone().sub(a[i]).cross(a[j].clone().sub(a[i]));
    tri(a[i],b[i],b[j],c[i],d[i],d[j],A,u);
    tri(a[i],b[j],a[j],c[i],d[j],c[j],A,v);
   }
  }
 }
 function polyFace(A,outline,y,th,cl){
  const p=outline.map(([x,z])=>[x,z]),k=.08;
  loft([[y-th,p,cl[0]],[y-th*.37,p,cl[1]],[y,p.map(([x,z])=>[x*(1-k),z*(1-k)]),cl[2]]],A,{top:true,bottom:false,seed:.8,worn:false});
 }
 function slabFace(A,outline,depth,cl,notch=.007,back=0){
  const front=V(0,0,1);
  const pts=outline.map(([x,y])=>new T.Vector2(x,y));
  const a=outline.map(([x,y],i)=>V(x,y,depth));
  const mx=outline.reduce((r,p)=>r+p[0],0)/outline.length,my=outline.reduce((r,p)=>r+p[1],0)/outline.length;
  const b=outline.map(([x,y],i)=>V(x*.87+mx*.13,y*.91+my*.09,depth+notch*(1+.28*noise(i,mx,my))));
  const n=a.length,turn=Math.sign(outline.reduce((sum,[x,y],i)=>sum+x*outline[(i+1)%n][1]-y*outline[(i+1)%n][0],0));
  for(let i=0;i<n;i++){
   const j=(i+1)%n,c=shapeColor(cl[0],i,1),d=shapeColor(cl[1],i,2);
   quad(a[i],a[j],b[j],b[i],[c,c,d,d],A,front);
   if(back){
    const z=V(0,0,-back),p=a[i].clone().add(z),q=a[j].clone().add(z);
    quad(p,q,a[j],a[i],[c,c,c,d],A,V(a[j].y-a[i].y,a[i].x-a[j].x,0).multiplyScalar(turn));
   }
  }
  for(const [i,j,k]of T.ShapeUtils.triangulateShape(pts,[]))
   tri(b[i],b[j],b[k],shapeColor(cl[2],i,3),shapeColor(cl[2],j,3),shapeColor(cl[2],k,3),A,front);
 }
 const iron=['#262731','#3c424d','#54576b'];
 const charcoal=['#202931','#2c3a42','#3b4a51'];
 const violet=['#3f2a46','#69466d','#795583'];
 const fr=-PI/4;
 const levels=(a,keep)=>a.filter((_,i)=>keep.includes(i));
 const front=matrix(0,0,0,0,fr);
 parts.push(['Apron and hearth',indices.length/3]);
 // Stone apron and sculpted exposed lava at the foot of the open near arch.
 const outline=P(.758,10,.108,2,.053);
 let perimeter=outline.map(([x,z],i)=>[x*(.98+.021*noise(i,2)+0.013*noise(i,7)),z*(1+.025*noise(i,1)-0.013*.84*noise(i,3))]);
 const floorC=['#4f4a44','#71665c','#8e8072'];
 loft([[0,perimeter.map(([x,z])=>[x*.90,z*.89]),floorC[0]],[.041,perimeter,(x,z,k,i)=>z<-.26?'#665e59':x>.21?'#79695e':'#71665c'],
  [.101,perimeter.map(([x,z],i)=>[x*(.927+.023*noise(i)),z*(.946+.022*noise(i,2))]),floorC[2]]],I,
  {seed:15,worn:true,warp:(y,x,z,k,i)=>y+(k>0?.024*noise(i,k,4):0)});
 for(let i=0;i<(3);i++){
  const count=5,a=fr-1.34+(2.84/count)*[0, 2, 4][i],f=matrix(0,0,0,0,a);
  const n=noise(i,3,1),m=noise(i,1,2),r=.730+.065*n;
  const y=.043+.017*m,w=.069+.024*noise(i,.4),z=.060+.025*m;
  const tone=['#685b50','#7e7165','#9c8d7c','#82766c','#696160'][i%5];
  const q=oct(w,z,Math.min(w,z)*.38,0,r);
  loft([[0,q.map(([x,z])=>[x*.88,z]),'#4c4644'],[y,q.map(([x,z])=>[x*.84,z*.96+r*.04]),tone]],f,{seed:i+19,worn:false});
 }
 const hot=at(front,.030,0,.538);
 const puddle=[[-.302,.041],[-.275,.135],[-.185,.237],[.033,.259],[.221,.189],[.280,.096],[.197,-.003],[.034,-.095],[-.215,-.066]].filter((_,i)=>![1, 6].includes(i));
 const c0=puddle.map(([x,z],i)=>V(x,.131+.007*noise(i),z));
 const c1=puddle.map(([x,z],i)=>V(x*.83,.149+.010*noise(i,2),z*.84));
 const inner=V(.004,.169,.042);
 for(let i=0;i<c0.length;i++){
  const j=(i+1)%c0.length;
  quad(c0[i],c0[j],c1[j],c1[i],[gl('#bc3d13','#302d33',.39),gl('#e05a12','#302a2d',.47),gl('#ff9615','#392e2c',.58),gl('#fa8714','#312a2d',.53)],hot,up);
  tri(c1[i],c1[j],inner,gl('#fc9714','#342d2b',.62),gl('#ffb418','#3a3030',.70),gl('#ffcd24','#3c3230',.94),hot,up);
 }
 parts.push(['Supports and ash ledges',indices.length/3]);
 // Uneven slate piles wrapped around four bronze splayed supports, not a cylindrical pedestal.
 const heelTones=[['#242a3a','#394052','#5a5068'],['#212a32','#303e4b','#455a64'],['#272637','#474157','#625470'],['#1e2a31','#31414a','#405661']];
 for(let i=0;i<4;i++){
  const w=fr+(i+.5)*PI/2,z=.538+(i===1?.021:0),F=matrix(0,0,0,0,w),A=at(F,.009*noise(i),0,z);
  const R=(y,b,d,k,c,x=0,o=0)=>{
   const q=oct(b,d,k,x,o).map(([u,v],j)=>[u+.011*noise(j,i,1),v+.009*noise(j,2,i)]);
   const a=0.008,D=0.017;
  return [y+(y>.08?Math.sin((i+1)*2.3+y*13)*D:0),q.map(([u,w],r)=>[u*(1+(y>.095&&y<.48?a:0)),w+(y>.09&&y<.43?(w>0?0.024:-0.024)*((r%3!==0)?1:.59):0)]),c];
  };
  const hc=heelTones[i].slice();
  if(i===0)hc[2]='#56516c';else if(i===1)hc[2]='#405864';else if(i===3)hc[1]='#343a48';
  loft(levels([
   R(0,.216,.246,.093,hc[0],.005,.031),R(.070,.274,.277,.103,hc[0],0,.017),
   R(.198,.248,.232,.091,(x,z)=>i===0&&x>.075?'#394654':i===1&&x<-.070?'#263e49':hc[1],-.008,.004),
   R(.243,.213,.208,.065,(x,z)=>i===0&&x<-.035?'#645c77':z>.10?'#414d60':hc[2],.003,-.041),R(.424,.157,.164,.051,i===3?'#4c4858':'#3e4657',.012,-.069),
   R(.571,.143,.145,.046,i===0?'#6b5147':'#524958',.012,-.132),R(.735,.118,.118,.038,'#735045',.009,-.199)
  ],[0, 1, 4, 6]),A,{seed:i+3,worn:true,warp:(y,x,z,k,j)=>y+(0)});
  const J=at(F,-.013,.001,.178);
  loft(levels([
   O(.050,.244,.290,.063,'#38282b'),O(.182,.241,.316,.062,'#5b3831'),O(.391,.220,.334,.067,'#79513a',0,-.016),
   O(.651,.177,.274,.052,(x,z)=>x>.072?'#a56341':z<.006?'#7b4931':'#885538',.014,-.084),O(.837,.158,.181,.045,(x,z)=>x>.036?'#a4694a':z<.04?'#784a38':'#8d5a40',.019,-.087),O(.881,.126,.151,.041,'#704432',.026,-.117)
  ],[0, 2, 5]),J,{seed:i+7,worn:true,bottom:false});
  // On the visible near-left shoulder the bronze saddle rises behind a low stepped heel.
  if(i===3){
   const shoulder=at(F,i===3?-.017:.011,0,.018,0,0,.069*noise(i));
   const cl=i===3?['#46322b','#73503e','#985c40']:['#423532','#695349','#897268'];
   loft(levels([
    O(.364,.119,.165,.041,cl[0],0,.501),O(.491,.133,.173,.042,cl[1],0,.484),
    O(.668,.129,.179,.045,cl[1],.011,.440),O(.805,.115,.180,.041,cl[2],.018,.389),
    O(.903,.097,.141,.037,cl[2],.028,.330),O(.942,.077,.118,.035,cl[1],.036,.290)
   ],[0,3,5]),shoulder,{seed:i+31,worn:true,
    warp:(y,x,z,k,j)=>y+(0)});
  }
  // Broad chopped slate scales emphasize the split lower heel instead of the oval silhouette.
  const boot=at(A,.025,0,.133,0,0,.058*noise(i));
  if(i===0||i===1)loft(levels([O(.010,.208,.134,.074,'#262532'),O(.083,.208,.163,.051,(x,z)=>i===0?'#333448':'#3b374a'),
   O(.192,.183,.144,.051,(x,z)=>x>.043?'#514e66':'#3d455b'),O(.256,.136,.098,.046,(x,z)=>z>.07?'#606482':'#515b71')],[0,3]),boot,{seed:i+33,worn:false});
  const shin=at(A,.018,.365,.110,.63,0,.136*noise(i));
  if([0, 1].includes(i))slabFace(shin,[[-.074,.031],[.086,.052],[.047,-.076]],.012,
   ['#1e2b34','#2b3f48','#557e7d'],.011,0);
  if(i===1){
   const A=at(F,-.193,0,.451,0,.158,-.077);
   loft(levels([O(.056,.073,.138,.041,'#58534f'),O(.132,.105,.167,.047,'#817870'),
     O(.197,.104,.151,.042,(x,z)=>x>-.035?'#97897c':'#746b63'),
     O(.228,.088,.141,.043,'#696057'),O(.267,.096,.150,.043,'#8d8176'),
     O(.354,.069,.110,.036,(x,z)=>z>.025?'#aa9989':'#827970'),
     O(.414,.052,.079,.029,'#786d67')],[0, 4, 6]),
     A,{seed:23,worn:true,warp:(y,x,z,k,j)=>y+(0)});
  }
  ;
 }
 const sill=at(front,0,.084,.257);
 loft([O(.125,.296,.174,.069,'#3a2928'),O(.224,.286,.194,.061,'#60432a'),
  O(.532,.251,.177,.064,'#37303a'),O(.686,.229,.160,.054,'#50404a')],sill,{seed:21,worn:true,radiance:(x,z,k)=>z>.11&&k<3?(.06+.047*(2-k))*(1-Math.min(1,Math.abs(x)*2.3)):0});
 // The cavity contains dark smoke-stained ledges, not a raised stairway.
 for(let i=0;i<1;i++){
  const T0=at(front,.007,.218+i*.082,.455-i*.041,.08,0,-.054);
  const w=.211-i*.019;
  loft([O(-.035,w,.075,.039,'#2d2e32'),
      O(.021,w*.94,.076,.040,charged?'#59432c':'#4a474d'),
      O(.035,w*.94,.063,.038,charged?'#5a4933':'#4a474d')],T0,
      {bottom:false,seed:i+11,worn:false,radiance:(x,z,k)=>z>.025&&k<3&&i===0?.12+.08*(1-Math.min(1,Math.abs(x)*3)):0});
 }
 const tooth=at(front,.014,.675,.471,.19,0,-.079);
 loft([O(-.073,.081,.054,.030,'#385a79'),O(.043,.136,.074,.040,'#7a98c3'),
  O(.066,.124,.073,.034,'#b2b6d6')],tooth,{seed:19,worn:true});
 parts.push(['Shaft and panels',indices.length/3]);
 // The central basalt form tapers into a gold-stained foot, with four recessed windows.
 loft(levels([O(.545,.251,.256,.056,'#27232e'),O(.649,.329,.319,.070,'#463044'),
  O(.721,.343,.333,.076,'#6b385c'),O(.776,.334,.325,.077,'#8d4f79'),
  O(.823,.292,.289,.062,'#4b3a52'),O(1.650,.283,.294,.068,'#463745'),
  O(1.805,.382,.399,.079,'#3f3440'),O(1.940,.357,.367,.086,'#543752')],[0, 2, 5, 7]),I,{seed:12,worn:true});
 for(let j=0;j<4;j++){
  const A=matrix(0,.118,0,0,fr+j*PI/2);A.scale(V(.83,.975,.817));
  const rus=['#684126','#95602c','#b5823b'];
  const border=[[-.258,.742],[.266,.732],[.257,1.590],[.217,1.659],[-.211,1.664],[-.268,1.557]];
  slabFace(A,border.filter((_,i)=>i!==3&&i!==5),.422,['#2c242b','#3d2d36','#4e3541'],.012);
  if(j%2===0)for(const s of [-1,1]){
   const T1=at(A,s*.105,.0,.083);
   const rows=5;
   for(let k=0;k<rows;k++){
    const n=noise(k,j,s),y=.778+k*.173+.008*noise(j,k,s),yy=y+.145+.016*n;
    const col=charged?['#ab3512','#b84014','#e8631a','#d55d1c','#ad3510'][k]:['#332b2c','#3f292a','#493431','#4a3730','#3f2f30'][k];
    const ul=V(-.085,y+.008*n,.343),ur=V(.079,y-.014*n,.359),br=V(.076,yy-.020*n,.358),bl=V(-.079,yy+.004*n,.350),mid=V(-.027+.023*n,y+.077,.374);
    if(k%2===0||1===2){
     const p=gl(col,col,.45),q=gl(k%2?'#e6741b':'#f68720','#49362e',.64+.07*n),w=V(0,0,1);
     tri(ul,ur,mid,p,p,q,T1,w);tri(ur,br,mid,p,p,q,T1,w);
     tri(br,bl,mid,p,p,q,T1,w);tri(bl,ul,mid,p,p,q,T1,w);
    }else quad(ul,ur,br,bl,[gl(col,col,.44),gl(col,col,.41),gl(k%2?'#e36c18':'#ec791b','#45332e',.56+.03*n),gl(col,col,.50)],T1,V(0,0,1));
   }
  }
  if(j%2===0)slabFace(A,[[-.020,.724],[.029,.729],[.036,1.720],[-.027,1.714]],.462,['#1f252e','#2d3338','#3a3d42'],.015);
  else{
   const plateZ=.399,y0=.738,y1=1.622,H=y1-y0;
   const panel=at(A,.008,0,plateZ);
   const band=(y,w,cl)=>O(y,w,.041,.022,cl,0,0);
   loft(levels([band(y0,.227,'#795634'),band(y0+.045,.236,'#987041'),band(y0+.072,.217,'#78556c'),
     band(y0+H*.39,.218,'#60445d'),band(y0+H*.47,.220,'#8d5c80'),band(y0+H*.52,.218,'#63475d'),
     band(y1-.062,.220,'#61485c'),band(y1,.232,'#9a6942')],[0, 4, 7]),panel,{seed:j+21,worn:false});
  }
  if(j%2===0)for(const s of [-1,1]){
   const bar=at(A,s*.257,0,.382,.015,0,.018*s);
   const B=(y,w,d,c)=>O(y,w,d,Math.min(w,d)*.41,c);
   loft(levels([B(.738,.058,.052,'#765237'),B(.784,.074,.048,'#634052'),
    B(1.135,.073,.046,'#5e435d'),B(1.166,.073,.047,'#915687'),B(1.202,.071,.044,'#61425e'),
    B(1.561,.066,.043,'#583a54'),B(1.585,.068,.041,'#785946'),B(1.650,.054,.041,'#8d683e')],[0, 7]),
    bar,{seed:j*3+s,worn:false,warp:(y,x,z,k,i)=>y+(0)});

   ;
   ;
  }
  const low=at(A,.012,.670,.350,.289,0,.059);
  loft(levels([O(-.049,.203,.097,.038,'#512d4b'),O(-.031,.213,.106,.044,'#794364'),
   O(.022,.206,.102,.044,(x,z)=>z>.044?'#a46c96':'#985c8c'),O(.045,.182,.090,.041,'#c29ec4')],[0,3]),
   low,{bottom:false,seed:j+17,worn:true});
  if(j%2===0)plate(at(A,-.023,.734,.374,.18,0,-.04),.133,.067,.083,.014,['#4d527e','#6e86b9','#9baded'],.033,j);
 }
 parts.push(['Ice crown and teal sockets',indices.length/3]);
 // Crown's 8 interlocked wedges have plum shoulders, slate jaws and isolated split blue ice.
 loft(levels([O(1.599,.392,.390,.094,'#222832'),O(1.722,.527,.524,.129,'#2e353d'),
  O(1.933,.572,.563,.159,'#343343'),
  O(2.090,.501,.498,.130,(x,z)=>x>.28&&z<.18?'#4d3d54':x<-.14&&z<.11?'#4d3649':'#533c54'),
  O(2.207,.387,.391,.102,(x,z)=>x>.18||z<-.26?'#48323f':'#5c3b4e')],[0,2,4]),I,{seed:1,worn:true});
 for(let i=0;i<8;i++){
  const a=fr+i*PI/4,N=matrix(0,0,0,0,a);
  const ice=i===0||i===3||i===4;
  const w=(ice?.217:.194)+(i===1?.009:0),L=(y,x,r,b,k,c)=>{const row=O(y,x,r,k,c,0,b); if(!ice||2>1)row[1]=row[1].filter((_,i)=>i!==0&&i!==1);return row;};
  const c=ice?['#26384a','#5673a9','#92afe8']:i%2===0?['#202c35','#3c4a56','#586478']:
    ['#252c36','#454253',(x,z)=>z<.40?'#6c486f':x>.066?'#7d4f7e':'#674264'];
  loft(levels([
   L(1.747,w*.66,.129,.476,.031,c[0]),L(1.848,w*.97,.192,.490,.045,c[0]),
   L(1.977,w,.194,.489,.049,c[1]),L(2.057,w*.96,.181,.460,.049,c[1]),
   L(2.119,w*.84,.164,.415,.046,c[2]),L(2.162,w*.66,.148,.385,.041,c[2])
  ],[0, 1, 5]),N,{seed:i+9,worn:true,warp:(y,x,z,k,j)=>y+(0)});
  if(ice){
   const I1=at(N,.008,.069,.052);
   const blue=(y,w,d,k,cl,z)=>{
    const p=oct(w,d,k,0,z).filter((_,i)=>![0,1].includes(i));
    if(true||i===4)return [y,p,cl];
    // Localized abrasions along the icy leading edge, not a full-fixture noise pass.
    const q=p.flatMap(([x,z],j)=>{
     if(j!==3&&j!==5)return [[x,z]];
     const [a,b]=p[(j+1)%p.length],f=.36+.1*noise(j,i);
     const cut=(.011+.008*noise(i,j))*Math.max(.24,Math.sin((y-1.73)*7.8));
     return [[x,z],[x+(a-x)*f+cut*Math.sign((a+x)*-.5),z+(b-z)*f-cut*.9]];
    });return [y,q,cl];
   };
   loft(levels([blue(1.784,.101,.084,.028,'#5974a5',.589),
    blue(1.818,.107,.097,.031,'#6f8ac1',.590),
    blue(1.968,.111,.119,.034,'#7797cd',.576),
    blue(1.994,.207,.139,.054,'#8da7e5',.540),
    blue(2.032,.199,.137,.053,'#aec4f7',.512),
    blue(2.080,.165,.106,.052,(x,z)=>z>.52?'#a9c1f0':'#96ace0',.493),
    blue(2.096,.141,.101,.048,'#90a9e1',.456)],[0, 2, 3, 6]),I1,{
     seed:i+.96,worn:true,warp:(y,x,z,k,j)=>y+(k>1?0.0035*noise(j,k,i):0)
   });
   if(i===0)for(const s of [-1,1]){
    const jaws=at(N,s*.161,0,.08,0,0,s*.027);
    loft([O(1.755,.047,.088,.021,'#15232a',0,.530),O(1.990,.064,.082,.024,'#324450',0,.522)],jaws,{seed:17+s,worn:false});
   }
  }else if(i%2===1||i===6){
   const lug=at(N,.007,1.963,.661,-.198,0,-.058);
   const plateOutline=[[-.151,-.119],[-.091,-.134],[.122,-.138],[.146,-.047],[.137,.096],[.071,.139],[-.077,.142],[-.132,.149]];
   ;
   slabFace(at(lug,.024,.014,.026,0,0,-.097),[[-.073,.055],[.015,.075],[.082,.061],[.043,-.084]],.012,
    ['#1c2e37','#304f58','#74a6a8'],.011,.025);

  }
  ;
 }
 parts.push(['Side wings',indices.length/3]);
 // Side wings only: solid wedges, separated from the near teal sockets.
 for(const [i,az]of [[0,fr-1.26],[1,fr+1.94],[2,fr+3.28]]){
  const A=matrix(0,0,0,0,az);
  const n=noise(i,2);
  loft(levels([O(1.828,.108,.089,.036,'#202933',0,.552),O(1.892,.111,.128,.049,'#283b44',.012*n,.630),
    O(1.949,.102,.163,.052,'#31444a',.021*n,.653),O(1.987,.072,.122,.038,'#405057',.020*n,.597)],[0,2,3]),
    A,{seed:i+7,worn:false,bottom:true});
 }
 parts.push(['Lava curtains',indices.length/3]);
 // Two visible incandescent curtains, wider and hotter toward the facing right. No beam.
 function ribbon(A,rows,colors,seed){
  const layers=[-1, 0, 1];
  const sample=(row,u)=>V(row[3]+u*row[2]*(1+0.029*Math.sin(9.74*row[0]+seed)),row[0]+Math.sin(u*PI)*row[4],row[1]+(.014+row[2]*.32)*(1-u*u));
  const tones=(i,k)=>{
   const f=k/(layers.length-1);
   const c=colors[Math.floor(f*(colors.length-1)+.52)];
   const cool=['#392922','#50332a','#594137','#48332b','#352824'][Math.floor(f*4+.49)];
   const y=rows[i][0],hotTop=Math.max(0,1-Math.abs(y-2.065)/.29),hotFoot=Math.max(0,1-Math.abs(y-.355)/.29);
   const middleFire=Math.max(0,1-Math.abs(y-1.16)/.81);
   const e=.39+.46*Math.sin(f*PI)+hotTop*.09+hotFoot*.065;
   const q=gl(c,cool,e);
   if(seed===8){
    q.lerp(paint('#dd4411'),middleFire*(.13+.22*(1-f)));
    q.lerp(paint('#ffba21'),hotTop*.22+hotFoot*.28);
   }else {
    q.lerp(paint('#ffcc39'),hotTop*.17+hotFoot*.21);
    q.lerp(paint('#e69317'),middleFire*.12*(.33+.67*f));
   }
   q.multiplyScalar(.92+.082*Math.sin(i*1.70+k*.55+seed));return q;
  };
  for(let i=0;i+1<rows.length;i++){
   for(let j=0;j+1<layers.length;j++){
    const a=sample(rows[i],layers[j]),b=sample(rows[i],layers[j+1]),c=sample(rows[i+1],layers[j+1]),d=sample(rows[i+1],layers[j]);
    quad(a,b,c,d,[tones(i,j),tones(i,j+1),tones(i+1,j+1),tones(i+1,j)],A,V(0,.52,1));
    if(j===0||j===layers.length-2){
     const p=j===0?a:b,q=j===0?d:c,raw=gl('#d54c0d','#35292c',.35);
     quad(p,q,q.clone().add(V(0,0,-.034)),p.clone().add(V(0,0,-.037)),[raw,raw,raw,raw],A,V(j===0?-1:1,0,0));
    }
   }
   if(i>2&&i<rows.length-2){
    const l=sample(rows[i],-1).add(V(0,0,-.037)),r=sample(rows[i],1).add(V(0,0,-.037));
    const l1=sample(rows[i+1],-1).add(V(0,0,-.034)),r1=sample(rows[i+1],1).add(V(0,0,-.034)),raw=gl('#bd3a0d','#36292a',.23);
    quad(l,r,r1,l1,[raw,raw,raw,raw],A,V(0,0,-1));
   }
  }
 }
 if(charged)for(const [j,th,rr] of [[0,fr-1.062,.91],[1,fr+1.013,1.025]]){
  const f=matrix(0,0,0,0,th);
  const q=[[2.267,.235,.116,.005,.009],[2.239,.366,.117,-.006,.018],[2.188,.481,.119,.008,.012],[2.100,.583,.113,.020,.010],
     [1.993,.663,.101,.015,.006],[1.896,.698,.088,.011,.003],[1.755,.722,.069,.012,.0],
     [1.441,.735,.064,.007,.009],[1.112,.739,.060,.006,.005],[.726,.744,.056,-.003,.0],[.433,.762,.049,-.006,.003],
     [.282,.736,.050,-.002,.0],[.194,.671,.035,.002,.005]];
  ribbon(f,(q.filter((_,i)=>![1, 3, 7, 9, 11].includes(i))).map(([y,z,w,x,t])=>[y,z*(j===0?.975:1),w*rr*1.0,x*(j===0?-1:1),t]),
    j===1?['#d9470a','#f3740d','#ffa818','#f2870a','#e95609']:['#e5840f','#ffaf24','#ffca38','#ffac16','#e9790a'],7+j);
 }
 parts.push(['Copper collar',indices.length/3]);
 const funnel=at(front,0,0,0);
 ring([[2.098,.285,'#6c4730'],[2.132,.311,'#9b602b'],[2.188,.290,'#cf8b2d'],[2.216,.254,'#86602e'],[2.245,.235,'#58402a'],[2.267,.244,'#aa7635'],[2.293,.228,'#6b4b2a'],[2.318,.226,'#4d3b29'],[2.345,.236,'#b37d3a'],[2.382,.220,'#916436']].filter((_,i)=>[0, 2, 4, 7, 8, 9].includes(i)),funnel,8,.12,11,{rough:0});
 parts.push(['Head and optic wells',indices.length/3]);
 if(mode==='single'){
  const A=at(front,.026,2.485,.029,.367,-.043,-.083);
  A.scale(V(1.030,1.0,.972));
  ring([[-.108,.185,'#452923'],[.040,.281,'#6c352e'],[.139,.309,'#813829'],
   [.167,.289,'#852f2a'],[.168,.211,'#8d3a2b'],[.118,.200,'#8d3b19','#4b2b28',.06],
   [.035,.113,'#e77317','#513730',.47]],A,10,.10,5,{hot:true,rough:.025});
  const n=7;
  const C=P(.120,n,.25,9,.11).map(([x,z],i)=>V(x,.045+.014*noise(i,2),z));
  const R=C.map((p,i)=>V(p.x*(.59+.085*noise(i,7))-.013,.071+(charged?.023:.009)*noise(i,2,4),p.z*.61+.012));
  for(let i=0;i<C.length;i++){
   const j=(i+1)%n;
   const base=gl(i%5===0?'#f2740d':'#e98717','#26313a',.63);
   const rim=gl(i%3===0?'#ffc52a':'#ff9a14','#352e30',.84+.075*noise(i,1));
   quad(C[i],C[j],R[j],R[i],[base,base,rim,rim],A,up);
   const hi=gl(i%3===0?'#ffeb3e':i%4===0?'#f78b10':'#ffc222','#492e25',.91);
   tri(R[i],R[j],V(-.020,charged?.109:.074,.025),rim,rim,hi,A,up);
  }
  ;
 }else{
  // Faceted red-brown prism. Three faces are registerable in the public front still.
  const modelView=V(.222,.566,.794).normalize();
  const q=new T.Quaternion().setFromUnitVectors(V(.577,.577,.577).normalize(),modelView);
  q.premultiply(new T.Quaternion().setFromAxisAngle(modelView,-.920));
  const A=at(front,-.021,2.508,.033).multiply(new T.Matrix4().makeRotationFromQuaternion(q));
  const localEye=modelView.clone().applyQuaternion(q.clone().invert());
  const raw=new T.DodecahedronGeometry(.333,0),at0=raw.getAttribute('position'),faces=new Map();
  for(let i=0;i<at0.count;i+=3){
   const a=V().fromBufferAttribute(at0,i),b=V().fromBufferAttribute(at0,i+1),c=V().fromBufferAttribute(at0,i+2);
   const n=b.clone().sub(a).cross(c.clone().sub(a)).normalize(),key=n.toArray().map(x=>Math.round(x*1000)).join('/');
   if(!faces.has(key))faces.set(key,{n,p:new Map()});
   for(const p of [a,b,c])faces.get(key).p.set(p.toArray().map(x=>Math.round(x*1e5)).join('/'),p);
  }
  const ordered=[...faces.values()].sort((a,b)=>b.n.dot(localEye)-a.n.dot(localEye));
  ordered.forEach(({n,p},i)=>{
   let z=[...p.values()];const C=z.reduce((a,b)=>a.add(b),V(0,0,0)).multiplyScalar(1/z.length),u=z[0].clone().sub(C).normalize(),v=n.clone().cross(u);
   const angle=(p)=>{const d=p.clone().sub(C);return Math.atan2(d.dot(v),d.dot(u));};z.sort((p,q)=>angle(p)-angle(q));
   const activeLens=i<3||i===6||i===8;
   const facing=n.clone().applyQuaternion(q);
   const k=activeLens?(.62+.033*noise(i,2)):.47;
   const Q=z.map((p,j)=>C.clone().lerp(p,k+.035*noise(i,j)).addScaledVector(n,activeLens?-.016:-.011));
   const L=z.map((p,j)=>C.clone().lerp(p,.82+.024*noise(j,i)).addScaledVector(n,.032));
   for(let j=0;j<z.length;j++){
    const t=(j+1)%z.length;
    const clay=shapeColor(i<4?'#81382f':'#603132',i,j);
    const lip=shapeColor(i<3?'#a74d3e':'#7b3b35',j,i);
    if(activeLens||i===4){quad(z[j],z[t],L[t],L[j],[clay,clay,lip,lip],A,n);quad(L[j],L[t],Q[t],Q[j],[lip,lip,clay,clay],A,n);}else quad(z[j],z[t],Q[t],Q[j],[clay,clay,lip,lip],A,n);
    const dim=facing.y<.38&&facing.x<.19;
    const orange=dim?'#c16b2a':j%3===0?'#d74a0e':'#f07814';
    const p0=activeLens?gl(orange,'#2d3038',dim?.20:.54):paint('#593138');
    const b0=activeLens?gl(dim?'#e2a04c':'#ffb52a',dim?'#603e2b':'#39302c',dim?.28:.86):paint('#5f3235');
    const off=0;
    const h=C.clone().lerp(Q[j],.28+off*7).lerp(Q[t],.25).addScaledVector(n,-.013+off);
    tri(Q[j],Q[t],C.clone().addScaledVector(n,-.009),p0,p0,b0,A,n);
   }
  });
  raw.dispose();
 }

 parts.push(['END',indices.length/3]);
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(positions,3));
 g.setAttribute('normal',new T.Int16BufferAttribute(normals.map(x=>Math.max(-32767,Math.min(32767,Math.round(x*32767)))),3,true));
 g.setAttribute('color',new T.Uint16BufferAttribute(colors.map(x=>Math.max(0,Math.min(65535,Math.round(x/COLOR_HEADROOM*65535)))),3,true));
 g.setAttribute('infernoGlow',new T.Uint8BufferAttribute(emission.map(x=>Math.round(Math.max(0,Math.min(1,x))*255)),1,true));
 g.userData.parts=parts;g.setIndex(indices);g.computeBoundingBox();g.computeBoundingSphere();return g;
}
function props(o){
 const detail=false,shadows=o.shadows!==false,mode=o.mode??'single',state=o.state??'ready';
 if(!infernoTower7FarSpec.modes.includes(mode))throw new RangeError('Inferno Tower mode must be single or multi.');
 if(!infernoTower7FarSpec.states.includes(state))throw new RangeError('Inferno Tower state must be ready or depleted.');
 return {detail,shadows,mode,state};
}
function assets(T,o){
 let c=cached.get(T);
 if(!c){
  const material=new T.MeshStandardMaterial({name:'Inferno Tower 7 FAR · shared vertex finish',vertexColors:true,
   color:new T.Color().setRGB(COLOR_HEADROOM,COLOR_HEADROOM,COLOR_HEADROOM),roughness:.79,metalness:.018});
  // Shader uses an additional per-vertex value, not a texture or a second translucent mesh.
  material.onBeforeCompile=shader=>{
   shader.vertexShader='attribute float infernoGlow;\nvarying float vInfernoGlow;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vInfernoGlow = infernoGlow;');
   shader.fragmentShader='varying float vInfernoGlow;\n'+shader.fragmentShader.replace('#include <emissivemap_fragment>',
    '#include <emissivemap_fragment>\n totalEmissiveRadiance += vInfernoGlow * vec3(0.61, 0.149, 0.011);');
  };
  material.customProgramCacheKey=()=> 'war-base-lab-inferno-far-surface-v1';
  c={material,lod:new Map()};cached.set(T,c);
 }
 const key=[o.detail,o.mode,o.state].join('/');
 if(!c.lod.has(key))c.lod.set(key,buildGeometry(T,o.mode,o.state==='ready'));
 return [c.lod.get(key),c.material];
}
function root(T,o,batched){
 const g=new T.Group();g.name='Inferno Tower · Level 7 FAR'+(batched?' · instanced':'');
 g.userData={...infernoTower7FarSpec,...o,batched,representation:'far'};return g;
}
function drawable(m,shadows){m.name='Inferno Tower 7 FAR · static scenery';m.castShadow=shadows;m.receiveShadow=shadows;return m;}
export function createInfernoTower7Far(T,options={}){
 const o=props(options),g=root(T,o,false);g.add(drawable(new T.Mesh(...assets(T,o)),o.shadows));
 const switchTo=newOpts=>{const n=props({...g.userData,...newOpts});const [geo]=assets(T,n);g.children[0].geometry=geo;Object.assign(g.userData,n);return g;};
 g.setMode=mode=>switchTo({mode});g.setState=state=>switchTo({state});return g;
}
function matrixForPlacement(T,p){
 if(p?.isMatrix4)return p;
 if(p?.matrix?.isMatrix4)return p.matrix;
 if(!p||![p.x??0,p.y??0,p.z??0,p.rotation??0].every(Number.isFinite))throw new TypeError('Use a Matrix4, {matrix}, or {x,y,z,rotation} in radians.');
 return new T.Matrix4().makeRotationY(p.rotation??0).setPosition(p.x??0,p.y??0,p.z??0);
}
export function instanceInfernoTower7Far(T,matrices,options={}){
 const o=props(options),g=root(T,o,true);if(!matrices.length)return g;
 const m=drawable(new T.InstancedMesh(...assets(T,o),matrices.length),o.shadows);
 matrices.forEach((v,i)=>m.setMatrixAt(i,matrixForPlacement(T,v)));
 m.instanceMatrix.needsUpdate=true;m.computeBoundingBox();m.computeBoundingSphere();g.add(m);return g;
}
// Uniform placements instance. Mixed static appearances merge to one owned geometry and one draw.
export function batchInfernoTower7Far(T,placements,options={}){
 const o=props(options),variants=placements.map(x=>props({...o,mode:x?.mode??o.mode,state:x?.state??o.state}));
 if(!variants.length)return root(T,o,true);
 if(variants.every(x=>x.mode===variants[0].mode&&x.state===variants[0].state))
  return instanceInfernoTower7Far(T,placements,variants[0]);
 const P=[],N=[],C=[],G=[],ix=[],point=new T.Vector3(),normal=new T.Vector3(),normalMatrix=new T.Matrix3();
 let material;
 for(let i=0;i<placements.length;i++){
  const transform=matrixForPlacement(T,placements[i]);normalMatrix.getNormalMatrix(transform);
  const [g,m]=assets(T,variants[i]);material=m;const a=g.attributes,pos=a.position,ns=a.normal,cs=a.color,gl=a.infernoGlow,base=P.length/3;
  for(let j=0;j<pos.count;j++){
   point.fromBufferAttribute(pos,j).applyMatrix4(transform);normal.fromBufferAttribute(ns,j).applyNormalMatrix(normalMatrix);
   P.push(...point.toArray());N.push(...normal.toArray().map(v=>Math.max(-32767,Math.min(32767,Math.round(v*32767)))));
   C.push(cs.array[j*3],cs.array[j*3+1],cs.array[j*3+2]);G.push(gl.array[j]);
  }
  const inv=transform.determinant()<0,q=g.index.array;
  for(let j=0;j<q.length;j+=3){ix.push(base+q[j],base+q[j+(inv?2:1)],base+q[j+(inv?1:2)]);}
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));
 g.setAttribute('normal',new T.Int16BufferAttribute(N,3,true));g.setAttribute('color',new T.Uint16BufferAttribute(C,3,true));
 g.setAttribute('infernoGlow',new T.Uint8BufferAttribute(G,1,true));g.setIndex(ix);g.computeBoundingBox();g.computeBoundingSphere();
 const out=root(T,o,true),m=drawable(new T.Mesh(g,material),o.shadows);m.userData.farOwnsGeometry=true;
 out.userData.mixed=true;out.userData.translationBaked=true;out.add(m);return out;
}
export function removeInfernoTower7Far(g){g.removeFromParent();g.traverse(o=>{if(o.isInstancedMesh)o.dispose();else if(o.isMesh&&o.userData.farOwnsGeometry)o.geometry.dispose();});g.clear();}
