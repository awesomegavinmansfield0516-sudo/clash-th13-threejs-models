// Procedural static Bomb Tower 8, FAR swap sibling. Original catalogue art is review only.
export const bombTower8FarSpec=Object.freeze({
 id:'bomb-tower-8-far',level:8,townHall:13,placements:2,origin:Object.freeze([0,0,0]),
 footprint:Object.freeze([3,3]),unitsPerTile:1,up:'Y',front:'+Z',frontYaw:0,height:2.293,placementsAtTH13:2,
 attackOnly:true,maxCssHeight:21,maxAttackCssPx:21,state:'standard-empty-deck'
});
const cache=new WeakMap();
const tuning={"bounds":[[-1.0557435750961304,0,-1.156798243522644],[1.0617010593414307,2.2921037673950195,1.2314480543136597]],"shellScale":1.131673334320171,"shellZ":0.064,"amber":1.08,"amberZ":0.6241821972045056,"wickX":0.12,"wickY":0.85,"wickZ":0.411,"capMove":0.0032065375205557484,"capY":-0.032,"backCapY":0.014,"capZ":-0.011,"cap":1.02,"snowTop":0.89,"claspOut":-0.003,"claspY":-0.018,"feetZ":0.012151589934031723,"heel":1.013,"notch":0.027,"post":1.07,"postY":0.018,"footTop":0.018707827209580613,"postZ":0.009,"railX":0.8877709793293347,"belt":-0.015,"linkSide":0.589,"linkFront":0.49,"bite":0.086,"hot":true,"bandDepth":0,"amberDepth":1.0550365079927508,"backLink":0.04289251085666987,"railW":1.013,"rearFlaps":0,"finX":0.783,"tint":{"shell and amber":[1.16,1.1,1.005],"feet":[0.935,0.955,1.01],"apron":[0.855,0.925,1.04],"teal deck":[1.005,1.09,1.17]},"reprofile":{"feet":[0.046375217945047634,0.016871232716704487,-0.02843168204250778],"heel armor":[0.014666594801962335,0.01297332104081376,0.0010589256023217572],"bracing":[0.030782685795820323,0.010217154949823747,0.0014946204762019445],"apron":[0.03547621319605052,0.01804142843631831,-0.005137624156174032],"ice caps":[0.03308826414197731,0.030742072329160403,0.008214867813479632],"corner clasps":[0.026148891874714628,0.003604008424212723,0.009200938914716184]},"frontSpread":-0.00877711775835491,"bedWidth":0.9989560930669101,"bedDepth":0.9980887574586605};
const pi=Math.PI;
const scale=(p,s=1,t=s,dx=0,dz=0)=>p.map(([x,z,v])=>[x*s+dx,z*t+dz,v??0]);
const edge=(w,d,k)=>[[-w/2+k,-d/2],[w/2-k,-d/2],[w/2,-d/2+k],[w/2,d/2-k],
 [w/2-k,d/2],[-w/2+k,d/2],[-w/2,d/2-k],[-w/2,-d/2+k]];
