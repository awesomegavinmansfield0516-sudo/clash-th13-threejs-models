// Attack-distance sibling of our original loaded Ground catalog sculpture. Static display geometry only.
export const xBow8FarSpec=Object.freeze({id:'x-bow-8-far',level:8,townHall:13,placements:4,footprint:Object.freeze([3,3]),
 origin:Object.freeze([0,0,0]),unitsPerTile:1,up:'+Y',front:'+Z',mode:'ground',pose:'loaded-magazine',height:2.240679979324341,attackOnly:true,maxAttackCssPx:21});
const cached=new WeakMap(),PI=Math.PI,COLOR_HEADROOM=1.20;
function buildGeometry(T){
 const V=(x,y,z)=>new T.Vector3(x,y,z),up=V(0,1,0),dn=V(0,-1,0),I=new T.Matrix4(),NMat=new T.Matrix3();
 const positions=[],normals=[],colors=[],indices=[],vertexMap=new Map();
 const paint=(hex,v=1)=>new T.Color(hex).multiplyScalar(v);
 const matrix=(x=0,y=0,z=0,rx=0,ry=0,rz=0)=>new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,ry,rz,'YXZ')).setPosition(x,y,z);
 const at=(A,x=0,y=0,z=0,rx=0,ry=0,rz=0)=>A.clone().multiply(matrix(x,y,z,rx,ry,rz));
 const noise=(a,b=0,c=0)=>Math.sin(a*2.915+b*5.39+c*1.131);
 const oct=(w,d,c,x=0,z=0)=>[[-w+c,-d],[w-c,-d],[w,-d+c],[w,d-c],[w-c,d],[-w+c,d],[-w,d-c],[-w,-d+c]].map(([a,b])=>[a+x,b+z]);
 const len=(x,z)=>Math.hypot(x,z);
 const vf=([x,z],y)=>V(x,y,z);
 function add(p,n,c,A){
  const f=p.clone().applyMatrix4(A),nn=n.clone().applyNormalMatrix(NMat);
  const a=[...f.toArray(),...nn.toArray(),c.r,c.g,c.b].map(Math.fround);
  const hash=a.map((q,i)=>Math.round(q*(i<3?1e7:1e6))).join('/');
  let id=vertexMap.get(hash);
  if(id===undefined){id=positions.length/3;vertexMap.set(hash,id);positions.push(...a.slice(0,3));normals.push(...a.slice(3,6));colors.push(...a.slice(6,9));}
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
 function loft(rows,A=I,{top=true,bottom=true,seed=0,worn=false,warp=null}={}){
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
   if(P.length===Q.length*2){
    // Each original sole segment has one worn midpoint. Stitch its pair
    // to the lean upper shoe without changing the exact original contact.
    for(let i=0;i<Q.length;i++){
     const j=(i+1)%Q.length,h=i*2,z=j*2;const w=V(Q[j].z-Q[i].z,0,Q[i].x-Q[j].x);
     const a=clr[k],b=clr[k+1];
     tri(P[h],P[h+1],Q[i],a[h],a[h+1],b[i],A,w);
     tri(P[h+1],Q[j],Q[i],a[h+1],b[j],b[i],A,w);
     tri(P[h+1],P[z],Q[j],a[h+1],a[z],b[j],A,w);
    }
    continue;
   }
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
 const amber=['#6b491e','#b8832d','#e3ae47'],bright=['#775020','#be8a31','#e6b64d'],
       graphite=['#282931','#52505b','#8b7b73'],steel=['#20242d','#44424f','#7a7379'],
       violet=['#292135','#46334f','#776385'],slate=['#201f2b','#423b51','#635a72'];
 function cylinder(A,r,h,c,steps=7,taper=1,phase=0){
  const profile=(s)=>Array.from({length:steps},(_,i)=>[Math.cos(i/steps*PI*2+phase)*r*s,Math.sin(i/steps*PI*2+phase)*r*s]);
  loft([[-h/2,profile(.92),c[0]],[h/2,profile(taper*.87),c[2]]],A,{seed:r*100});
 }
 function sweep(P,widths,height,cl,A=I,round=false,sideOverride=0){
  const sec=sideOverride|| (round?5:4);
  const R=P.map((p,i)=>{
   const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)],t=b.clone().sub(a).normalize();
   const u=(Math.abs(t.y)>.92?V(1,0,0):up.clone()).cross(t).normalize(),v=t.clone().cross(u).normalize();
   return Array.from({length:sec},(_,j)=>{
    let a=2*PI*(j+.5)/sec;
    return p.clone().addScaledVector(u,Math.cos(a)*widths[i]).addScaledVector(v,Math.sin(a)*height[i]);
   });
  });
  const palette=(i,j)=>{
   const y=Math.sin(2*PI*(j+.5)/sec),k=y>.48?2:y<-.46?0:1;
   const c=paint(cl[k],1+.132*noise(i,j,P[0].x));
   ;
   return c;
  };
  for(let i=0;i<R.length-1;i++)for(let j=0;j<sec;j++){
   const k=(j+1)%sec,p=R[i][j],q=R[i][k],r=R[i+1][k],s=R[i+1][j];
   quad(p,q,r,s,[palette(i,j),palette(i,k),palette(i+1,k),palette(i+1,j)],A,p.clone().add(q).multiplyScalar(.5).sub(P[i]));
  }
  for(const i of [0,R.length-1]){
   const want=(i===0?P[0].clone().sub(P[1]):P.at(-1).clone().sub(P.at(-2))); 
   for(let j=1;j<sec-1;j++)tri(R[i][0],R[i][j],R[i][j+1],...([0,j,j+1].map(k=>palette(i,k))),A,want);
  }
 }
 // Splayed square-petal plinth: continuous plum runner and four faceted slate/ice shoes.
 const O=(y,w,d,k,cl)=>[y,oct(w,d,k),cl];
 for(let j=0;j<4;j++){
  const angle=(j+.5)*PI/2,A=matrix(0,0,0,0,angle),n=noise(j,3,.62);
  const baseShape=(w,start,end,c)=>{
   let p=[[-w+c,start],[w-c,start],[w,start+c],[w*.96,end-c],[w*.56,end-.018],[.012*n,end+.032],[-w*.62,end-.022-.011*n],[-w*.98,end-c*.83],[-w,start+c]];
   ;
   return p;
  };
  const r=(y,w,start,end,c,col)=>{const shape=baseShape(w,start,end,c);return [y,y===0&&true?breakEdge(shape,2+j,.016):shape,col];};
  const shellBegin=indices.length;
  const cuffShade=(x,z,k,i)=>z>1.38?'#45435d':i%4===0?'#72446f':Math.abs(x)>.420&&z>.88?'#5c2d57':'#683761';
  loft([r(0,.378,.40,1.56,.119,'#29303e'),
   r(.066,.446,.361,1.565,.146,'#373549'),
   ...([r(.236,.463,.364,1.517,.146,cuffShade)]),


   r(.491,.380,.437,1.363,.128,'#625876')],A,
   {worn:true,seed:j+.25,warp:(y,x,z,k,i)=>y+(0)});
  const inverse=A.clone().invert(),surface=[];
  // Fit each inset directly to this shoe's uneven face, so side corners never float in orbit.
  for(let k=shellBegin;k<indices.length;k+=3){
   const local=i=>V(...positions.slice(indices[i]*3,indices[i]*3+3)).applyMatrix4(inverse);
   const a=local(k),b=local(k+1),c=local(k+2);
   const nz=(b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x);
   if(nz>1e-5&&Math.max(a.z,b.z,c.z)>1.10)surface.push([a,b,c]);
  }
  const outside=(x,y)=>{
   let outer=0;
   for(const [a,b,c]of surface){
    const dx=x-a.x,dy=y-a.y,det=(b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x);
    const s=(dx*(c.y-a.y)-dy*(c.x-a.x))/det,t=((b.x-a.x)*dy-(b.y-a.y)*dx)/det;
    if(s>=-.00001&&t>=-.00001&&s+t<=1.00001)outer=Math.max(outer,a.z+s*(b.z-a.z)+t*(c.z-a.z));
   }
   return outer||1.375;
  };
  const ice=[
   [0,[[-.320,.684],[.315,.674],[.376,1.002],[.330,1.252],[.186,1.362],[-.165,1.351],[-.324,1.257],[-.375,1.007]],'#69bde6'],
   [.054,[[-.287,.704],[.284,.695],[.342,1.006],[.301,1.231],[.167,1.329],[-.144,1.321],[-.296,1.229],[-.339,1.012]],'#a9e2f8']
  ];
  for(let k=0;k<ice.length;k++);
  const frost=at(A,.004*n,.491,-.015*n);
  const frosty=(y,x,z,k,i)=>y+(k>0?0.004*noise(i,k,j):0);
  // Add one irregular value fold inside the blue plate, with a shared
  // face boundary. No overlay, duplicate face, or texture.
  loft(ice,frost,{bottom:false,top:false,seed:j*.9,worn:true,warp:frosty});
  const [Y,hull]=ice.at(-1),rgb=i=>paint('#a2d6ed',(.95+.10*noise(i,j,.744)));
  const vv=hull.map(([x,z],i)=>V(x,frosty(Y,x,z,1,i),z));
  const ridge=V(.023*noise(j),Y+.007,1.033+.015*noise(j,2));
  for(let i=0;i<vv.length;i++){const q=(i+1)%vv.length;tri(vv[i],vv[q],ridge,rgb(i),rgb(q),paint('#b8e8f8',1+.04*noise(i,j)),frost,up);}

  ;
  for(const sign of [-1,1]){
   const offset=sign*.183+.009*noise(j,sign),rise=.283+.017*noise(j,sign,.17),
     tilt=sign<0?.15:-.21;
   const outline=[[-.091,-.089],[.088,-.084],[.103,.023],[.065,.118],[-.087,.105]];
   const ring=(r,d)=>{
    return outline.map(([a,b],i)=>{
     const x=offset+r*(a+b*tilt),y=rise+r*(b-a*tilt)+.005*noise(i,j,sign);
     return V(x,y,outside(x,y)+d);
    });
   };
   // Slots are painted chamfer highlights on the seated toe face, not stacked trims.
   const edge=ring(.80,.011),c=V(offset-.010,rise+.018,outside(offset-.010,rise+.018)+.020);
   for(let i=0;i<outline.length;i++){
    const u=(i+1)%outline.length;
    tri(edge[i],edge[u],c,paint(i%2?'#20383e':'#172630'),paint('#243f45'),paint('#537781'),A,V(0,0,1));
   }
  }
  const S=at(A,0,.120,.899,0,0,0);
  loft([O(-.086,.454,.214,.043,'#281d30'),
   O(.121,.428,.206,.059,'#713b66')],S,{worn:true,seed:3+j,bottom:false,top:true});
  ;
 }
 cylinder(matrix(0,.249,0),.886,.346,['#251e2e','#4f2d4a','#704369'],8,.961,PI/8);
 cylinder(matrix(0,.450,0),.944,.113,['#214653','#325969','#337a8f'],10,.986,PI/16);
 // Irregular blue-green plank surface with contrasting inset grain, divided inside the gold collar.
 const deckR=matrix(0,0,0,0,PI/4);
 const deckX=[-.865,-.743,-.561,-.341,-.109,.09,.285,.514,.687,.856];
 const deck=['#2d6b84','#3b8398','#307695','#2d7893','#2e6f91','#37879e','#367b97','#2b728e','#347897'];
 for(let j=0;j<deckX.length-1;j++){
  const a=deckX[j],b=deckX[j+1]-.012,y=.510+(0);
  const u=Math.sqrt(Math.max(.004,.906*.906-a*a)),v=Math.sqrt(Math.max(.004,.906*.906-b*b));
  const B=(f,q)=>V(a+(b-a)*q+(0),
                     y+(0),((1-q)*u+q*v)*(2*f-1)*.99);
  const L=[0,1];
  const cm=paint(deck[j]);const tint=(t)=>cm.clone().multiplyScalar(t),low=tint(.61+.050*noise(j,1)),high=tint(1.12+.051*noise(j,2));
  for(let i=0;i<L.length-1;i++){
   const f=L[i],g=L[i+1],r0=B(f,0),r1=B(f,1),r2=B(g,1),r3=B(g,0);
   quad(r0,r1,r2,r3,[low,high,high,low],deckR,up);
   ;
  }
 }
 // Broken bevel ring and four gilded stepped straps between the slate petals.
 function collar(r0,r1,y,h,segments,seed,col){
  const seq=[[-h*.51,r0,r1-.015],[-h*.27,r0-.011,r1],[h*.38,r0-.009,r1],[h*.51,r0+.012,r1-.02]];
  for(let i=0;i<segments;i++){
   const a=i*PI*2/segments+.008*noise(i,3,seed),b=(i+1)*PI*2/segments+.008*noise(i+1,3,seed);
   const A=I,Q=(p,r,t)=>{
    const b0=.005*Math.sin(p*7+.4);
    const d=t>0?b0*1.4:b0*.5;
    return V(Math.sin(p)*(r+b0),y+t+d,Math.cos(p)*(r+b0));
   };
   for(let k=0;k<3;k++){
    if(k===1)continue;
    const [t,ii,oo]=seq[k],[s,iii,ooo]=seq[k===0?2:k+1];let c=paint(col[k],1+.09*noise(i,k,seed));
    quad(Q(a,oo,t),Q(b,oo,t),Q(b,ooo,s),Q(a,ooo,s),[c,c.clone().multiplyScalar(.85),c,c.clone().multiplyScalar(1.11)],A,V(Math.sin((a+b)/2),0,Math.cos((a+b)/2)));
    ;
   }
   for(const l of [3]){
    const [t,ii,oo]=seq[l],c=paint(col[l],1+.134*noise(i,l,seed));
    const p=Q(a,ii,t),q=Q(b,ii,t),r=Q(b,oo,t),s=Q(a,oo,t),w=l?up:dn;
    quad(p,q,r,s,[c.clone().multiplyScalar(0.95 +.05*noise(i,1,seed)),c.clone().multiplyScalar(0.95 +.06*noise(i,2,seed)),c.clone().multiplyScalar(1.02+.06*noise(i,3,seed)),c.clone().multiplyScalar(1.02+.045*noise(i,5,seed))],A,w);
   }
  }
 }
 collar(.779,1.025,.517,.117,12,8,['#634428','#a57231','#bd8636','#dbae44']);
 for(let j=0;j<4;j++){
  const A=matrix(0,0,0,0,j*PI/2+noise(j)*.009),s=noise(j,2,.47);
  loft([O(.038,.144,.185,.045,'#5c4826'),O(.197,.185,.201,.045,'#b78634'),O(.340,.152,.168,.042,'#a9772a')],at(A,.008*s,0,1.144),{worn:true,seed:3+j});
  // Low-cost separate gold step shapes preserve the original silhouette, color and depth breaks.
  const sta=at(A,.008,.423,.983,.405,0,.019*s), stb=at(A,-.015+.006*s,.544,1.043,.413,0,.053*s);
  function step(A,w,d,h,cut,seed,high){
   const cl=high?bright:amber,rows=[O(-h/2,w*.955,d*.96,cut,cl[0]),O(h*.25,w,d,cut,cl[1]),O(h/2,w*.89,d*.89,cut*.84,cl[2])];
   const q=1===1?rows.filter((_,i)=>i!==1):rows;
   const narrow=(r,a,b)=>b===1||b===5||b===6||b===2||b===3||b===7;
   if(1>=3)q.forEach((row,i)=>row[1]=row[1].filter((v,k)=>narrow(v,i,k)));
   loft(q,A,{bottom:false,seed,worn:true});
  }
  step(sta,.160,.286,.101,.052,j+1,false);
  step(stb,.224,.132,.132,.040,j+3,true);
  // Narrow tabs at center of the blue shoes; wider stepped straps are separate.
  const D=matrix(0,.587,0,0,(j+.5)*PI/2);
  loft([O(-.035,.070,.155,.018,amber[0]),O(.032,.060,.147,.017,amber[2])],at(D,.004*s,0,1.02,.27),{bottom:false,seed:j+.5});
 }
 // Static plinth collar and pivot: deep lilac ring, gold stud and dark uprights.
 cylinder(matrix(0,.561,-.016),.342,.126,['#3c2040','#66345f','#874e80'],8,.90);
 cylinder(matrix(.010,.689,-.013),.215,.168,['#755224','#b58031','#dba64a'],7,.87);
 cylinder(matrix(0,.813,-.018),.200,.146,['#403246','#503b60','#746185'],8,.81);
 for(const s of [-1,1]){
  const A=matrix(.164*s,.050,0);
  sweep([V(0,.44,.457),V(.007*s,.70,.419),V(-.018*s,1.166,.19)],[.106,.106,.074],[.108,.099,.069],steel,A);
  
  
  ;
 }
 // Resting Ground catalog position. The magazine is visibly fitted and purple is visible inside.
 // No simulated charge, hardware or loading/firing interactions; the channel is only a recessed decorative surface.
 const body=matrix(0,1.351,.026,.219);
 plate(at(body,0,0,-.061),.276,.728,.172,.043,['#202530','#363b48','#60616b'],.101,3,true);
 
 loft([O(-.012,.110,.621,.033,'#22232b'),O(.012,.107,.622,.034,'#393645')],at(body,0,.096,.013),{bottom:false,seed:3.2});
 for(const s of [-1,1]){
  const A=at(body,s*.152,.128,-.017,0,0,0);
  const railTone=['#25232b','#54515e','#7e7579'];
  const P=(k)=>{
   const p=oct(.062*k,.628*k,.025*k);
   return p;
   // Chip and dull the long visible edges, preserving the static silhouette.
   return p.flatMap(([x,z],i)=>{
    const [a,b]=p[(i+1)%p.length];if(Math.abs(b-z)<.9)return [[x,z]];
    const u=.35+.08*noise(i,s),v=.69+.07*noise(i,s);
    const nick=n=>.005*Math.sign(x)*noise(i,n,s*3.913);
    return [[x,z],[x+(a-x)*u+nick(1),z+(b-z)*u],[x+(a-x)*v+nick(2),z+(b-z)*v]];
   });
  };
  const weft=(x,z)=>z>.25?'#78737b':z>-.27?'#827780':'#66636f';
  loft([[-.049,P(.964),railTone[0]],[-.018,P(.991),railTone[1]],[.059,P(.956),weft]],A,{bottom:false,seed:3+.7*s,worn:true});
  ;
  loft([O(-.076,.080,.419,.050,'#12262d'),O(.076,.084,.415,.051,'#3c5962')],at(body,.284*s,-.005,-.251),{bottom:false,seed:6+s});
  plate(at(body,.304*s,-.026,+.367),.062,.167,.148,.024,['#22323b','#354852','#53606a'],.034,5+s,true);
  ;
 }
 // Crosspiece: slate-brown sweeping wings have straight facets, a recessed dark lower edge, and brass end wraps.
 const arms=[
  [.255,.021,.577,.151,.094],[.410,.026,.596,.142,.087],[.577,.029,.548,.129,.080],[.741,.034,.447,.111,.071],
  [.887,.039,.304,.094,.063],[.991,.047,.125,.073,.060],[1.041,.052,-.061,.063,.056],[1.052,.053,-.150,.066,.055]
 ];
 for(const s of [-1,1]){
  const A=at(body,0,.154,.047);
  const a=(arms.filter((_,i)=>[0,2,4,6,7].includes(i))).map(([x,y,z,w,h],i)=>[x*s+.005*noise(i,s),y+.012*noise(i,3,s),z+.009*noise(i,6,s),w,h]);
  const bend=x=>s>0?.150*Math.pow(Math.max(0,Math.sin(Math.PI*(Math.abs(x)-.53)/.527)),1.84)*(Math.abs(x)>.53?1:0):0;
  const wing=a.map(([x,y,z])=>V(x*1.130-bend(x)*.67,y+.095+.046*Math.sin(Math.abs(x)*2.3)-.105*Math.pow(1-Math.abs(x)/1.10,2)-.047*Math.pow(Math.max(0,(Math.abs(x)-.846)/.212),1.4)
     +(s<0?.125*Math.pow(Math.sin(Math.min(1,Math.abs(x)/1.19)*PI),.8):0),
    z-.213+(.300-.145*Math.sin(Math.abs(x)*2.91))*Math.abs(x)-bend(x)*.40));
  // Controlled curvature with broad beveled faces surviving both LODs.
  const wingSpline=new T.CatmullRomCurve3(wing,false,'centripetal');
  const nWing=5,centers=[],widths=[],depths=[];
  for(let k=0;k<=nWing;k++){
   const f=k/nWing,m=f*(a.length-1),i=Math.min(a.length-2,Math.floor(m)),t=m-i;
   const taper=1+(0);
   centers.push(wingSpline.getPoint(f));widths.push(T.MathUtils.lerp(a[i][3],a[i+1][3],t)*taper);
   depths.push(T.MathUtils.lerp(a[i][4],a[i+1][4],t));
  }
  sweep(centers,widths,depths,['#30313a','#5a5355','#938681'],A);
  const x=1.190*s,z=-.049+.014*s;
  const A1=at(A,x,.143,z,.085,.07*s,1.45*s),nn=6;
  const wrap=(w,r)=>Array.from({length:nn},(_,i)=>[Math.cos(2*PI*i/nn+.11)*w,Math.sin(2*PI*i/nn+.11)*r]);
  const rr=(y,w,r,c)=>[y,wrap(w,r),c];
  const cuts=[rr(-.126,.061,.098,'#9d6b2c'),rr(-.063,.099,.125,'#ce9a3e'),
   rr(.078,.103,.124,'#e3b253'),rr(.120,.074,.092,'#d1a046')];
  loft(cuts,A1,{worn:false,seed:s*33});
  const endGold=at(body,s*.359,.319+(s<0?.069:0),.545,.060,-.142*s,.068*s);
  const pt=[[.105,-.130],[.222,-.101],[.229,.063],[.141,.126],[-.123,.139],[-.220,.091],[-.209,-.045],[-.129,-.139]];
  const edge=(k)=>{
   const outline=pt.map(([x,z],i)=>[x*k+.006*noise(i,s),z*k+.01*noise(i,2,s)]);
   return outline;
   // Two small edge losses, shared by the cap rim and its brass bevel.
   return outline.flatMap(([x,z],i)=>{
    if((s<0&&i!==2&&i!==5)||(s>0&&i!==1&&i!==6))return [[x,z]];
    const [q,t]=outline[(i+1)%outline.length],a=q-x,b=t-z,l=Math.hypot(a,b)||1;
    const n=(i%2===0?.015:.007)*k;
    return [[x,z],[x+.34*a,z+.34*b],[x+.46*a-b*n/l,z+.46*b+a*n/l],[x+.58*a,z+.58*b]];
   });
  };
  loft([[-.149,edge(.73),'#77511e'],[.032,edge(1),'#b78631'],[.087,edge(.958),'#ecb844']],endGold,{seed:8.4+s,worn:true,bottom:false});
  
 }
 loft([O(-.181,.195,.093,.056,'#774f21'),O(.126,.212,.104,.059,'#a87125'),O(.182,.192,.093,.050,'#daa133')],at(body,0,.038,.724,-.15),{bottom:false,seed:12});
 const window=at(body,-.006,.080,.838,PI/2+.055,0,-.013);
 window.scale(V(1.08,1,1.035));
 const windowShape=[[-.120,.012],[-.080,-.065],[-.023,-.145],[.098,-.074],[.128,.015],[.044,.131],[-.034,.107]];
 const inset=(y,z,c)=>[y,windowShape.map(([x,d],i)=>[x*z+.005*noise(i),d*z]),c];
 loft([inset(-.009,1.05,'#8c5d26'),inset(.030,.90,'#131c23'),
  inset(.026,.76,'#0c141c'),inset(.024,.49,'#102932')],window,{bottom:false,worn:true,seed:9.2});
 loft([inset(.024,.392,'#1c4852'),inset(.035,.438,'#508b98'),inset(.045,.291,'#9fced3')],at(window,-.012,.0,-.002),{bottom:false,worn:false});
 ;

 // Recessed four-wall magazine: the purple insert is sculpted, not painted into a solid box.
 const mag=at(body,-.025,.312,-.547,-.005,0,.019);
 mag.scale(V(.891,1.015,1.047));
 loft([O(-.050,.228,.303,.040,'#573e20'),O(.052,.231,.305,.039,'#aa7731')],mag,{top:true,seed:7});
 for(const s of [-1,1]){
  const side=at(mag,s*.197,.1455,0,0,0,-.042*s);
  loft([O(-.120,.038,.345,.021,'#49371b'),O(.134,.038,.328,.021,'#b98736')],side,{bottom:false,top:false,seed:8+s});
  plate(at(side,.001,.132,.009),.042,.326,.045,.012,['#7d5724','#ac7b30','#dfb04b'],.020,s+9,true);
  const cross=at(mag,0,.147,s*.320,-.026*s);
  loft([O(-.132,.212,.034,.019,'#67491d'),O(.130,.202,.034,.017,'#c4903a')],cross,{bottom:false,top:false,seed:s+7});
  plate(at(cross,.002,.126,0),.188,.039,.045,.012,bright,.022,s+11,true);
  function badge(A,r,h,col,phase,mode){
   const p=(k)=>Array.from({length:6},(_,i)=>[Math.cos(i*PI/3+phase)*r*k,Math.sin(i*PI/3+phase)*r*k]);
   const rows=[[-h/2,p(.92),col[0]],[-h*.4,p(1),col[1]],[h*.36,p(.9),col[1]],[h/2,p(.783),col[2]]];
   loft(mode===0?rows:rows.filter((_,i)=>i!==1),A,{bottom:true,seed:r*100});
  }
  for(const z of [-1,1]){
   const corner=at(mag,s*.201,.129,z*.332,.027*z,0,.022*s);
   loft([O(-.147,.051,.049,.021,'#333039'),O(.148,.049,.046,.019,'#93827d')],corner,{bottom:false,seed:z+2*s});
   if(z===-1){
    badge(at(corner,s*.039,.178,0,0,0,-PI/2),.082,.062,['#38363c','#6c686e','#aaa19d'],.17,0);
    badge(at(corner,s*.075,.178,0,0,0,-PI/2),.042,.017,['#523a23','#bb9144','#eed89b'],.16,0);


   }
  }
 }
 plate(at(mag,.005,.069,-.015,-.019),.170,.254,.053,.015,['#211726','#3f2348','#58205b'],.045,7,true);
 sweep([V(-.012,.100,-.220),V(-.005,.130,-.119),V(.006,.134,.038),V(.020,.114,.178)],[.030,.041,.043,.031].map(x=>x*1.075),[.031,.041,.043,.030].map(x=>x*1.075),
  ['#451e5b','#8130a7','#b64ace'],mag,true);
 ;
 // Thin gilded catalog diagonals connect the display shapes. Deliberately a static visual only.
 for(const s of [-1,1]){
  const A=at(body,0,.157,.047),P=[V(s*1.190,.178,-.049+.014*s),V(s*.740,.232,-.236),V(s*.230,.322,-.447)];
  sweep(P,[.028,.024,.025].map(x=>x*0.92),[.028,.024,.027].map(x=>x*0.92),['#84602b','#c19446','#e7c272'],A,true,4);
  ;
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(positions,3));
 // GPU stores two normalized 16-bit attributes. The shared material restores the linear color headroom.
 g.setAttribute('normal',new T.Int16BufferAttribute(normals.map(x=>Math.max(-32767,Math.min(32767,Math.round(x*32767)))),3,true));
 g.setAttribute('color',new T.Uint16BufferAttribute(colors.map(x=>Math.max(0,Math.min(65535,Math.round(x/COLOR_HEADROOM*65535)))),3,true));
 g.setIndex(indices);g.computeBoundingBox();g.computeBoundingSphere();
 return g;
}
function assets(T){
 let c=cached.get(T);if(!c){c={mesh:buildGeometry(T),material:new T.MeshStandardMaterial({name:'X-Bow 8 FAR · shared vertex color',vertexColors:true,color:new T.Color().setRGB(COLOR_HEADROOM,COLOR_HEADROOM,COLOR_HEADROOM),roughness:.83,metalness:.014})};cached.set(T,c);}
 return [c.mesh,c.material];
}
function root(T,detail,batched){
 const g=new T.Group();g.name='X-Bow · Level 8 FAR'+(batched?' · instanced':'');g.userData={...xBow8FarSpec,detail,batched,representation:'far'};return g;
}
function drawable(m,shadows){m.name='X-Bow 8 FAR · static scenery';m.castShadow=!!shadows;m.receiveShadow=!!shadows;return m;}
export function createXBow8Far(T,{shadows=true}={}){
 const g=root(T,false,false);g.add(drawable(new T.Mesh(...assets(T)),shadows));return g;
}
export function instanceXBow8Far(T,matrices,{shadows=true}={}){
 const g=root(T,false,true);if(!matrices.length)return g;
 const m=drawable(new T.InstancedMesh(...assets(T),matrices.length),shadows);
 matrices.forEach((v,i)=>m.setMatrixAt(i,matrixForPlacement(T,v)));m.instanceMatrix.needsUpdate=true;m.computeBoundingBox();m.computeBoundingSphere();g.add(m);return g;
}
function matrixForPlacement(T,p){
 if(p?.isMatrix4)return p;
 if(p?.matrix?.isMatrix4)return p.matrix;
 if(!p||![p.x??0,p.y??0,p.z??0,p.rotation??0].every(Number.isFinite))throw new TypeError('Use a Matrix4, {matrix}, or {x,y,z,rotation} in radians.');
 return new T.Matrix4().makeRotationY(p.rotation??0).setPosition(p.x??0,p.y??0,p.z??0);
}
export function batchXBow8Far(T,placements,options={}){
 return instanceXBow8Far(T,placements,options);
}
export function removeXBow8Far(g){g.removeFromParent();g.traverse(o=>{if(o.isInstancedMesh)o.dispose();});g.clear();}
