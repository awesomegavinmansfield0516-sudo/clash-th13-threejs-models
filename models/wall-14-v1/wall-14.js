// Original TH13 Wall Level 14. No runtime assets. One tile = one unit, Y up.
// Neighbor direction bits use world X and Z: E=1, S=2, W=4, N=8.
export const Wall14Directions=Object.freeze({east:1,south:2,west:4,north:8});
export const wall14Spec=Object.freeze({id:'wall-14',level:14,townHall:13,placements:300,
 footprint:Object.freeze([1,1]),origin:Object.freeze([0,0,0]),front:'+Z',rotationSteps:4,
 connectionBits:Wall14Directions});
const PI=Math.PI, cache=new WeakMap();
const directions=[[1,1,0,1],[2,0,1,0],[4,-1,0,3],[8,0,-1,2]];
const kinds=Object.freeze({isolated:0,end:2,straight:10,corner:3,tee:11,cross:15});
const kname=x=>String(x).toLowerCase().replace(/^end[- ]?cap$/,'end').replace(/^t([- ]?junction)?$/,'tee').replace(/^cross[- ]?junction$/,'cross');
const modulo=(n,d)=>((n%d)+d)%d;
function checkedMask(n){if(!Number.isInteger(n)||n<0||n>15)throw new RangeError('Wall 14 connections must be a mask 0–15.');return n;}
function turns(value){if(!Number.isFinite(value))throw new TypeError('Wall rotation must be finite.');
 if(Number.isInteger(value))return modulo(value,4);
 const q=Math.round(value/(PI/2));if(Math.abs(value-q*PI/2)<1e-8)return modulo(q,4);
 throw new RangeError('Wall rotation is 0–3 positive Y quarter turns (or an exact multiple of π/2 in radians).');
}
export function rotateWall14Mask(mask,rotation=0){
 let m=checkedMask(mask);
 // Positive Y turns local +Z (south) toward +X (east); bit order E,S,W,N is opposite.
 for(let j=0;j<turns(rotation);j++)m=(m>>>1)|((m&1)<<3);
 return m;
}
export function wall14Mask(type='isolated',rotation=0){
 if(typeof type==='number')return rotateWall14Mask(type,rotation);
 const k=kname(type);
 if(!Object.hasOwn(kinds,k))throw new RangeError('Wall 14 type must be isolated, end, straight, corner, tee, or cross.');
 return rotateWall14Mask(kinds[k],rotation);
}
const bits=n=>(n&1)+((n>>1)&1)+((n>>2)&1)+((n>>3)&1);
const crown=n=>bits(n)===1||(bits(n)===2&&n!==5&&n!==10);
const kind=n=>n===0?'isolated':n===15?'cross':bits(n)===1?'end':bits(n)===3?'tee':n===5||n===10?'straight':'corner';
// One port profile is shared by every shape/LOD and reflected at tile boundaries.
// Segment caps are NEVER emitted at an open tile boundary. Width is half-width.
export const wall14Section=Object.freeze([
 [0,.237,'#23343d'],[.043,.246,'#30404a'],[.124,.217,'#343e4e'],[.223,.173,'#294653'],
 [.573,.146,'#384354'],[.703,.142,'#48415b'],[.770,.157,'#5d506e'],
 [.834,.180,'#685a79'],[.859,.184,'#71647e'],[.887,.166,'#796a8e'],
 [.892,.154,'#568db3'],[.919,.151,'#80c2ed'],[.959,.116,'#b9eafa'],
].map(Object.freeze));
const HEIGHT=.959;
function geometry(T,F){
 const V=(x,y,z)=>new T.Vector3(x,y,z),C=(s)=>new T.Color(s),U=V(0,1,0),D=V(0,-1,0);
 function writer(name){
  const p=[],n=[],c=[],idx=[],map=new Map();
  function one(v,normal,cl){
   const data=[v.x,v.y,v.z,normal.x,normal.y,normal.z,cl.r,cl.g,cl.b].map(Math.fround);
   const key=data.map((x,i)=>Math.round(x*(i<3?1e7:1e6))).join(',');
   let j=map.get(key);
   if(j===undefined){j=p.length/3;map.set(key,j);p.push(...data.slice(0,3));n.push(...data.slice(3,6));c.push(...data.slice(6));}
   idx.push(j);
  }
  function tri(a,b,d,A,B,E,expected,norms=null){
   const normal=b.clone().sub(a).cross(d.clone().sub(a));
   if(normal.lengthSq()<1e-15)return;
   normal.normalize();const reverse=normal.dot(expected)<0;
   if(reverse)normal.negate();
   const N=norms??[normal,normal,normal];
   one(a,N[0],A);
   if(reverse){one(d,N[2],E);one(b,N[1],B);}else{one(b,N[1],B);one(d,N[2],E);}
  }
  function quad(a,b,d,e,A,B,E,G,want,norms=null){
   tri(a,b,d,A,B,E,want,norms?[norms[0],norms[1],norms[2]]:null);
   tri(a,d,e,A,E,G,want,norms?[norms[0],norms[2],norms[3]]:null);
  }
  function pack(){
   const g=new T.BufferGeometry();g.name='Wall 14 / '+name;
   g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setIndex(idx);
   g.computeBoundingBox();g.computeBoundingSphere();return g;
  }
  return {tri,quad,pack};
 }
 const col=(v,m=1)=>C(v).multiplyScalar(m);
 const oct=(r,x=0,z=0,cut=r*.25)=>[
  [-r+cut,-r],[r-cut,-r],[r,-r+cut],[r,r-cut],[r-cut,r],[-r+cut,r],[-r,r-cut],[-r,-r+cut],
 ].map(([a,b])=>[a+x,b+z]);
 const rect=(w,d,x=0,z=0)=>[[-w,-d],[w,-d],[w,d],[-w,d]].map(([a,b])=>[a+x,b+z]);
 // Ordinary convex (or mildly faceted) pillars/buttresses, never used at tile seams.
 function loft(w,levels,{top=true,bottom=true,sector=null}={}){
  const pt=(p,y)=>V(p[0],y,p[1]);
  for(let j=0;j<levels.length-1;j++){
   const [y,A,cl]=levels[j],[h,B,cr]=levels[j+1];
   for(let i=0;i<A.length;i++){
    const k=(i+1)%A.length,o=V(A[k][1]-A[i][1],0,A[i][0]-A[k][0]);
    const f=sector?sector(i,j):[1.01,.91,1.02,.89,.94,1.04,1.10,1.03][i%8];
    const a=col(cl,f),b=col(cr,f);
    w.quad(pt(A[i],y),pt(A[k],y),pt(B[k],h),pt(B[i],h),a,a,b,b,o);
   }
  }
  for(const [j,P] of [[0,D],[levels.length-1,U]]){
   if(j===0&&!bottom||j!==0&&!top)continue;
   const [y,a,cl]=levels[j];const poly=a.map(p=>new T.Vector2(...p));
   for(const [i,k,l] of T.ShapeUtils.triangulateShape(poly,[])){
    const ca=col(cl,j===0?.86:1.05),cb=col(cl,1+(k%3)*.025),cc=col(cl,1+(l%3)*.027);
    w.tri(pt(a[i],y),pt(a[k],y),pt(a[l],y),ca,cb,cc,P);
   }
  }
 }
 function capFlat(w,h,r,cl,ysign=1,shade=1){
  const a=V(-r,h,-r),b=V(r,h,-r),c=V(r,h,r),d=V(-r,h,r),m=col(cl,shade);
  w.quad(a,b,c,d,m,m,m,m,ysign===1?U:D);
 }
 function ry(vec,index){
  // exact cardinal rotations, avoiding tiny opening or overlap from sin(π/2).
  const {x,y,z}=vec;
  return index===0?V(x,y,z):index===1?V(z,y,-x):index===2?V(-x,y,-z):V(-z,y,x);
 }
 const result={};
 const steps=F?[0,.28,.64,1]:[0,1];
 const crestCross=F?[-1,-.55,0,.55,1]:[-1,1];
 const section=wall14Section;
 const core=writer('junction core');
 capFlat(core,0,section[0][1],'#23343d',-1);
 const r=section.at(-1)[1],ice=col(section.at(-1)[2]);
 // Full and far share the same perimeter profile. The full tessellation matches
 // each rail at its port, not just the geometric line, to avoid raster T-junctions.
 if(F){
  for(let k=0;k<4;k++)for(let j=0;j<crestCross.length-1;j++){
   const a=ry(V(crestCross[j]*r,HEIGHT,r),k),b=ry(V(crestCross[j+1]*r,HEIGHT,r),k);
   core.tri(V(0,HEIGHT,0),a,b,ice.clone().multiplyScalar(1.024),ice,ice,U,[U,U,U]);
  }
 }else capFlat(core,HEIGHT,r,section.at(-1)[2]);
 result.core=core.pack();

 const arm=writer('open-ended half rails');
 const wave=(u,t)=>F?.0067*Math.sin(t*Math.PI)**2*Math.sin(t*9.1+u*3.15+.90):0;
 function point(side,y,r,t){const indent=F&&y>=.859?.019*Math.sin(t*PI)**2:0;return V(side*r*(1-indent),y+(y===HEIGHT?wave(side,t):0),r+(.5-r)*t);}
 function topNormal(u,t,r){
  if(!F||t===0||t===1)return U;
  const e=.0001, du=(wave(u+e,t)-wave(u-e,t))/(2*r*e),dt=(wave(u,t+e)-wave(u,t-e))/(2*(.5-r)*e);
  return V(-du,1,-dt).normalize();
 }
 for(let i=0;i<section.length-1;i++){
  const [y,r,a]=section[i],[h,s,b]=section[i+1];
  for(const side of [-1,1]){
   const normal=V(side*(h-y),r-s,0).normalize();
   const subdivisions=F&&i>=6?steps:[0,1];
   const tone=f=>1+(F&&i>=9?.122:F?.052:0)*Math.sin(f*PI)*Math.sin(i*2.1+f*2);
   if(F&&i===5){
    const a0=point(side,y,r,0),cl=col(a);
    arm.tri(a0,point(side,y,r,1),point(side,h,s,1),cl,cl,col(b),normal,[normal,normal,normal]);
    for(let j=steps.length-1;j>0;j--){
     const t=steps[j],u=steps[j-1];
     arm.tri(a0,point(side,h,s,t),point(side,h,s,u),cl,col(b),col(b),normal,[normal,normal,normal]);
    }
   }else for(let j=0;j<subdivisions.length-1;j++){
    const t=subdivisions[j],u=subdivisions[j+1];
    // Match the transition strip's upper-edge RGB before starting the textured (geometry-only) sweep.
    const lowTone=f=>F&&i===6?1:tone(f);
    arm.quad(point(side,y,r,t),point(side,y,r,u),point(side,h,s,u),point(side,h,s,t),
     col(a,lowTone(t)),col(a,lowTone(u)),col(b,tone(u)),col(b,tone(t)),normal,[normal,normal,normal,normal]);
   }
  }
 }
 for(const [i,up] of [[0,false],[section.length-1,true]]){
  const [y,r,c]=section[i],normal=up?U:D;
  const side=up?crestCross:[-1,1];
  for(let j=0;j<steps.length-1;j++)for(let k=0;k<side.length-1;k++){
   const a=side[k],b=side[k+1],t=steps[j],u=steps[j+1];
   const tint=(s,f)=>{
      if(!up)return col(c,.91);
      const ink=col(c,1+(F?.21*Math.sin(PI*f)*Math.cos(PI*s+.73):0));
      if(F&&f>0&&f<1)ink.lerp(C('#5cb7ec'),Math.sin(f*PI)**2*(.095+.074*Math.sin(7*f+6.17*s)));
      return ink;
   };
   const N=up?[topNormal(a,t,r),topNormal(b,t,r),topNormal(b,u,r),topNormal(a,u,r)]:[normal,normal,normal,normal];
   arm.quad(point(a,y,r,t),point(b,y,r,t),point(b,y,r,u),point(a,y,r,u),
    tint(a,t),tint(b,t),tint(b,u),tint(a,u),normal,N);
  }
 }
 result.arm=arm.pack();

 if(!F){
  // The low LOD has a constant section along the rail. Represent a reciprocal
  // neighbor pair as ONE two-cell bridge, not two half rails with redundant
  // middle vertices. Its endpoints are at the same exact ports as the halves.
  const bridge=writer('stitched reduced bridge');
  const R=(side,y,r,far)=>V(side*r,y,far?1-r:r);
  for(let i=0;i<section.length-1;i++){
   const [y,r,a]=section[i],[h,s,b]=section[i+1];
   for(const side of [-1,1]){
    const n=V(side*(h-y),r-s,0).normalize();
    bridge.quad(R(side,y,r,false),R(side,y,r,true),R(side,h,s,true),R(side,h,s,false),
     col(a),col(a),col(b),col(b),n,[n,n,n,n]);
   }
  }
  for(const [i,up] of [[0,false],[section.length-1,true]]){
   const [y,r,cl]=section[i],c=col(cl,up?1:.91),n=up?U:D;
   bridge.quad(R(-1,y,r,false),R(1,y,r,false),R(1,y,r,true),R(-1,y,r,true),
    c,c,c,c,n,[n,n,n,n]);
  }
  result.bridge=bridge.pack();
 }

 const plug=writer('closed cardinal face');
 for(let i=0;i<section.length-1;i++){
  const [y,r,a]=section[i],[h,s,b]=section[i+1];
  const e=V(0,0,1);
  if(F&&i===section.length-2){
   const q=V(-r,y,r);
   plug.tri(q,V(r,y,r),V(s,h,s),col(a),col(a),col(b),e);
   for(let j=crestCross.length-1;j>0;j--)
    plug.tri(q,V(crestCross[j]*s,h,s),V(crestCross[j-1]*s,h,s),col(a),col(b),col(b),e);
  }else plug.quad(V(-r,y,r),V(r,y,r),V(s,h,s),V(-s,h,s),col(a),col(a),col(b),col(b),e);
 }
 if(F){
  // Short base rib against the closed face; the inclined back sits inside the wall.
  loft(plug,[
   [.009,oct(.104,0,.229,.023),'#253641'],[.060,oct(.102,0,.252,.021),'#31404d'],
   [.209,oct(.099,0,.205,.023),'#3f4456'],[.451,oct(.075,0,.164,.020),'#45445b'],
   [.531,oct(.060,0,.143,.016),'#514c65'],
  ],{bottom:false});
  // The inset turquoise chip deliberately lies on the dark forward rib, as in the catalog.
  const a=V(-.054,.324,.283),b=V(.057,.338,.281),c=V(.002,.239,.297),m=V(.012,.294,.296);
  plug.tri(a,b,m,col('#6bada7'),col('#467f80'),col('#57968f'),V(0,0,1));
  plug.tri(b,c,m,col('#4c8382'),col('#294852'),col('#5e9392'),V(0,0,1));
  plug.tri(c,a,m,col('#3b676e'),col('#477b7c'),col('#629e9b'),V(0,0,1));
  const rim=col('#314d57'),sink=(q)=>V(q.x*.96,q.y,q.z-.022);
  for(const [p,q] of [[a,b],[b,c],[c,a]])plug.quad(p,q,sink(q),sink(p),rim,rim,rim,rim,V(0,0,1));
 }
 result.plug=plug.pack();

 const top=writer('end and corner crown');
 if(F){
  loft(top,[
   [HEIGHT,oct(.115,0,0,.020),'#bbebf9'],[.984,oct(.135,0,0,.027),'#a6e6fb'],
   [1.010,oct(.111,.002,-.002,.023),'#d6f7ff'],[1.028,oct(.057,.005,-.004,.012),'#d9faff'],
  ],{bottom:false});
 }else{
  loft(top,[[HEIGHT,oct(.115,0,0,.021),'#bbebfb'],[1.024,oct(.116,0,0,.022),'#c5f1fd']],{bottom:false});
 }
 result.crown=top.pack();

 const iso=writer('isolated buttress pillar');
 const isoCore=[
  [0,oct(.342,0,0,.117),'#293b48'],[.063,oct(.351,0,0,.136),'#30434d'],
  [.265,oct(.284,0,0,.082),'#314252'],[.344,oct(.244,0,0,.068),'#304b59'],
  [.518,oct(.212,0,0,.050),'#393950'],[.694,oct(.255,0,0,.060),'#494760'],[.756,oct(.276,0,0,.066),'#534d6a'],
  [.801,oct(.290,0,0,.072),'#665d7e'],[.889,oct(.292,0,0,.079),'#756a8d'],
  [.926,oct(.253,0,0,.061),'#726884'],
 ];
 loft(iso,F?isoCore:isoCore.filter((x,i)=>[0,2,4,6,8,9].includes(i)),{bottom:F});
 if(F){
  loft(iso,[
   [.278,oct(.287,0,0,.073),'#30464f'],[.304,oct(.285,0,0,.063),'#67425e'],[.326,oct(.275,0,0,.055),'#53364e'],
   [.379,oct(.263,0,0,.052),'#23556a'],[.404,oct(.248,0,0,.051),'#2b4b61']
  ],{bottom:false,top:false});
 }
 const toeScale=(y)=>1.052+Math.max(0,(.62-y)/.62)*.075;
 function rotLoft(w,levels,step,opts){
  loft(w,levels.map(([y,P,C])=>[y,P.map(([x,z])=>{const f=toeScale(y),breadth=1+.112*Math.max(0,1-Math.abs(y-.26)/.32);const a=ry(V(Math.max(-.494,Math.min(.494,x*f*breadth)),y,Math.max(-.494,Math.min(.494,z*f))),step);return [a.x,a.z];}),C]),opts);
 }
 function toe(x,y,z,q){const f=toeScale(y);return ry(V(x*f,y,z*f),q);}
 for(let j=0;j<4;j++){
  const foot=F?[
   [0,oct(.146,0,.247,.047),'#26333f'],
   [.043,oct(.154,.006,.268,.047),'#3d4255'],
   [.216,oct(.139,.001,.259,.037),'#41475b'],
   [.369,oct(.138,0,.232,.038),'#4b4864'],
   [.488,oct(.142,0,.212,.036),'#5b536f'],
   [.604,oct(.119,0,.198,.036),'#6c6282'],
   [.710,oct(.078,0,.151,.021),'#5e546f'],
  ]:[
   [0,oct(.158,0,.267,.048),'#2f3949'],
   [.249,oct(.150,0,.251,.049),'#44465b'],
   [.518,oct(.132,0,.204,.043),'#59536d'],
   [.694,oct(.079,0,.149,.022),'#625775']
  ];
  if(!F)for(const row of foot)row[1]=row[1].filter((p,i)=>i!==1&&i!==6);
  rotLoft(iso,foot,j,{bottom:false,sector:(i,z)=>{
    const face=[.99,.90,.92,1.01,1.03,1.09,1.04,.97][i%8];
    return face*(j===1?1.05+.25*Math.min(1,z/4):j===0?1.01:.98);
   }});
  const A=toe(-.084,.433,.360,j),B=toe(.084,.449,.355,j),P=toe(-.002,.308,.385,j),Q=toe(.012,.390,.389,j),dir=ry(V(0,0,1),j);
  const brightness=j===0?.54:j===1?1.48:.92;
  if(F){
   iso.tri(A,B,Q,col('#76bdb5',brightness),col('#71afaa',brightness),col('#86c9bd',brightness),dir);
   iso.tri(B,P,Q,col('#5aa299',brightness),col('#345a61',brightness),col('#7cbcb6',brightness),dir);
   iso.tri(P,A,Q,col('#3a6a72',brightness),col('#64aaa4',brightness),col('#6aaea7',brightness),dir);
  }else {
   const a=A.clone().addScaledVector(dir,.013),b=B.clone().addScaledVector(dir,.013),p=P.clone().addScaledVector(dir,.013);
   const paint=col('#49918b',brightness);
   // A cheap inset wedge with an embedded back, not an unsupported color plane.
   iso.tri(a,b,p,paint.clone().multiplyScalar(1.26),paint,paint.clone().multiplyScalar(.71),dir);
   for(const [x,y] of [[a,b],[b,p],[p,a]])iso.quad(x,y,y.clone().addScaledVector(dir,-.038),x.clone().addScaledVector(dir,-.038),paint,paint,paint,paint,dir);
  }
  if(F){
   const shap=(r,c,z)=>{
    const P=oct(r,0,z,c);
    return P.flatMap(([x,z],k)=>{
     const [xx,zz]=P[(k+1)%P.length],n=((k*5+j*7)%5)*.0024;
     return [[x,z],[(x+xx)*.5+Math.sign(x+xx)*n,(z+zz)*.5+Math.sign(z+zz)*n]];
    });
   };
   rotLoft(iso,[[.002,shap(.148,.046,.247),'#23313d'],[.020,shap(.157,.050,.270),'#303b4d'],[.038,shap(.155,.046,.269),'#435065']],j,{bottom:false});
   const bezel=col('#304852'),iV=v=>v.clone().addScaledVector(dir,-.026);
   for(const [p,q] of [[A,B],[B,P],[P,A]])iso.quad(p,q,iV(q),iV(p),bezel,bezel,bezel,bezel,dir);
  }
 }
 // Hand-modeled opaque ice: tapered satin facets over a dense, darker blue skirt.
 const topRows=F?[
   [.909, .196, .040, '#5489bc'],[.945,.211,.043,'#71b1e0'],
   [1.008,.217,.048,'#81c5f0'],[1.059,.209,.055,'#98d6fd'],
   [1.122,.151,.037,'#a3e0fe'],[1.178,.085,.026,'#a3dbfb'],
   [1.220,.026,.009,'#c7f2fd'],
 ]:[
   [.913,.199,.043,'#548cc3'],[1.050,.217,.047,'#8ac9f5'],
   [1.218,.040,.014,'#aef0fa'],
 ];
 const frost=topRows.map(([y,r,ch,c],j)=>{
  const bend=j/(topRows.length-1),o=oct(r,-.009*bend,.012*bend,ch);
  return o.map(([x,z],i)=>({p:V(x,y+(j===0?0:.0028*Math.sin(.9*i+.81*j)),z),c:C(c)}));
 });
 const norm=(A,B,E)=>B.clone().sub(A).cross(E.clone().sub(A)).normalize();
 const fac=(i,j)=>{
  const a=frost[j],b=frost[j+1],k=(i+1)%8,v=norm(a[k].p,a[i].p,b[k].p);
  if(v.dot(V(a[i].p.x,0,a[i].p.z))<0)v.negate();return v;
 };
 for(let j=0;j<frost.length-1;j++){
  const a=frost[j],b=frost[j+1];
  for(let i=0;i<8;i++){
   const k=(i+1)%8,n=fac(i,j),tr=(j>1||!F)?.39:.15;
   const mix=(prev,l)=>{
    const h=Math.max(0,Math.min(frost.length-2,j+prev));
    const wa=n.clone().lerp(fac(l,j),tr);
    if(j>1||prev>0)wa.lerp(fac(i,h).lerp(fac(l,h),tr),.44);
    return wa.normalize();
   };
   const n1=mix(-1,(i+7)%8),n2=mix(-1,k),n3=mix(1,k),n4=mix(1,(i+7)%8);
   const tint=(v,q)=>{
    const f=Math.max(0,Math.min(1,(v.p.x+v.p.z+.045)*2.87));
    const body=F?Math.exp(-((v.p.y-1.072)**2)/.0084):Math.exp(-((v.p.y-1.075)**2)/.0071);
    return v.c.clone().lerp(C('#d6f9ff'),.24*f*body+.077*Math.max(0,1-Math.hypot(v.p.x+.085,v.p.z-.066)*2.6))
     .multiplyScalar([.99,1.08,1.13,1.14,1.12,1.14,1.05,.99][q]*(1+.053*Math.sin(j*1.24+q*2.19)+1.06*f*body));
   };
   iso.quad(a[i].p,a[k].p,b[k].p,b[i].p,tint(a[i],i),tint(a[k],k),tint(b[k],k),tint(b[i],i),n,[n1,n2,n3,n4]);
  }
 }
 const tip=frost.at(-1),center=V(-.012,topRows.at(-1)[0]+.004,.013);
 for(let i=0;i<8;i++){const k=(i+1)%8;iso.tri(center,tip[i].p,tip[k].p,col('#acf0ff'),tip[i].c,tip[k].c,U);}
 result.isolated=iso.pack();return result;
}
function kits(T,detail){
 let d=cache.get(T);
 if(!d){d={l:new Map(),material:new T.MeshStandardMaterial({name:'Wall 14 • shared vertex finish',vertexColors:true,roughness:.73,metalness:.035})};cache.set(T,d);}
 const k=!!detail;if(!d.l.has(k))d.l.set(k,geometry(T,k));
 return {g:d.l.get(k),m:d.material};
}
const listed=['core','arm','bridge','plug','crown','isolated'];
const counts=(geometry)=>geometry.index.count/3;
function body(T,type,detail,shadows,batched){
 const g=new T.Group();g.name='Wall 14 / '+type;
 g.userData={...wall14Spec,detail:!!detail,shadows:!!shadows,batched};return g;
}
function decorate(o,key,shadow){
 o.name='Wall 14 / '+key;o.castShadow=!!shadow;o.receiveShadow=!!shadow;return o;
}
function bucket(mask,x=0,z=0,y=0,orientation=0,joins=null){
 if(mask===0)return [['isolated',orientation,x,y,z]];
 const a=[['core',0,x,y,z]];
 for(const [bit,,,q] of directions){
  if(!(mask&bit))a.push(['plug',q,x,y,z]);
  else if(joins?.has(bit)){if(bit===1||bit===2)a.push(['bridge',q,x,y,z]);}
  else a.push(['arm',q,x,y,z]);
 }
 if(crown(mask))a.push(['crown',0,x,y,z]);
 return a;
}
function preciseTransform(T,turn,x,y,z){
 const R=[
 [1,0,0,0,1,0,0,0,1],[0,0,1,0,1,0,-1,0,0],
 [-1,0,0,0,1,0,0,0,-1],[0,0,-1,0,1,0,1,0,0]
 ][turn];
 return new T.Matrix4().set(R[0],R[1],R[2],x,R[3],R[4],R[5],y,R[6],R[7],R[8],z,0,0,0,1);
}
export function createWall14(T,{connections,type='isolated',rotation=0,detail=true,shadows=true}={}){
 const group=body(T,'tile',detail,shadows,false),k=kits(T,detail),q=turns(rotation);
 group.setConnections=n=>{
  const mask=checkedMask(n);group.clear();
  for(const [p,t,x,y,z] of bucket(mask,0,0,0,q)){
   const o=decorate(new T.Mesh(k.g[p],k.m),p,shadows);o.matrixAutoUpdate=false;o.matrix.copy(preciseTransform(T,t,x,y,z));group.add(o);
  }
  group.userData.connections=mask;group.userData.junction=kind(mask);return group;
 };
 return group.setConnections(connections===undefined?wall14Mask(type,q):rotateWall14Mask(connections,q));
}
function tile(p){
 const v=Array.isArray(p)?{x:p[0],z:p[1],type:p[2],rotation:p[3]}:p;
 if(!v||typeof v!=='object')throw new TypeError('A wall placement is {x, y, type, rotation} or [x,z,type,rotation].');
 const X=v.tileX??v.x,Z=v.tileY??v.z??v.y,Y=v.height??v.elevation??0;
 if(!Number.isInteger(X)||!Number.isInteger(Z)||!Number.isFinite(Y))throw new TypeError('Wall tiles require integer x/z; height must be finite.');
 const rotation=turns(v.rotation??0);
 return {x:X,z:Z,y:Y,rotation,mask:v.connections!==undefined?rotateWall14Mask(v.connections,rotation):v.type!==undefined?wall14Mask(v.type,rotation):null};
}
export function wall14PlacementsFromGrid(coordinates){
 const tiles=new Map();
 for(const a of coordinates){
  const p=tile(a),key=p.x+','+p.z;
  if(tiles.has(key))continue;
  tiles.set(key,p);
 }
 return [...tiles.values()].map(p=>{
  let m=0;
  for(const [b,x,z] of directions){
   const near=tiles.get((p.x+x)+','+(p.z+z));if(near&&near.y===p.y)m|=b;
  }
  return {x:p.x,z:p.z,elevation:p.y,connections:m};
 });
}
export function instanceWall14(T,placements,{detail=true,shadows=true,validate=false,stitch=true}={}){
 const list=placements.map(tile),tiles=new Map(),all=listed.map(()=>[]);
 for(const p of list){
  const key=p.x+','+p.z;
  if(tiles.has(key))throw new Error('Duplicate Wall 14 placement '+key);
  tiles.set(key,p);
 }
 const issues=[];
 for(const p of list){
  const reciprocal=b=>((b<<2)|(b>>2))&15;
  if(p.mask===null){
   p.mask=0;
   for(const [b,x,z] of directions){const n=tiles.get((p.x+x)+','+(p.z+z));if(n&&n.y===p.y&&(n.mask===null||(n.mask&reciprocal(b))))p.mask|=b;}
  }
 }
 for(const p of list){
  const joins=new Set();
  for(const [b,x,z] of directions){
   if(!(p.mask&b))continue;
   const n=tiles.get((p.x+x)+','+(p.z+z));
   const reciprocal=n&&p.y===n.y&&(n.mask&((b<<2|b>>2)&15));
   if(!reciprocal&&validate)issues.push({x:p.x,z:p.z,dir:b});
   if(reciprocal&&!detail&&stitch)joins.add(b);
  }
  for(const [k,turn,x,y,z] of bucket(p.mask,p.x,p.z,p.y,p.rotation,joins)){
   all[listed.indexOf(k)].push(preciseTransform(T,turn,x,y,z));
  }
 }
 if(issues.length)throw new Error('Open or nonreciprocal Wall 14 ports: '+JSON.stringify(issues));
 const group=body(T,'instanced tiles',detail,shadows,true),k=kits(T,detail);
 let triangles=0;
 all.forEach((list,i)=>{
  if(!list.length)return;
  const key=listed[i],o=decorate(new T.InstancedMesh(k.g[key],k.m,list.length),key,shadows);
  list.forEach((m,j)=>o.setMatrixAt(j,m));o.instanceMatrix.needsUpdate=true;o.computeBoundingSphere();
  group.add(o);triangles+=list.length*counts(k.g[key]);
 });
 group.userData.tileCount=placements.length;
 group.userData.triangles=triangles;group.userData.stitchedEdges=all[listed.indexOf('bridge')].length;
 group.userData.partCounts=Object.fromEntries(listed.map((n,i)=>[n,all[i].length]));
 return group;
}
export const batchWall14=instanceWall14;
export function wall14FromGrid(T,coordinates,opts={}){
 return instanceWall14(T,wall14PlacementsFromGrid(coordinates),{...opts,validate:true});
}
export function wall14TriangleCounts(T,detail=true){
 const {g}=kits(T,detail),p=Object.fromEntries(listed.map(n=>[n,g[n]?counts(g[n]):0]));
 const junctions=Object.fromEntries(Object.entries(kinds).map(([n,m])=>[n,bucket(m).reduce((k,a)=>k+p[a[0]],0)]));
 const reciprocalPerJunction=Object.fromEntries(Object.entries(kinds).map(([n,m])=>[
  n,detail?junctions[n]:junctions[n]-bits(m)*(p.arm-p.bridge/2)
 ]));
 return {parts:p,junctions,reciprocalPerJunction};
}
export function removeWall14(g){g.removeFromParent();g.traverse(o=>{if(o.isInstancedMesh)o.dispose();});g.clear();}