const circ=(w,d,n,phase=0)=>Array.from({length:n},(_,i)=>{const a=2*pi*i/n+phase;return [w*Math.cos(a),d*Math.sin(a)];});
function build(T) {
 const pos=[],nor=[],rgb=[],indices=[],keys=new Map(), groups={};
 let family='ground', tune=tuning;
 const V=(x,y,z)=>new T.Vector3(x,y,z);
 const C=s=>{
  const h=new T.Color(s),u=tune.tint?.[family];
   if(u)h.setRGB(h.r*u[0],h.g*u[1],h.b*u[2]);
  const v=tune.paint?.[s];if(v)h.set(v);const c={}[family];if(c)h.setRGB(h.r*c[0],h.g*c[1],h.b*c[2]);return h;
 };
 const pose=(x=0,y=0,z=0,rx=0,ry=0,rz=0)=>new T.Matrix4().compose(V(x,y,z),
   new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),V(1,1,1));
 const antiFlat=(x,y,z)=>1+.025*Math.sin(x*9+z*7+y*4.3)*Math.cos(y*3.4-z*12)+.017*Math.sin(z*16-x*12);
 function face(a,b,c,ca,cb,cc,m,shade=1){
  const v=[a,b,c].map(p=>V(...p).applyMatrix4(m));
  if(tune.reprofile){
   const f=tune.reprofile[family];
   if(f)for(const q of v){
    const h=q.y;
    const k=(family==='feet'||family==='heel armor')?Math.max(.31,1-Math.max(0,h-.34)*1.05):1;
    q.x*=1+f[0]*k;q.z*=1+f[1]*k;
    if(family==='ice caps')q.y+=f[2]*(1-.2*Math.cos(q.z*6+q.x));
    else q.y+=f[2]*k*Math.min(1,h*12);
   }
  }
  const n=V(0,0,0).subVectors(v[1],v[0]).cross(V(0,0,0).subVectors(v[2],v[0]));
  if(n.lengthSq()<1e-16)return;
  n.normalize();groups[family]=(groups[family]??0)+1;
  for(let j=0;j<3;j++){
   const p=v[j], g=[ca,cb,cc][j], k=shade*(1+(antiFlat(p.x,p.y,p.z)-1)*(tune.grain??1))*(1+.058*n.y)*(1+(tune.facets??.04)*Math.sin(2.3+n.x*7.2+n.z*5.1+p.y*3));
   const values=[p.x,Math.max(0,p.y),p.z,n.x,n.y,n.z,g.r*k,g.g*k,g.b*k].map(Math.fround), s=values.join(',');
   let i=keys.get(s);if(i===undefined){i=pos.length/3;keys.set(s,i);pos.push(...values.slice(0,3));nor.push(...values.slice(3,6));rgb.push(...values.slice(6));}
   indices.push(i);
  }
 }
 const id=pose();
 function course(spec,m=id,bottom=true){
  const spec1=spec.map(([y,p,c])=>[p.map(([x,z,d])=>[x,y+(d??0),z]),C(c)]);
  for(let j=0;j+1<spec1.length;j++){
   const [l,c]=spec1[j],[u,d]=spec1[j+1];
   for(let i=0;i<l.length;i++){
    const h=(i+1)%l.length, q=1+.026*Math.sin(i*4.89+j*2.3);
    face(l[i],u[i],u[h],c,d,d,m,q);face(l[i],u[h],l[h],c,d,c,m,q);
   }
  }
  for(const j of (bottom?[0,spec1.length-1]:[spec1.length-1])){
   const [p,c]=spec1[j], faces=T.ShapeUtils.triangulateShape(p.map(v=>new T.Vector2(v[0],v[2])),[]);
   for(const [a,b,d] of faces){
    if(j===0)face(p[a],p[b],p[d],c,c,c,m,.92);
    else face(p[d],p[b],p[a],c,c,c,m,1);
   }
  }
 }
 function triBadge(w,h,d,c,m){
  // Profile is in XY and extrusion faces forward in Z.
  const z=d/2,r=w/2,p=[[ -r,h*.43,z],[0,-h*.57,z],[r,h*.43,z]], q=p.map(v=>[v[0],v[1],-z]);
  const x=C(c),s=x.clone().multiplyScalar(.77);
  face(p[0],p[1],p[2],x,x,x,m);face(q[2],q[1],q[0],s,s,s,m);
  for(let i=0;i<3;i++){const j=(i+1)%3;face(p[i],q[i],q[j],x,s,s,m);face(p[i],q[j],p[j],x,s,x,m);}
 }
 function plate(p,depth,color,m=id,bevel=0){
  const g=new T.ExtrudeGeometry(new T.Shape(p.map(q=>new T.Vector2(...q))),
   {depth:depth-2*bevel,steps:1,bevelEnabled:bevel>0,bevelSize:bevel,bevelThickness:bevel,bevelSegments:1,curveSegments:1}).translate(0,0,-(depth-2*bevel)/2);
  const a=g.attributes.position,k=C(color),p0=V(0,0,0);
  for(let i=0;i<a.count;i+=3)face(...[0,1,2].map(v=>p0.fromBufferAttribute(a,i+v).toArray()),k,k,k,m,1);
  g.dispose();
 }
 const dark='#24313a', slate='#2a3842', gold='#b38431', goldHit='#e6ba58',
  steel='#243946', blue='#6689ad', iceLight='#b8e3f3', frost='#c0e9f7';
 const feet=[
  {x:-.675,z:-.749,a:pi,t:.92,b:0},
  {x:.679,z:-.74,a:pi/2,t:.94,b:0},
  {x:.537,z:.753,a:0,t:1,b:1},
  {x:-.509,z:.744,a:-pi/2,t:1,b:1}
 ];
 // Broad planted heels. Each has an independent lean and asymmetric chipped toes.
 const heel0=[[-.27,-.28],[.03,-.34],[.27,-.30],[.338,-.20],[.342,.205],
  [.29,.322],[.102,.349],[-.108,.359],[-.25,.294],[-.316,.184],[-.321,-.052]];
 for(const [i,f] of feet.entries()){
  family='feet';
  const heel=heel0.map(([u,v],j)=>[u*(tune.heel??1),v,(j===5||j===7)?(tune.toes??0):0]);
  if(tune.notch){heel[5][1]-=tune.notch*(i===2?.4:1);heel[9][0]+=tune.notch*.36;}

  const a=f.a, m=pose(f.x+(i%2?1:-1)*(tune.feetX??0),0,f.z+(f.b?1:-1)*(tune.feetZ??0),0,a);
  const fX=f.b?(tune.frontHeel??1):(tune.rearHeel??1);
  const fZ=(tune.footDepth??1),d=f.b?(tune.frontSpread??0):(tune.rearSpread??0);
  const contour=(k,s,dx,dz)=>scale(heel,k*f.t*.955*fX,s*fZ,dx+d,dz);

  const bottom=contour(tune.heelBottom??.83,tune.toeDepth??.88,0,-.029).map(([x,z],j)=>[x,z,f.b?([.11,.09,.04,.018,.02,.023,.03,.011,.04,.06,.124][j]):.016]);
  if(i===1)bottom[5][2]=0;if(tune.frontLow&&f.b)bottom[6][2]*=tune.frontLow;
  course([[0,bottom,'#1e262c'],[.16,contour(1.092,1.04,.006,-.014),dark],
   [.34,contour(1.044,1.00,.011,-.018),slate],[f.b?(.805+(tune.footTop??0)):(.785+(tune.footTop??0)),contour(.72,.78,-.023,-.025).map(([xx,zz],j)=>[xx,zz,.031*Math.sin(j*.62+i)]),'#354650']],m);
  family='blue supports';
  const post=m.clone().multiply(pose(-.057,tune.postY??0,-.04+(tune.postZ??0)));
  const top=(w,d,k,dx,dz)=>scale(edge(w,d,k),1,1,dx,dz);
  course([[.662,top(.37,.39,.028,0,0),'#4d688a'],[.808,top(.37,.365,.035,-.028,0),'#6083a6'],
   [1.323,top(.307*(tune.post??1),.326,.04,-.044,-.05),'#759ac4']],post);
  family='heel armor';
  const armor=[[-.122,-.209],[.092,-.226],[.132,-.169],[.126,.168],[.076,.219],[-.104,.208],[-.137,.112]];
  for(let j=0;j<2;j++){
   const front=f.b&&((i===2&&j===0)||(i===3&&j===1));
   const side=m.clone().multiply(pose(0,0,0,0,j*pi/2)).multiply(pose(j?.012:-.015,.348,front?.369:.309,-.17,0,j?.075:-.078));
   plate(armor,front?.103:.074,j?'#454354':'#4a4657',side,0);
   triBadge(.118,.093,.020,'#80b8bc',side.clone().multiply(pose(-.012,.075,.068)));
   if(front){
    for(const [u,h,z,ang] of [[-.142,.15,.333,-.17],[.129,.117,.35,.15]]){
     plate([[-.039,0],[.041,.01],[.033,h*.69],[.007,h],[-.033,h*.74]],.084,slate,
      m.clone().multiply(pose(0,0,0,0,j*pi/2)).multiply(pose(u,.028,z,-.07,0,ang)));
    }
   }
  }
 }
 family='bracing';
 course([[.015,edge(1.49,1.35,.16),'#262a32'],[.104,edge(1.48,1.35,.16),tune.hot?'#3c2c2e':'#303541']],pose(0,0,-.098));
 for(const i of [-1,1]){
  const hull=[[-.36,-.27],[-.159,-.398],[.071,-.392],[.244,-.248],[.252,-.101],[.102,.103],[-.082,.288],[-.194,.271],[-.243,.064],[-.319,-.131]];
  plate(hull,.173,slate,pose(i*(tune.railX??.888),.593,.08,0,i*pi/2,i*.058),.013);
  plate([[-.154,-.056],[.153,-.042],[.145,.028],[.037,.09],[-.095,.092]],.106,'#3e5359',pose(i*.873,.54,.53,0,i*pi/2,0));
 }
 if(tune.rearFlaps){
  const x=tune.rearFlaps;
  for(const i of [-1,1]){
   const q=pose(i*.790,.623,-.760,0,i*.61,i*.17);
   plate([[-.15,-.31],[.16,-.27],[.207,-.067],[.166,.217],[.022,.414],[-.14,.388],[-.17,.089]],
    x,'#303e49',q,.007);
  }
 }
 for(let i=1;i<4;i++){
  const m=pose(0,0,0,0,i*pi/2).multiply(pose(0,.759,.649,0,0,.031));
  plate([[-.628,-.041],[.606,-.054],[.628,.109],[-.593,.069]],.095,'#343e46',m,0);
 }
 // Identity at attack scale: one dark chestnut sphere set in the low opening,
 // with a dark rim and creamy accent above a baked narrow amber wedge.
 family='shell and amber';
 const cy=tune.shellY??.650, cz=tune.shellZ??.023, s=.452*(tune.shellScale??1), n=tune.shellN??10;
 const shell=(rx,rz)=>circ(rx*s,rz*s,n,pi/12).map(([x,z])=>[x-.021,z+cz]);
 const hot=tune.hot??0, bandDepth=tune.bandDepth??0, drop=tune.shellDrop??0;
 course([[cy-.416-drop,shell(.36+bandDepth,.41+bandDepth),hot?'#633423':'#5d2d21'],[cy-.332-drop*.72,shell(.67+bandDepth,.72+bandDepth),hot?'#79472c':'#4f2d26'],
  [cy-.196,shell(.90,.94),hot?'#4a2c29':'#43272b'],[cy-.01,shell(1.0,1.0),hot?'#412a2c':'#362325'],
  [cy+.175,shell(.903,.918),'#3b2840'],[cy+.323,shell(.65,.67),'#3f2c2d'],
  [cy+.426,shell(.255,.29),'#332430']],id);
 const collar=pose(tune.wickX??.103,tune.wickY??.818,tune.wickZ??.372,.83,.028,-.49);
 course([[-.04,circ(.172,.170,8),'#18171d'],[.059,circ(.162,.160,8),'#1d1c2a'],
   [.120,circ(.109,.105,8),'#262938']],collar);
 const wickM=collar.clone().multiply(pose(.021,.176,.014,-.2,0,-.4));
 plate([[-.019,-.052],[.017,-.041],[.026,-.014],[.035,.032],[.006,.047],[-.015,.017]],.035,'#c2b5a0',wickM);
 const a=tune.amber??1, b=tune.amberDepth??1;
 const amberM=pose(-.006,tune.amberY??.13,tune.amberZ??.577,-.29,0,-.05);
 plate([[-.288,.039],[-.244,.004],[-.176,.022],[-.095,-.006],[0,.015],[.099,-.009],[.171,.024],[.244,.003],[.283,.040],[.258,.126],[-.210,.129]].map(([x,y])=>[x*a,y*b]),.081,'#f8bc32',amberM);
 plate([[-.194,.035],[-.114,.019],[-.034,.028],[.035,.020],[.128,.031],[.194,.043],[.133,.081],[-.165,.080]].map(([x,y])=>[x*a,y*b]),.018,'#ffe34c',amberM.clone().multiply(pose(0,-.005,.047)));
 // A bent ice apron over the opening, and a dark deck rail with teal planes.
 family='apron';
 const apron=[[-.557,-.794],[.557,-.794],[.741,-.635],[.828,.570],
  [.771,.649],[.677,.687],[.329,.691],[.162,.692],[-.27,.693],[-.666,.69],[-.77,.632],[-.829,.556],[-.74,-.641]];
 const ap=(u,zz,k=0)=>scale(apron,u,zz).map(([x,z],i)=>[x,z,k*([0,0,.014,.027,.025,.003,.02,.08,-.001,.018,.043,.035,.007][i])]);
 const bump=tune.apron??1;
 course([[1.195,ap(.85*bump,.90,1),'#2d3447'],[1.253,ap(.986*bump,.99,.61),'#414961'],
  [1.294,ap(bump,1,.88),'#53759d'],[1.543+(tune.belt??0),ap(1.026*bump,1.035,.1),'#7ca6cf'],
  [1.605+(tune.belt??0),ap(1.016*bump,1.01),'#91bad9']]);

 triBadge(.294,.156,.061,'#b7d8ed',pose(.008,1.454,.741,-.11,0,.016));
 triBadge(.242,.121,.047,'#8dafca',pose(-.009,1.462,-.827,.09,pi,.021));
 for(const i of [-1,1]){
  const p=pose(i*(tune.finX??.795),1.542,-.123,0,i*pi/2);
  course([[-.054,[[-.179,-.06],[.179,-.06],[.102,.157],[-.098,.162]],'#6181a8'],
   [.076,[[-.165,-.055],[.164,-.055],[.014,.214],[-.022,.214]],'#9fbfe0']],p);
 }
 family='teal deck';
 const rail=edge(1.357*(tune.railW??1),1.252,.10);
 course([[1.592,scale(rail,.98,.96),'#154556'],[1.645,rail,'#193f52'],
  [1.837,scale(rail,.996,1),'#1b586e'],[1.9,scale(rail,.95,.96),'#2d7188']],pose(0,0,-.104));
 const deckWidths=[1.032,1.184,1.181,1.071], teal=['#2b6f85','#347d93','#307a90','#286c81'];
 for(let i=0;i<4;i++){
  const z=-.529+i*.264+.006*Math.sin(i*2.2);
  const p=edge(deckWidths[i],.251,.022);
  course([[1.877,p,'#1f546a'],[1.923,scale(p,.982,.963),teal[i]]],pose(.008*Math.sin(i*3),0,z),false);
 }
 family='gold deck links';
 for(const j of [0,1,2,3]){
  const a=j*pi/2;
  const d=j%2?(tune.linkSide??.582):(tune.linkFront??.498);
  const m=pose(0,0,-.108,0,a).multiply(pose(.004,0,d));
  const r=edge(j%2?.316:(tune.goldSpan??.315),j%2?.153:.106,.019);
  const rise=j===2?(tune.backLink??0):0, low=(j%2?1.975:1.949)+rise;
  const w=(j%2?.274:.270)*(tune.bedWidth??1), z=(j%2?.117:.084)*(tune.bedDepth??1);
  const support=[[-w/2,-z/2],[w/2,-z/2],[w/2,z/2],[-w/2,z/2]];
  course([[1.858,scale(support,.94,.96),'#503850'],[low+.018,support,'#664261']],m,false);
  course([[low,scale(r,.964,.98),'#97662b'],[(j%2?2.112:2.039)+rise,r,gold],
    [(j%2?2.134:2.063)+rise,scale(r,.96,.96),goldHit]],m,false);
 }
 family='ice caps';
 const bite=tune.bite??0;
 const cap=[[-.226+(.28*bite),-.100+bite],[-.177+bite,-.202+.55*bite],[-.041,-.240],[.143,-.225],[.207,-.139],[.236,.018],
  [.210,.165],[.089,.202],[-.079,.174],[-.214,.118]];
 for(let i=0;i<4;i++){
  const a=i*pi/2, front=i===0||i===3, ang=pose(0,0,-.117+(tune.capZ??0),0,a);
  const b=(tune.cap??1), p=ang.clone().multiply(pose(.407+(tune.capMove??0),0,(front&&i===0?.432:.416)+(tune.capMove??0)));
  const sh=(x,z,d)=>scale(cap,x*b,z*(front?.87:1)*b).map(([x,z],j)=>[x,z,d*(-(z*Math.cos(a)-x*Math.sin(a))*.087+.015*Math.sin(j*.89+i*.54))]);
  const trim=front?-.021+(tune.capY??0):.015+(tune.backCapY??0);
  const footTrim=front?-(tune.extraTop??0):0;
  course([[1.883+trim,sh(1.00,.99,.6),'#233845'],[1.946+trim,sh(1.016,1.001,1),'#344c62'],
   [2.012+trim,sh(.984,.974,1),'#82b7dc'],[2.154+trim,sh(1.012,1.02,1.32),iceLight],
   [2.225+trim+footTrim,sh(tune.snowTop??.85,.90,1.22),frost]],p);
  family='corner clasps';
  const q=ang.clone().multiply(pose((front&&i===3?.757:.659)+(tune.claspOut??0),front?(1.692+(tune.claspY??0)):1.784,
    front&&i===0?.676:.631,-.135,pi/4,.059));
  const e=edge(.255,.191,.055);
  course([[0,scale(e,.54,.53,.003,.059),'#806125'],[.094,scale(e,.77,.79,.006,.041),'#a77c30'],
   [.249,scale(e,1.08,1.06,-.008,.01),gold],
   [.326,scale(e,.914,.92,-.006,-.014).map(([x,z],j)=>[x,z,.009*Math.sin(i+j*.82)]),goldHit]],q);
  family='ice caps';
 }
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));
 g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));g.setIndex(indices);
 if(Array.isArray(tune.bounds)){
  g.computeBoundingBox();const b=g.boundingBox;
  for(let i=0;i<3;i++){
   const a=g.attributes.position.array, k=['x','y','z'][i], axis0=b.min[k],axis1=b.max[k];
   const low=tune.bounds[0][i], high=tune.bounds[1][i];
   for(let j=i;j<a.length;j+=3)a[j]=low+(a[j]-axis0)*(high-low)/(axis1-axis0);
  }
  g.attributes.position.needsUpdate=true;
 }
 // Sparse edits on the authored profiles, calibrated against the v1 support envelope.
 // Grounded vertices stay on the ground; only source-local authoring coordinates are adjusted.
 const fit={
 "-1055744,139697,-647474":[
  -1.0557435751,
  0.1276722699,
  -0.6402184963
 ],
 "-1055589,140599,-863781":[
  -1.0467292549,
  0.1401560147,
  -0.8611000375
 ],
 "-1054965,382113,-770262":[
  -1.0529838278,
  0.3820958116,
  -0.770217762
 ],
 "-1043438,131286,-973510":[
  -1.0138113462,
  0.1304064623,
  -0.9639204213
 ],
 "-1038738,468875,-835551":[
  -1.0375201292,
  0.4687545278,
  -0.8351041613
 ],
 "-1033577,310900,-961169":[
  -1.0102188588,
  0.308596957,
  -0.9526024767
 ],
 "-1015965,1609404,-148954":[
  -0.9227309362,
  1.5950751197,
  -0.14552029
 ],
 "-1015965,1609404,-112499":[
  -0.921540628,
  1.5995443044,
  -0.1149647421
 ],
 "-991584,131286,-1068185":[
  -0.9579152037,
  0.1292307353,
  -1.0311133932
 ],
 "-988404,198611,126663":[
  -0.978176151,
  0.2002532555,
  0.1254716729
 ],
 "-988404,332054,308603":[
  -0.9758118043,
  0.3337722041,
  0.307166508
 ],
 "-988404,478029,325191":[
  -0.9875376814,
  0.4781088352,
  0.3250873093
 ],
 "-984003,310900,-1052204":[
  -0.9550378081,
  0.3066803765,
  -1.0196156616
 ],
 "-975265,185502,130778":[
  -0.9751925817,
  0.1855136302,
  0.1307695028
 ],
 "-975265,324980,320945":[
  -0.9731087183,
  0.3252737144,
  0.3206991942
 ],
 "-963168,1479683,-225916":[
  -0.9367648514,
  1.4769482987,
  -0.2265036059
 ],
 "-958091,1479683,-23385":[
  -0.9258825017,
  1.4752938146,
  -0.0291399847
 ],
 "-955457,10519,-925160":[
  -0.9480401874,
  0.0,
  -0.9580340385
 ],
 "-952425,10519,-564663":[
  -0.9516661334,
  0.0112707148,
  -0.5646778436
 ],
 "-939615,498423,684211":[
  -0.9206642769,
  0.4959884345,
  0.6802425464
 ],
 "-939615,568273,676172":[
  -0.9137878419,
  0.5649547392,
  0.6707633919
 ],
 "-939615,630140,567646":[
  -0.927725981,
  0.6286128107,
  0.5651559196
 ],
 "-916044,10519,-1005270":[
  -0.9142595798,
  0.0123184239,
  -1.0034549661
 ],
 "-892944,125918,819353":[
  -0.8815079107,
  0.1307067505,
  0.814869976
 ],
 "-883962,131286,868909":[
  -0.8664107159,
  0.1387720406,
  0.8619940353
 ],
 "-883903,178740,864011":[
  -0.8827401663,
  0.1792268258,
  0.8635549413
 ],
 "-867274,1523089,580626":[
  -0.8073958156,
  1.5129050272,
  0.5634508235
 ],
 "-858857,1581464,566550":[
  -0.8012519778,
  1.5716662002,
  0.5500268882
 ],
 "-845389,1316832,560920":[
  -0.8385260049,
  1.3159297614,
  0.5594873576
 ],
 "-826341,131286,1069798":[
  -0.7875348996,
  0.1506902611,
  1.0506325894
 ],
 "-820308,7231,666131":[
  -0.8007392157,
  0.041039141,
  0.6626364984
 ],
 "-811279,19722,836689":[
  -0.7917482802,
  0.0534641644,
  0.8332019812
 ],
 "-805812,1523888,660282":[
  -0.7805613099,
  1.5195929659,
  0.6530389659
 ],
 "-797994,1581464,644282":[
  -0.7750962677,
  1.5775693615,
  0.6377138732
 ],
 "-786553,1891467,-788887":[
  -0.7821988774,
  1.8904730542,
  -0.7860010432
 ],
 "-783068,2036820,-682130":[
  -0.7667138121,
  2.0332506244,
  -0.6802836585
 ],
 "-782359,2044524,-764858":[
  -0.7562528305,
  2.0388255989,
  -0.7618896458
 ],
 "-778160,178740,-1147642":[
  -0.7754677741,
  0.1782359525,
  -1.1409118159
 ],
 "-762523,15120,989380":[
  -0.7434495843,
  0.0423753051,
  0.9841458144
 ],
 "-756293,1937107,547144":[
  -0.7415617974,
  1.9346013986,
  0.542918234
 ],
 "-755116,1940475,630155":[
  -0.7133532721,
  1.9209217532,
  0.5873422177
 ],
 "-747341,1785778,665991":[
  -0.7247261845,
  1.7751893665,
  0.6428075695
 ],
 "-745732,2110243,-739358":[
  -0.7357686278,
  2.1055945069,
  -0.7388181159
 ],
 "-745482,2102485,-668568":[
  -0.736716699,
  2.0982007117,
  -0.6690180819
 ],
 "-741592,1691320,674719":[
  -0.7370498151,
  1.6891936206,
  0.6700625477
 ],
 "-734065,125918,-1156798":[
  -0.7238345742,
  0.1099050865,
  -1.1567982435
 ],
 "-714454,470477,-1136969":[
  -0.7143319921,
  0.4698459677,
  -1.1327093141
 ],
 "-710957,2019361,610188":[
  -0.6807963787,
  1.9905517276,
  0.5768942091
 ],
 "-710838,2018793,538944":[
  -0.7038607147,
  2.0110353572,
  0.5320540257
 ],
 "-707254,1895542,-867733":[
  -0.7029845127,
  1.8942214766,
  -0.8628173568
 ],
 "-689619,37915,1137081":[
  -0.6849100466,
  0.0404775891,
  1.1318986651
 ],
 "-685861,1688463,729895":[
  -0.6815407951,
  1.686440128,
  0.7254664974
 ],
 "-681262,13148,1031614":[
  -0.6805541244,
  0.0164635824,
  1.0314672162
 ],
 "-671135,2050240,-875446":[
  -0.6583528764,
  2.0462861267,
  -0.8607310192
 ],
 "-667872,1781703,744668":[
  -0.6494051849,
  1.7704571881,
  0.7182502813
 ],
 "-651353,2120986,-832396":[
  -0.6509118898,
  2.1205933767,
  -0.831933343
 ],
 "-649704,383910,-1153310":[
  -0.6497528042,
  0.3836481585,
  -1.1461991263
 ],
 "-643653,1934760,740507":[
  -0.6343626033,
  1.9090129543,
  0.6697843123
 ],
 "-617243,2007983,703853":[
  -0.6113818082,
  1.9820317647,
  0.6438574275
 ],
 "-612329,2275524,-718467":[
  -0.6014450818,
  2.2634533827,
  -0.7149293715
 ],
 "-607096,1776031,743840":[
  -0.6050240717,
  1.7687381661,
  0.7237188633
 ],
 "-603617,143047,1219835":[
  -0.6025013383,
  0.1423587017,
  1.2120354469
 ],
 "-597559,479510,-1135266":[
  -0.5975500818,
  0.4792964638,
  -1.1337526743
 ],
 "-591756,2185365,370063":[
  -0.5914946958,
  2.1845005578,
  0.3698989979
 ],
 "-587467,2046871,-876614":[
  -0.587433577,
  2.0464105808,
  -0.873847048
 ],
 "-576049,468875,1188356":[
  -0.5758627766,
  0.4687599107,
  1.1870559238
 ],
 "-561822,2167943,482685":[
  -0.5574012561,
  2.1565286361,
  0.4742575341
 ],
 "-560272,1927056,741211":[
  -0.55932124,
  1.9043327473,
  0.6784453496
 ],
 "-546405,1994821,703831":[
  -0.5463200688,
  1.9754320255,
  0.6521680655
 ],
 "-512277,2226733,-778642":[
  -0.5122341881,
  2.2257978042,
  -0.7777441432
 ],
 "-511379,382113,1204799":[
  -0.5113185099,
  0.3818737665,
  1.2005424602
 ],
 "-501058,2292104,-753292":[
  -0.4996680301,
  2.258962592,
  -0.7414950047
 ],
 "-499740,1918902,680602":[
  -0.4997294919,
  1.9165523205,
  0.6743410603
 ],
 "-494090,1985385,651326":[
  -0.4940869844,
  1.9844585513,
  0.6488613899
 ],
 "-442893,2150409,506885":[
  -0.4428822109,
  2.1481717615,
  0.5047625605
 ],
 "-420117,25388,1155086":[
  -0.4201170146,
  0.0254159614,
  1.1550691213
 ],
 "-390033,142145,1219991":[
  -0.3899729336,
  0.1419070493,
  1.2157699483
 ],
 "-346566,2291445,-726938":[
  -0.3458978946,
  2.2714517684,
  -0.7245224349
 ],
 "-233529,2273620,-549989":[
  -0.2334532127,
  2.2709464696,
  -0.5500461139
 ],
 "-222421,2275527,-674229":[
  -0.2223753788,
  2.273938597,
  -0.6742635634
 ],
 "291715,2263143,-746605":[
  0.3654562235,
  2.2921037674,
  -0.7503018975
 ],
 "339210,2176019,455339":[
  0.3389019129,
  2.172152892,
  0.4540157741
 ],
 "378460,161433,1225716":[
  0.3784650312,
  0.1614062825,
  1.225291279
 ],
 "437714,2263292,-773597":[
  0.4369733181,
  2.2578850716,
  -0.7638509935
 ],
 "439946,2195962,-803708":[
  0.4397697055,
  2.1923074459,
  -0.7959282963
 ],
 "493702,2159065,478267":[
  0.4922330181,
  2.1471784841,
  0.4703046034
 ],
 "505139,383910,1213522":[
  0.5051494155,
  0.383855645,
  1.2126631929
 ],
 "538695,2108339,-865643":[
  0.5380927671,
  2.095834318,
  -0.8390220745
 ],
 "551815,139697,-1145341":[
  0.5517823767,
  0.1396471018,
  -1.142324559
 ],
 "552916,2036820,-903180":[
  0.5522189818,
  2.0282020975,
  -0.8593807532
 ],
 "574413,2271560,-749398":[
  0.5647894173,
  2.2553999169,
  -0.7375776437
 ],
 "582782,2268763,-480408":[
  0.5784112958,
  2.2541805329,
  -0.4808186698
 ],
 "589409,128366,1231448":[
  0.592032671,
  0.0801936463,
  1.2314480543
 ],
 "594872,2204602,-776191":[
  0.5939587241,
  2.2031325023,
  -0.7748447869
 ],
 "599741,1885795,-905809":[
  0.5994469559,
  1.8821659789,
  -0.887362773
 ],
 "604973,2148410,447970":[
  0.6022168368,
  2.1443589816,
  0.4447596015
 ],
 "608820,2276100,-636776":[
  0.6014983999,
  2.251673539,
  -0.6374638464
 ],
 "610650,2109664,-866160":[
  0.6099101782,
  2.095960531,
  -0.8372434665
 ],
 "620578,25388,1164155":[
  0.6201355764,
  0.0266112535,
  1.163323383
 ],
 "633505,181188,1222292":[
  0.6295741295,
  0.1801378713,
  1.2146324089
 ],
 "636297,2044524,-902476":[
  0.6322246197,
  2.0350497158,
  -0.8559826966
 ],
 "644238,2005538,618049":[
  0.6265592435,
  1.9872450677,
  0.6000396143
 ],
 "651962,511879,1162237":[
  0.6501352426,
  0.5113907096,
  1.1586768008
 ],
 "660517,1891467,-906637":[
  0.6585235638,
  1.8868303493,
  -0.8838840422
 ],
 "663779,1940475,660568":[
  0.6357261867,
  1.9268371948,
  0.6292158541
 ],
 "673054,382113,-1144586":[
  0.6729709306,
  0.3819889373,
  -1.1370161461
 ],
 "697792,47407,1162615":[
  0.6859458559,
  0.0523048125,
  1.1478690889
 ],
 "699898,1785778,652854":[
  0.691041385,
  1.7814719644,
  0.6429556006
 ],
 "737500,468875,-1128218":[
  0.7373403847,
  0.4686954321,
  -1.1263067557
 ],
 "737523,2007001,452354":[
  0.7070326478,
  1.9961317439,
  0.4478565686
 ],
 "738110,2006779,523890":[
  0.6998849984,
  1.9886005084,
  0.5145170079
 ],
 "739985,1895542,-827960":[
  0.7389168894,
  1.8952595872,
  -0.8269256107
 ],
 "747760,2050240,-792124":[
  0.739731993,
  2.0481175412,
  -0.7843514932
 ],
 "764307,1688463,591856":[
  0.7586934305,
  1.6871481976,
  0.5903270257
 ],
 "765399,140599,-1145185":[
  0.7653418537,
  0.1405130565,
  -1.1399689988
 ],
 "775003,1934760,549979":[
  0.7178946443,
  1.9202763168,
  0.5383422602
 ],
 "775713,1927056,467252":[
  0.734873642,
  1.9124977134,
  0.4612282583
 ],
 "777206,15120,1019499":[
  0.7579617007,
  0.0515897006,
  1.0146232356
 ],
 "778362,1776031,513709":[
  0.7609910337,
  1.7719632116,
  0.508977353
 ],
 "779197,1781703,574009":[
  0.7453620156,
  1.7737795675,
  0.5647920056
 ],
 "791670,1581464,661669":[
  0.7679886734,
  1.5752006386,
  0.6524435092
 ],
 "799498,1522091,678099":[
  0.7777050515,
  1.5158572058,
  0.6677905524
 ],
 "816750,11833,564472":[
  0.8058687372,
  0.034162744,
  0.5625220037
 ],
 "820046,13148,924968":[
  0.7967306108,
  0.0609911999,
  0.9207911388
 ],
 "850092,310900,1068398":[
  0.8475539116,
  0.3103567267,
  1.0642512108
 ],
 "850470,1581464,580869":[
  0.7933847205,
  1.5680958426,
  0.5653192557
 ],
 "858779,131286,1085036":[
  0.8360011508,
  0.1407029323,
  1.0566820704
 ],
 "858877,1522291,595299":[
  0.8031372167,
  1.5092380724,
  0.5801161838
 ],
 "884856,310900,-1102464":[
  0.8822631662,
  0.3101507899,
  -1.0948186493
 ],
 "897374,131286,-1112506":[
  0.8936033906,
  0.1307946016,
  -1.1007804494
 ],
 "915142,131286,973318":[
  0.9102132603,
  0.1387029143,
  0.9715559935
 ],
 "929591,0,-984318":[
  0.9219697076,
  0.0058431561,
  -0.9787414575
 ],
 "950736,1479683,-229967":[
  0.9287965027,
  1.4760206124,
  -0.227510066
 ],
 "955813,1479683,-27435":[
  0.9321323758,
  1.4771002832,
  -0.0291491209
 ],
 "977198,310900,-1052529":[
  0.9381124687,
  0.3053779983,
  -1.0249747332
 ],
 "981049,851962,288675":[
  0.9773631461,
  0.8515604388,
  0.2884084878
 ],
 "987376,10519,-680463":[
  0.9859795669,
  0.0133844446,
  -0.680713608
 ],
 "993409,131286,-1060275":[
  0.9512723793,
  0.1281143518,
  -1.0299576234
 ],
 "1008610,1609404,-140853":[
  0.9198250741,
  1.5945845216,
  -0.1309100502
 ],
 "1008610,1609404,-104397":[
  0.9214247359,
  1.5991429177,
  -0.1021203284
 ],
 "1032603,310900,-871993":[
  1.0216198803,
  0.3098467335,
  -0.8680362844
 ],
 "1035055,470477,-799725":[
  1.0272512273,
  0.4696443048,
  -0.7974123269
 ],
 "1045685,178740,-864218":[
  1.0364094892,
  0.1780345556,
  -0.860725523
 ],
 "1051031,131286,-871439":[
  1.0359944294,
  0.132372458,
  -0.8667829452
 ],
 "1051250,383910,-734127":[
  1.0473916778,
  0.3837132723,
  -0.734195482
 ],
 "1054726,125918,-819560":[
  1.0617010593,
  0.1196189746,
  -0.7807905078
 ],
 "1061701,131286,-660505":[
  1.0566116869,
  0.1325064162,
  -0.660852124
 ]
};
 const adjusted=g.attributes.position.array, gg=g.attributes.normal.array, idx=g.index.array;
 const changed=new Set();
 for(let i=0;i<adjusted.length;i+=3){
  const k=[adjusted[i],adjusted[i+1],adjusted[i+2]].map(x=>Math.floor(x*1e6+.5)).join(',');
  if(!fit[k])continue;
  adjusted.set(fit[k],i);changed.add(i/3);
 }
 // Check a per-facet normal after sculpting while preserving crisp boundaries.
 const acc=new Float32Array(gg.length), dirty=new Set();
 for(let i=0;i<idx.length;i+=3){
  const [A,B,C]=[idx[i],idx[i+1],idx[i+2]];
  if(!changed.has(A)&&!changed.has(B)&&!changed.has(C))continue;
  const p=V(adjusted[A*3],adjusted[A*3+1],adjusted[A*3+2]),q=V(adjusted[B*3],adjusted[B*3+1],adjusted[B*3+2]).sub(p),r=V(adjusted[C*3],adjusted[C*3+1],adjusted[C*3+2]).sub(p);
  q.cross(r).normalize();
  if(q.lengthSq()<.99)continue;
  for(const j of [A,B,C]){
   const off=j*3;acc[off]+=q.x;acc[off+1]+=q.y;acc[off+2]+=q.z;dirty.add(j);
  }
 }
 for(const j of dirty){
  const k=j*3, q=V(acc[k],acc[k+1],acc[k+2]).normalize();
  if(q.lengthSq()>.99){gg[k]=q.x;gg[k+1]=q.y;gg[k+2]=q.z;}
 }
 g.attributes.position.needsUpdate=true;g.attributes.normal.needsUpdate=true;
 g.computeBoundingBox();g.computeBoundingSphere();g.userData={triangles:indices.length/3,parts:groups};return g;
}
function makeMaterial(T){return new T.MeshStandardMaterial({vertexColors:true,roughness:.84,metalness:.025,name:'Bomb Tower 8 FAR / shared vertex colour'});}
function opts(o={}){return {shadows:o.shadows!==false,castShadow:o.shadows!==false&&(o.castShadow??true),receiveShadow:o.shadows!==false&&(o.receiveShadow??true)};}
function resources(T){
 let q=cache.get(T);
 if(!q){q=[build(T),makeMaterial(T)];cache.set(T,q);}
 return q;
}
function root(T,o,instanced){
 const g=new T.Group();g.name='Bomb Tower 8 FAR';g.userData={...bombTower8FarSpec,...o,representation:'far',batched:instanced};return g;
}
function drawable(m,o){m.name='Bomb Tower 8 FAR · static idle';m.castShadow=o.castShadow;m.receiveShadow=o.receiveShadow;return m;}
function matrix(T,p){
 if(p?.isMatrix4)return p;
 if(p?.matrix?.isMatrix4)return p.matrix;
 if(!p||![p.x??0,p.y??0,p.z??0,p.rotation??0].every(Number.isFinite))throw new TypeError('Expected Matrix4, {matrix}, or {x,y,z,rotation} (radians)');
 return new T.Matrix4().makeRotationY(p.rotation??0).setPosition(p.x??0,p.y??0,p.z??0);
}
export function createBombTower8Far(T,options={}){
 const o=opts(options),g=root(T,o,false);g.add(drawable(new T.Mesh(...resources(T)),o));return g;
}
export function instanceBombTower8Far(T,placements,options={}){
 if(!Array.isArray(placements))throw new TypeError('Expected an array of tile placements.');
 const o=opts(options),g=root(T,o,true);
 if(placements.length){
  const m=drawable(new T.InstancedMesh(...resources(T),placements.length),o);
  placements.forEach((x,i)=>m.setMatrixAt(i,matrix(T,x)));m.instanceMatrix.needsUpdate=true;m.computeBoundingBox();m.computeBoundingSphere();g.add(m);
 }
 return g;
}
export const batchBombTower8Far=instanceBombTower8Far;
export function removeBombTower8Far(g){g?.removeFromParent();g?.traverse(x=>{if(x.isInstancedMesh)x.dispose();});g?.clear();}

export default createBombTower8Far;
