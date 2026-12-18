// War Base Lab — raised Hidden Tesla 12, far-only sibling.
// Original procedural geometry; no runtime data, textures, animation, or game assets.
// Three namespace supplied by the caller. No dependency on the v1 module.
export const hiddenTesla12FarSpec=Object.freeze({id:'hidden-tesla-12-far',level:12,townHall:13,countAtTH13:5,footprint:Object.freeze([2,2]),origin:Object.freeze([0,0,0]),front:'+Z',frontYaw:0,height:3.595,states:Object.freeze(['raised']),pose:'revealed',unitsPerTile:1,farOnly:true});
const cache=new WeakMap();
const MATERIALS={
 slate:[.79,.03], steel:[.50,.11], gold:[.58,.12], ice:[.55,.045],
 lacquer:[.61,.04], cable:[.48,.055],
};
function geometry(T){
 const out=new Map(),Y=new T.Vector3(0,1,0),PI=Math.PI;
 const M=(p=null,x=0,y=0,z=0,rx=0,ry=0,rz=0,sx=1,sy=1,sz=1)=>{
   const n=new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),new T.Vector3(sx,sy,sz));return p?p.clone().multiply(n):n;
 };
 const seed=(n)=>{const a=Math.sin(n*44.89+97.133)*8029.455;return a-Math.floor(a);};
 const col=new T.Color();
 // The shoulder and middle shaft taper in the catalog. Keep the globe and
 // hatch size fixed; the Jacobian keeps the bevel lighting consistent.
 const smooth=(a,b,y)=>{const t=Math.min(1,Math.max(0,(y-a)/(b-a)));return t*t*(3-2*t);};
 const scaleAt=y=>1-.075*smooth(.42,1.15,y)+.075*smooth(2.28,2.66,y);
 function add(id,g,color,m=null,wear=.055){
   if(m)g.applyMatrix4(m);
   const h=g.index?g.toNonIndexed():g, pos=h.attributes.position.array, norm=h.attributes.normal.array, source=h.attributes.color?.array;
   let b=out.get(id);if(!b)out.set(id,b=[[],[],[]]);
   col.set(color);
   for(let i=0;i<pos.length;i+=3){
     const [x,y,z]=[pos[i],pos[i+1],pos[i+2]],s=scaleAt(y);
     const ds=(scaleAt(y+.0007)-scaleAt(y-.0007))/.0014;
     let nx=norm[i]/s,ny=(norm[i+1]-ds*(nx*x+norm[i+2]/s*z))/1.028,nz=norm[i+2]/s;
     const l=Math.hypot(nx,ny,nz)||1; nx/=l;ny/=l;nz/=l;
     const fleck=.71*Math.sin(x*17.69+y*9.29+z*13.11)+.29*Math.cos(x*59.7-y*39.21+z*36.8);
     const q=Math.max(0,1-y*4), ao=(id==='gold'?.055:.106)*q;
     const bounce=1+(.027*ny+.021*nz-.014*nx)+wear*fleck-ao;
     b[0].push(x*s,y*1.028,z*s);b[1].push(nx,ny,nz);
     b[2].push(col.r*(source?source[i]:1)*bounce,col.g*(source?source[i+1]:1)*bounce,col.b*(source?source[i+2]:1)*bounce);
   }
   if(h!==g)h.dispose();g.dispose();
 }
 const poly2=pts=>pts.map(p=>new T.Vector2(p[0],p[1]));
 const oct=(w,d,k)=>[[-w/2+k,-d/2],[w/2-k,-d/2],[w/2,-d/2+k],[w/2,d/2-k],[w/2-k,d/2],[-w/2+k,d/2],[-w/2,d/2-k],[-w/2,-d/2+k]];
 const map=(p,x=1,z=x,dx=0,dz=0)=>p.map(([a,b])=>[a*x+dx,b*z+dz]);
 function loft(id,rows,m=null,wear=.046,faces=null,caps=true,cut=null){
   const pos=[],rgb=[];const poly=rows[0][1];
   if(poly.reduce((a,[x,z],i)=>{const [u,v]=poly[(i+1)%poly.length];return a+x*v-z*u;},0)<0)rows=rows.map(([y,p,c])=>[y,p.slice().reverse(),c]);
   const put=(p,c,f=1)=>{pos.push(...p);const q=new T.Color(c).multiplyScalar(f);rgb.push(q.r,q.g,q.b);};
   for(let r=0;r<rows.length-1;r++){
     const [y,l,lc]=rows[r],[y1,u,uc]=rows[r+1];
     for(let i=0;i<l.length;i++){
       if(cut?.(r,i))continue;
       const j=(i+1)%l.length;
       const a=[l[i][0],y+(l[i][2]??0),l[i][1]],b=[u[i][0],y1+(u[i][2]??0),u[i][1]];
       const c=[l[j][0],y+(l[j][2]??0),l[j][1]],d=[u[j][0],y1+(u[j][2]??0),u[j][1]];
       const s=faces?.(i,r,l.length)??[.91,1.05,.97,.83,1,.87,.94,1.03][i%8];
       put(a,lc,s);put(b,uc,s);put(d,uc,s);put(a,lc,s);put(d,uc,s);put(c,lc,s);
     }
   }
   if(caps)for(const i of (caps==='top'?[rows.length-1]:[0,rows.length-1])){
     const [y,p,c]=rows[i];
     for(const t of T.ShapeUtils.triangulateShape(poly2(p),[])){
       const [a,b,d]=t.map(j=>p[j]),sg=(b[0]-a[0])*(d[1]-a[1])-(b[1]-a[1])*(d[0]-a[0]);
       if((i&&sg>0)||(!i&&sg<0))t.reverse();
       for(const j of t)put([p[j][0],y+(p[j][2]??0),p[j][1]],c,1);
     }
   }
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));g.computeVertexNormals();add(id,g,'#ffffff',m,wear);
 }
 function plate(id,c,pts,d,m=null,b=.012,wear=.055){
   const e=b>=.025?b:0;
   const h=d+2*(b-e);
   const g=new T.ExtrudeGeometry(new T.Shape(poly2(pts)),{depth:h,bevelEnabled:e>0,bevelSize:e,bevelThickness:e,bevelSegments:1,steps:1,curveSegments:3});
   g.translate(0,0,-h*.5);add(id,g,c,m,wear);
 }
 function coloredFacets(id,points,triangles,m,wear=.042){
   const p=[],col=[];
   for(const [a,b,c,color] of triangles){
     const q=new T.Color(color);
     for(const i of [a,b,c]){p.push(...points[i]);col.push(q.r,q.g,q.b);}
   }
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));
   g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.computeVertexNormals();
   add(id,g,'#ffffff',m,wear);
 }
 function tier(id,m,y,w,d,h,corner,base,top,bevel=.022){
   const p=oct(w,d,corner),r=map(p,.96);
   const bands=h>.27?[[y,r,base],[y+bevel,p,base],[y+h-bevel,p,top],[y+h,r,top]]:[[y,r,base],[y+h-bevel,p,base],[y+h,r,top]];
   loft(id,bands,m,.05,null,y===0?true:(y>.24?false:'top'));
 }
 function tube(id,c,pts,r,m=null,segments=8,sides=5){
   const curve=new T.CatmullRomCurve3(pts.map(q=>new T.Vector3(...q)),false,'centripetal');
   const g=new T.TubeGeometry(curve,segments,r,sides,false);
   const p=g.attributes.position,n=g.attributes.normal,colors=[];
   const v=new T.Vector3(.43,.74,.52).normalize();
   for(let i=0;i<=segments;i++){
     const t=i/segments, point=curve.getPointAt(t);
     const size=1+.082*Math.sin(PI*t)-.132*((t-.56)**2)*3.6+.048*Math.sin(t*PI*3.4);
     for(let j=0;j<=sides;j++){
       const ix=i*(sides+1)+j;
       p.setXYZ(ix,point.x+(p.getX(ix)-point.x)*size,point.y+(p.getY(ix)-point.y)*size,point.z+(p.getZ(ix)-point.z)*size);
       const highlight=Math.max(0,v.x*n.getX(ix)+v.y*n.getY(ix)+v.z*n.getZ(ix))**3;
       const q=.92+highlight*.41+.061*Math.cos(t*PI*4);
       colors.push(q*1.04,q,q*1.03);
     }
   }
   g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
   add(id,g,c,m,.032);return curve;
 }
 const az=PI/2;
 // The open trapezoidal plinth is the reveal housing, not a separate game marker.
 tier('slate',null,0,1.370,1.368,.059,.130,'#28343a','#3b4a54',.017);

 const innerToe=oct(1.033,1.037,.141);
 loft('slate',[[.104,map(innerToe,.91),'#18242b'],[.280,innerToe,'#32414b']],null,.03,null,false);
 tier('steel',null,.046,1.245,1.243,.108,.152,'#27353b','#465367',.018);
 for(const x of [-.566,.566]){
   const rail=[[-.052,-.722],[.050,-.719],[.062,-.645],[.058,.665],[.047,.721],[-.048,.726],[-.068,.674],[-.069,-.660]];
   const m=M(null,x,0,0,0,x<0?.007:-.004,0);
   loft('steel',[[.051,map(rail,.86,.95),'#26323c'],[.083,rail,'#3a4754'],[.119,map(rail,.897,.979),'#596e86']],m,.052,null,'top');
 }
 for(const dir of [-1,1]){
   // Two opposite covers pivot outward. At catalog angle one reads as the blue rail,
   // the other as a brown-gray tilted panel. Each is physically present.
   const side=M(null,dir*.795,dir>0?.146:.170,dir>0?.005:.086,0,dir>0?0:PI+.035,0);
   const deck=M(side,0,dir>0?-.008:.185,0,0,0,dir>0?.29:.840);
   const p=[[-.141,-.815],[.087,-.868],[.210,-.784],[.194,.765],[.102,.859],[-.121,.852],[-.189,.744],[-.175,-.719]];
   loft('slate',[[.005,map(p,.95,.97),'#222d39'],[.059,p,'#33292d'],[.094,p,'#45393c'],[.125,map(p,.93,.97),dir>0?'#5c5d70':'#493a41']],deck,.044,
      (i,j)=>i===4||i===5?1.20:i===1?.73:1.0);
   const r=[[-.061,-.801],[.036,-.818],[.063,-.744],[.059,.744],[.033,.815],[-.074,.779]];
   loft('steel',[[.075,r,'#29374c'],[.125,map(r,.98,.968),'#607b9e'],[.151,map(r,.90,.955),dir>0?'#8ca4c6':'#6c7893']],M(deck,-.095,0,0),.048);
   if(dir<0){
      const s=[[-.093,-.729],[.085,-.752],[.159,-.682],[.149,.695],[.075,.768],[-.083,.741]];
      loft('slate',[[.121,map(s,1),'#392d32'],[.161,map(s,.969),'#52434a']],deck,.060,null,'top');
   }

 }
 // Four cast gold sockets and blue-gray ribs under the power head.
 for(let k=0;k<4;k++){
   const q=M(null,0,0,0,0,k*az,0),foot=M(q,.431,0,.434);
   const outline=oct(.482+.011*(k%2),.500-.006*k,.062+.007*(k%2)).map(([x,z],i)=>[x+(seed(k*219+i)-.5)*.026,z+(seed(k*339+i)-.5)*.024]);
   const shifts=(f,dz=0)=>map(outline,f,f,0,dz);
   loft('slate',[[.021,shifts(.992),'#27303a'],[.140,shifts(1.025),'#3d4a5c']],foot,.067,null,false);
   const goldRows=[[.086,shifts(.98),'#87631f'],[.174,shifts(1.045),'#9f7626'],[.335,shifts(.934),'#bb8c2b'],[.414,shifts(.803,-.037),'#f3c849'],[.437,shifts(.73,-.036),'#ffdb68']];
   loft('gold',goldRows.filter((_,i)=>i!==3),foot,.059,null,'top',(r,i)=>r===1&&(i===2||i===4));
   for(const i of [2,4]){
     // A genuinely recessed toe socket cut out of the beveled gold face.
     // The slim inset is visible from either of the two outward directions.
     const j=(i+1)%8,l=goldRows[1],u=goldRows[2];
     const pt=(x,v,deep=0)=>{
       const jx=(x+1)*.5;
       const X=T.MathUtils.lerp(T.MathUtils.lerp(l[1][i][0],l[1][j][0],jx),T.MathUtils.lerp(u[1][i][0],u[1][j][0],jx),v);
       const Z=T.MathUtils.lerp(T.MathUtils.lerp(l[1][i][1],l[1][j][1],jx),T.MathUtils.lerp(u[1][i][1],u[1][j][1],jx),v);
       return [X-(i===2?deep:0),T.MathUtils.lerp(l[0],u[0],v),Z-(i===4?deep:0)];
     };
     const outer=[[-1,0],[1,0],[1,1],[-1,1]],hole=[[-.598,.079],[.621,.044],[.572,.736],[.315,.889],[-.553,.804]];
     const meshPts=[...outer,...hole].map(([x,y])=>pt(x,y));
     const frame=T.ShapeUtils.triangulateShape(poly2(outer),[poly2(hole)]).map(t=>[t[2],t[1],t[0],i===4?'#b0872b':'#a67c29']);
     coloredFacets('gold',meshPts,frame,foot,.048);
     const inset=hole.map(([x,y])=>pt(x,y,-.00065));
     coloredFacets('slate',inset,[[0,2,1,'#375857'],[0,3,2,'#659b8e'],[0,4,3,'#6da999']],foot,.020);
   }
   const pillar=M(foot,-.041,0,-.039,0,-.04*k,0);
   const p=[[-.143,-.144],[.133,-.137],[.151,.118],[.106,.151],[-.124,.135]];
   loft('steel',[
      [0.434,map(p,0.98),'#313d4b'],[.748,map(p,1.0),'#525c77'],
      [1.377,map(p,.82),'#4b5367'],[1.934,map(p,1.04),'#344048'],
    ],pillar,.051,null,false);
 }
 // Dark tower supports, narrow upper armor skirts, and shadow below the crown.
 const baseCore=oct(.680,.688,.137);
 loft('slate',[[.252,map(baseCore,.985),'#263141'],[1.232,baseCore,'#3a4856']],null,.042,null,false);
 tier('slate',null,1.163,.915,.918,.452,.177,'#222d39','#354650',.040);
 for(let k=0;k<4;k++){
   const p=M(null,0,0,0,0,k*az,0);
   const armor=[[-.365,.087],[-.213,.172],[.278,.169],[.404,.053],[.347,-.098],[.137,-.204],[-.166,-.190],[-.331,-.129]];
   plate('slate',k%2?'#293b42':'#293e48',armor,.132,M(p,0,1.635,.540,-.19,0,k%2?.018:-.021),.023);
   const path=[[-.387,.440,.471],[-.401,.653,.496],[-.389,.868,.509],[-.292,1.023,.562],[-.088,1.101,.610],[.139,1.198,.586],[.353,1.331,.554],[.467,1.470,.490],[.495,1.577,.466]];
   tube('cable','#393039',path,.075,p,4,3);
   const join=M(p,.383,0,.439,0,.07,0);
   tube('cable','#302733',[[.068,.437,.10],[.105,.855,.105],[.106,1.206,.088],[.043,1.518,.057]],.065,join,k%2===0?3:2,3);
   const up=M(p,-.286,0,.597,0,.06,-.033);
   tube('cable','#302832',[[0,1.424,0],[.036,1.508,.023],[.048,1.654,.024],[.025,1.812,-.031],[-.014,1.881,-.117]],.105,up,3,3);
   const g=M(up,.018,1.460,.039,-.27,0,-.12);
   const collar=Array.from({length:5},(_,i)=>[Math.cos(i*2*PI/5)*.148,Math.sin(i*2*PI/5)*.141]);
   loft('lacquer',[[-.071,collar,'#713f71'],[.066,map(collar,.92),'#825281']],g,.022,null,false);
   const mouth=[[-.127,-.074],[.116,-.091],[.085,.102],[-.078,.098]];
   plate('lacquer','#683a67',mouth,.061,M(p,-.302,1.832,.623,-.22,.045,.014),.008);
   const corner=M(p,0,0,0,0,PI/4,0);
   const skirt=[[-.127,1.739,.666],[.133,1.744,.664],[-.098,1.540,.695],[.091,1.551,.707],
   [.016,1.406,.660],[.004,1.584,.769],[-.002,1.746,.741]];
   coloredFacets('slate',skirt,[[0,2,5,'#354855'],[2,4,5,'#324450'],[4,3,5,'#263a46'],[5,3,1,'#273943'],[1,6,5,'#314352'],[5,6,0,'#4c5f66'],[6,1,0,'#53626b']],corner,.067);

 }
 // Level 12-specific scalloped gold shoulder crown. The low point is at each corner.
 const outerRim=oct(1.303,1.307,.216).map(([x,z],i)=>[x+(seed(5+i)-.5)*.020,z+(seed(70+i)-.5)*.025]);
 const rim=outerRim;
 const shape=(f,drop,k)=>map(rim,f).map(([x,z],j)=>{const isTip=Math.abs(x)>.43&&Math.abs(z)>.43;return [x,z,(isTip?drop:0)+k*(seed(18+j)-.5)];});
 loft('gold',[[1.790,shape(.764,-.105,.026),'#8b651e'],[1.888,shape(.986,-.124,.031),'#af802a'],[2.020,shape(1.027,-.034,.027),'#e8bb3c'],[2.066,shape(.987,-.020,.016),'#ffdf63']],null,.038);
 const bed=oct(1.163,1.165,.201);
 loft('slate',[[2.067,map(bed,0.982),'#345766'],[2.108,map(bed,0.979),'#627e8d']],null,.039,null,'top');
 for(let k=0;k<4;k++){
   const ray=M(null,0,0,0,0,k*az+PI/4,0);
   const kx=k===0?.012:(seed(k+55)-.5)*.035;
   const tooth=[[-.216,2.018,.718],[.198,2.022,.728],[-.155,1.881,.807],[.148,1.861,.813],[kx,1.607+(k===0?0:.079),.837],[kx-.018,1.903,.869],[kx-.016,2.067,.749],[kx,1.838,.630]].map(([x,y,z])=>k===0?[x,y,z]:[x*.94,y+.021,.685+(z-.685)*.68]);
   coloredFacets('gold',tooth,[[0,2,5,'#f4c550'],[2,4,5,'#d4a842'],[4,3,5,'#a37b28'],[5,3,1,'#af842b'],[1,6,5,'#eebf4d'],[0,5,6,'#ffdf6b'],[0,6,1,'#f9d061'],[2,0,7,'#ad852d'],[7,4,2,'#987022'],[7,3,4,'#8c6b21'],[3,7,1,'#966c25']],ray);
   const panel=[[-.259,.470],[-.194,.273],[-.112,.223],[.127,.220],[.205,.325],[.243,.513],[.186,.597],[-.137,.608],[-.232,.558]];
   const pa=(a,b=1)=>map(panel,a,b,0,.432*(1-b));
   const wedge=(pts,n)=>pts.map(([x,z],i)=>[x,z,n*(.54-z)+x*.039+.013*Math.cos(i+k)]);
   const rampTop=k===1?'#cae9f7':k===0?'#b6d6fa':'#88addc';
   const rampEdge=k===1?'#93c8eb':k===0?'#84b0e0':'#6b93cc';
   loft('ice',[[2.091,wedge(pa(.99),.24),'#365c8e'],[2.154,wedge(pa(1),.53),rampEdge],[2.216,wedge(pa(.854,.865),.65),rampTop]],ray,.042,null,'top');
   const bridge=M(null,0,2.151,0,0,k*az,0);
   if(k===0||k===1){
     const bar=[[-.035,-.163],[.034,-.163],[.040,.118],[.027,.166],[-.027,.173],[-.042,.126]];
     const bp=M(bridge,0,.086,.405,.307,0,.017);

     loft('ice',[[.009,map(bar,1.05),'#31505f'],[.041,map(bar,.82,.956),'#70aca9'],[.057,map(bar,.72,.922),'#ceefe4']],bp,.023,null,'top');
   }
 }
 // Low faceted collar, then a dark-separated metallic neck below the globe.
 const neck=M(null,.005,0,-.005,0,PI/8+.11,0);
 const seat=(r)=>oct(r,r,r*.158);
 loft('steel',[[2.144,seat(.608),'#293e51'],[2.326,seat(.581),'#31485e']],neck,.054);
 loft('ice',[[2.247,seat(.588),'#495f8a'],[2.293,seat(.646),'#7ba3cf'],[2.322,seat(.625),'#bdd9ed'],[2.372,seat(.533),'#a9c9dd']],neck,.045,null,'top');
 loft('gold',[[2.369,seat(.486),'#806327'],[2.405,seat(.545),'#b08a31'],[2.437,seat(.479),'#cda044']],neck,.052);
 loft('slate',[[2.439,seat(.460),'#363934'],[2.539,seat(.584),'#414c58']],neck,.035);
 // Gold mounts visible at globe/neck junction. No simulated lightning.
 for(const k of [0,2]){
   const m=M(null,0,0,0,0,k*az+.67,0);
   const p=[[-.104,2.474,.280],[.103,2.473,.281],[.082,2.581,.290],[-.064,2.600,.291],[.002,2.539,.311]];
   coloredFacets('gold',p,[[0,1,4,'#96732b'],[1,2,4,'#a6802f'],[2,3,4,'#a58231'],[3,0,4,'#886a26']],m,.027);
 }
 // A truncated icosahedral globe: six-sided silver faces and five-sided
 // gold sockets, retaining the v1 orb contour at far scale.
 const center=new T.Vector3(-.016,2.978,-.019), hull=new T.IcosahedronGeometry(1,0);
 const attr=hull.attributes.position, vertices=[], ix=[], keys=new Map();
 for(let j=0;j<attr.count;j++){
   const v=new T.Vector3().fromBufferAttribute(attr,j).normalize(), key=[v.x,v.y,v.z].map(z=>z.toFixed(5)).join('/');
   let i=keys.get(key);if(i===undefined){i=vertices.length;keys.set(key,i);vertices.push(v);}
   ix.push(i);
 }
 hull.dispose();
 // Place a neighboring pair of sockets high and low on the visible face.
 // The globe remains a true three-dimensional polyhedron.
 const aV=vertices[0], bV=vertices.slice(1).reduce((a,b)=>aV.dot(b)>aV.dot(a)?b:a);
 const rUp=aV.clone().sub(bV).normalize(), rDepth=aV.clone().add(bV).normalize();
 const origBasis=new T.Matrix4().makeBasis(new T.Vector3().crossVectors(rUp,rDepth),rUp,rDepth).invert();
 const headAz=.666,headPitch=.575;
 const headDepth=new T.Vector3(Math.sin(headAz)*Math.cos(headPitch),Math.sin(headPitch),Math.cos(headAz)*Math.cos(headPitch));
 const headRight=new T.Vector3(Math.cos(headAz),0,-Math.sin(headAz));
 const headUp=new T.Vector3().crossVectors(headDepth,headRight);
 const depth=headDepth.clone().addScaledVector(headRight,.088).addScaledVector(headUp,.014).normalize();
 const up=headUp.clone().addScaledVector(headRight,-.086);up.addScaledVector(depth,-up.dot(depth)).normalize();
 const orient=new T.Matrix4().makeBasis(new T.Vector3().crossVectors(up,depth),up,depth).multiply(origBasis);
 const nodes=vertices.map(p=>p.clone().applyMatrix4(orient));
 const edges=nodes.map(()=>new Set());
 const thirds=(a,b)=>nodes[a].clone().lerp(nodes[b],.347);
 const faceEdge=[], faceCenters=[];
 for(let j=0;j<ix.length;j+=3){
   const [a,b,c]=ix.slice(j,j+3);
   for(const [u,v] of [[a,b],[b,c],[a,c]]){edges[u].add(v);edges[v].add(u);}
   faceEdge.push([thirds(a,b),thirds(b,a),thirds(b,c),thirds(c,b),thirds(c,a),thirds(a,c)]);
 }
 for(let j=0;j<nodes.length;j++){
   const n=nodes[j], p=new T.Vector3().crossVectors(n,Math.abs(n.y)>.9?new T.Vector3(0,0,1):Y).normalize();
   const q=new T.Vector3().crossVectors(n,p).normalize();
   const neighbors=[...edges[j]].map(k=>thirds(j,k));
   neighbors.sort((a,b)=>Math.atan2(a.dot(q),a.dot(p))-Math.atan2(b.dot(q),b.dot(p)));
   faceEdge.push(neighbors);
 }
 const rad=.544;
 function sameDirection(a,b,c,n){return b.clone().sub(a).cross(c.clone().sub(a)).dot(n)>0;}
 function patch(p,i){
    const mid=new T.Vector3();p.forEach(v=>mid.add(v));mid.multiplyScalar(1/p.length);
    const n=mid.clone().normalize();
    if(!sameDirection(p[0],p[1],p[2],n))p.reverse();
    const top=mid.clone().multiplyScalar(rad).add(center),I=new T.Vector3(.54,.56,.73).normalize();
    const faceLight=Math.max(0,n.dot(I)), mottle=seed(512+i);
    const warm=Math.max(0,n.dot(headDepth)+.36*n.dot(headRight)+.09*n.dot(headUp));
    const base=new T.Color().setRGB(.237,.327,.446).lerp(new T.Color().setRGB(.668,.723,.724),faceLight**1.18);
    base.multiplyScalar(.89+mottle*.197);
    const polish=Math.pow(Math.min(1,warm),4)*.123+.081*smooth(.71,.97,n.dot(headDepth));
    base.r=Math.min(1,base.r+polish);base.g=Math.min(1,base.g+polish*.77);base.b=Math.min(1,base.b+polish*.50);
    if(n.y<-.112){base.multiplyScalar(1+(n.y+.112)*.286);base.g*=1.017;base.b*=1.06;}
    if(n.x<-.13&&n.z>.19)base.b*=1.09;
    if(n.y>.24&&n.z>.19&&n.x<.45)base.multiplyScalar(1.034);
    const pos=[],rgb=[];
    const put=(x,c)=>{pos.push(x.x,x.y,x.z);rgb.push(c.r,c.g,c.b);};
    const rim=p.map(v=>v.clone().multiplyScalar(rad).add(center));
    const inner=rim;
    for(let j=1;j<inner.length-1;j++){
      const mild=(point)=>base.clone().multiplyScalar(1+((point.y-top.y)*.20+(point.x-top.x)*.057)*.55);
      put(inner[0],mild(inner[0]));put(inner[j],mild(inner[j]));put(inner[j+1],mild(inner[j+1]));
    }
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));g.computeVertexNormals();add('steel',g,'#ffffff',null,.027);
    faceCenters.push({center:top,n,arity:p.length,i});
 }
 faceEdge.forEach(patch);
 for(const p of faceCenters.filter(x=>x.arity===5)){
   const n=p.n, o=p.center;
   const side=new T.Vector3().crossVectors(Math.abs(n.y)>.9?new T.Vector3(1,0,0):Y,n).normalize();
   const tangent=new T.Vector3().crossVectors(side,n).normalize();
   const m=new T.Matrix4().makeBasis(side,n,tangent).setPosition(o);
   m.multiply(M(null,0,0,0,0,(seed(p.i*3)-.5)*1.48,0));
   const r=.109+(seed(p.i)-.5)*.021, scl=1+(seed(900+p.i)-.5)*.28;
   const pts=(a)=>Array.from({length:5},(_,j)=>[a*Math.sin(j*2*PI/5)*scl,a*Math.cos(j*2*PI/5)]);
   const rearTip=n.y>.42&&n.dot(headDepth)<.37;
   const face=rearTip?.41:.56;
   loft('gold',[
    [-.012,pts(r*1.12),'#805a24'],
    ...(n.y>0.43?[[.027,pts(r*1.05),'#bf8f30']]:[]),
    [rearTip?.119:.106,pts(r*face),'#ffd96c'],
   ],m,.035,(i,j)=>[1.12,.94,.82,1.05,.98][i],'top');
 }
 // Position and normal seams remain intact; index only identical vertex attributes.
 const p=[],n=[],c=[],surface=[],packedIndices=[],packedKeys=new Map();
 for(const [style,[ps,ns,cs]] of out){
  const [roughness,metalness]=MATERIALS[style];
  for(let i=0;i<ps.length;i+=3){
   const v=[...ps.slice(i,i+3).map(Math.fround),...ns.slice(i,i+3).map(Math.fround),
     ...cs.slice(i,i+3).map(x=>Math.max(0,Math.min(65535,Math.round(65535*x/1.5))))];
   const key=[...v.map((x,j)=>j<6?Math.round(x*(j<3?1e6:1e5)):x),style].join(',');
   let j=packedKeys.get(key);
   if(j===undefined){
    j=p.length/3;packedKeys.set(key,j);
    p.push(...v.slice(0,3));n.push(...v.slice(3,6));c.push(...v.slice(6,9));
    surface.push(Math.round(roughness*65535),Math.round(metalness*65535));
   }
   packedIndices.push(j);
  }
 }
 const g=new T.BufferGeometry();g.name='Hidden Tesla 12 Far';
 g.setAttribute('position',new T.Float32BufferAttribute(p,3));
 g.setAttribute('normal',new T.Float32BufferAttribute(n,3));
 g.setAttribute('color',new T.Uint16BufferAttribute(c,3,true));
 g.setAttribute('teslaSurface',new T.Uint16BufferAttribute(surface,2,true));
 g.setIndex(packedIndices);g.computeBoundingBox();g.computeBoundingSphere();
 return g;
}

function shared(T){
 if(!cache.has(T)){
  const mat=new T.MeshStandardMaterial({name:'Hidden Tesla 12 Far / vertex palette',roughness:1,metalness:1,vertexColors:true});
  // Use Three's standard BRDF, directionals, ambient, shadows and color handling.
  // The two normalized vertex channels retain the original six surface responses
  // on a single material; never blend style channels across a material border.
  mat.onBeforeCompile=shader=>{
   shader.vertexShader=shader.vertexShader
     .replace('#include <common>','#include <common>\nattribute vec2 teslaSurface;\nvarying vec2 vTeslaSurface;')
     .replace('#include <color_vertex>','#include <color_vertex>\nvColor.rgb *= 1.5;')
     .replace('#include <begin_vertex>','#include <begin_vertex>\nvTeslaSurface=teslaSurface;');
   shader.fragmentShader=shader.fragmentShader
     .replace('#include <common>','#include <common>\nvarying vec2 vTeslaSurface;')
     .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor *= vTeslaSurface.x;')
     .replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nmetalnessFactor *= vTeslaSurface.y;');
  };
  mat.customProgramCacheKey=()=> 'wbl-hidden-tesla-12-far-v1-surface2-linear16';
  cache.set(T,{geometry:geometry(T),mat});
 }
 return cache.get(T);
}
function group(T,batched,options){
 const requested=options.state??options.mode;
 if(requested!==undefined&&!['raised','revealed','normal'].includes(requested))
  throw new RangeError('Hidden Tesla 12 Far only provides the raised state.');
 const group=new T.Group();
 group.name='Hidden Tesla · Level 12 far'+(batched?' instances':'');
 group.userData={...hiddenTesla12FarSpec,state:'raised',detail:false,batched};
 return group;
}
function tag(mesh,options){
 mesh.name='Hidden Tesla 12 Far / merged';
 mesh.castShadow=options.castShadow??true;mesh.receiveShadow=options.receiveShadow??true;
 return mesh;
}
export function createHiddenTesla12Far(T,options={}){
 const g=group(T,false,options),m=shared(T);
 g.add(tag(new T.Mesh(m.geometry,m.mat),options));
 return g;
}
export function instanceHiddenTesla12Far(T,matrices,options={}){
 const g=group(T,true,options);
 if(!matrices.length)return g;
 const m=shared(T),o=tag(new T.InstancedMesh(m.geometry,m.mat,matrices.length),options);
 matrices.forEach((matrix,i)=>o.setMatrixAt(i,matrix));
 o.instanceMatrix.needsUpdate=true;o.computeBoundingBox();o.computeBoundingSphere();g.add(o);
 return g;
}
export function batchHiddenTesla12Far(T,placements,options={}){
 return instanceHiddenTesla12Far(T,placements.map(v=>v.matrix??v),options);
}
export function removeHiddenTesla12Far(g){
 g.removeFromParent();g.traverse(o=>{if(o.isInstancedMesh)o.dispose();});g.clear();
}
