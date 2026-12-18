// Original procedural static game prop. No assets, maps, effects or per-frame updates.
export const hiddenTesla12Spec=Object.freeze({id:'hidden-tesla-12',level:12,townHall:13,countAtTH13:5,footprint:Object.freeze([2,2]),origin:Object.freeze([0,0,0]),front:'+Z',frontYaw:0,height:3.595,states:Object.freeze(['raised']),pose:'revealed'});
const cache=new WeakMap();
const MATERIALS={
 slate:[.79,.03], steel:[.50,.11], gold:[.58,.12], ice:[.55,.045],
 lacquer:[.61,.04], cable:[.48,.055],
};
function geometry(T,full){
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
   if(caps)for(const i of [0,rows.length-1]){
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
   const e=(full||b>=.025)?b:0;
   const h=d+2*(b-e);
   const g=new T.ExtrudeGeometry(new T.Shape(poly2(pts)),{depth:h,bevelEnabled:e>0,bevelSize:e,bevelThickness:e,bevelSegments:1,steps:1,curveSegments:3});
   g.translate(0,0,-h*.5);add(id,g,c,m,wear);
 }
 // A rib is front + two beveled edge strips. The back would be inside the pier.
 function ridge(id,c,points,m,depth=.014){
   const p=[],pts=points.map(([x,y])=>[x,y,depth]), inset=points.map(([x,y])=>[x*.90,y*.80,0]);
   const face=(a,b,c)=>p.push(...a,...b,...c);
   face(pts[0],pts[1],pts[2]);face(pts[0],pts[2],pts[3]);
   for(const i of [0,2,3]){const j=(i+1)%4;face(pts[i],inset[i],inset[j]);face(pts[i],inset[j],pts[j]);}
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.computeVertexNormals();add(id,g,c,m,.064);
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
   const bands=full||h>.27?[[y,r,base],[y+bevel,p,base],[y+h-bevel,p,top],[y+h,r,top]]:[[y,r,base],[y+h-bevel,p,base],[y+h,r,top]];
   loft(id,bands,m,.05);
 }
 function cyl(id,c,rt,rb,h,m=null,n=full?12:8){
   const g=new T.CylinderGeometry(rt,rb,h,n,1,false);add(id,g,c,m,.035);
 }
 function tube(id,c,pts,r,m=null,segments=full?15:8,sides=full?8:5){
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
 tier('steel',null,.038,1.256,1.245,.091,.139,'#203036','#34444d',.021);
 tier('slate',null,.103,1.033,1.037,.200,.141,'#18242b','#32414b',.031);
 tier('steel',null,.095,1.163,1.164,.053,.152,'#27353b','#465367',.013);
 for(const x of [-.566,.566]){
   const rail=[[-.052,-.722],[.050,-.719],[.062,-.645],[.058,.665],[.047,.721],[-.048,.726],[-.068,.674],[-.069,-.660]];
   const m=M(null,x,0,0,0,x<0?.007:-.004,0);
   loft('steel',[[.051,map(rail,.86,.95),'#26323c'],[.083,rail,'#3a4754'],[.119,map(rail,.897,.979),'#596e86']],m,.052);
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
      loft('slate',[[.121,map(s,.979),'#392d32'],[.139,map(s,1),'#504047'],[.161,map(s,.969),'#52434a']],deck,.075);
   }
   if(full){
    for(const z of [-.60,.62]){
      const h=M(side,-.116,.028,z,PI/2,0,0);
      cyl('steel','#566574',.082,.085,.148,h,8);
      cyl('steel','#34414b',.041,.046,.159,h,7);
    }
   }
 }
 // Four cast gold sockets and blue-gray ribs under the power head.
 for(let k=0;k<4;k++){
   const q=M(null,0,0,0,0,k*az,0),foot=M(q,.431,0,.434);
   const outline=oct(.482+.011*(k%2),.500-.006*k,.062+.007*(k%2)).map(([x,z],i)=>[x+(seed(k*219+i)-.5)*.026,z+(seed(k*339+i)-.5)*.024]);
   const shifts=(f,dz=0)=>map(outline,f,f,0,dz);
   loft('slate',[[.021,shifts(.992),'#27303a'],[.066,shifts(1.055),'#364553'],[.157,shifts(1.028),'#455467']],foot,.067);
   for(const j of (full?[0,1]:[0])){
     const fx=M(foot,j?-.030:-.131,.060,.215,0,-.018,.08+.10*j);
     const ns=[[-.037,-.040],[.046,-.040],[.044,.022],[.002,.040],[-.033,.026]];
     plate('slate',j?'#303e4e':'#2d3946',ns,.125,fx,.009,.054);
   }
   const goldRows=[[.086,shifts(.98),'#87631f'],[.174,shifts(1.045),'#9f7626'],[.335,shifts(.934),'#bb8c2b'],[.414,shifts(.803,-.037),'#f3c849'],[.437,shifts(.73,-.036),'#ffdb68']];
   loft('gold',goldRows,foot,.059,null,true,(r,i)=>r===1&&(i===2||i===4));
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
     const points=[...hole.map(([x,y])=>pt(x,y)),...hole.map(([x,y])=>pt(x*.91,y*.88+.018,.054))];
     const sides=[];
     for(let t=0;t<hole.length;t++){
       const j=(t+1)%hole.length,e=t+hole.length,f=j+hole.length;
       const c=['#31424a','#405055','#4a5550','#526667','#2b3d43'][t];
       sides.push([t,j,e,c],[j,f,e,c]);
     }
     sides.push([5,7,6,'#284348'],[5,8,7,'#2d4546'],[5,9,8,'#244045']);
     coloredFacets('slate',points,sides,foot,.034);
     const glint=[pt(-.46,.14,.044),pt(.44,.12,.043),pt(.42,.69,.043),pt(-.44,.68,.043),pt(-.025,.48,.018)];
     coloredFacets('cable',glint,[[0,4,1,'#4d857b'],[0,3,4,'#689e92'],[1,4,2,'#84c7b4'],[2,4,3,'#a4ddc5']],foot,.034);
   }
   const pillar=M(foot,-.041,0,-.039,0,-.04*k,0);
   loft('steel',[
      [.401,oct(.286,.303,.046),'#313d4b'],[.487,oct(.337,.320,.032),'#3d4759'],
      [.748,oct(.313,.291,.050),'#525c77'],[1.127,oct(.274,.265,.048),'#687186'],
      [1.377,oct(.242,.237,.045),'#44495d'],[1.614,oct(.285,.273,.047),'#3a4652'],
      [1.934,oct(.304,.298,.057),'#344048'],
    ],pillar,.073,null,false);
   const strips=full?[.542,.627,.732,.836,.950,1.048,1.183,1.303]:[.684,.916,1.144];
   for(let j=0;j<strips.length;j++){
     const y=strips[j]+.024*(seed(k*28+j)-.5),w=.212-.008*j+.024*(seed(j+k)-.5);
     const cuts=[[-w*.48,-.018],[w*.50,-.011],[w*.43,.020],[-w*.33,.030]];
     for(let i=0;i<2;i++)ridge('steel',j%3===0?'#7788a4':'#596880',cuts,M(M(pillar,0,0,0,0,i*az,0),.006*(k-1),y,.148-i*.013,-.07,0,(seed(j+k*7)-.5)*.14));
   }
 }
 // Dark tower supports, narrow upper armor skirts, and shadow below the crown.
 tier('slate',null,.252,.686,.690,.98,.134,'#252b37','#394757',.050);
 tier('slate',null,1.163,.915,.918,.452,.177,'#222d39','#354650',.040);
 for(let k=0;k<4;k++){
   const p=M(null,0,0,0,0,k*az,0);
   const armor=[[-.365,.087],[-.213,.172],[.278,.169],[.404,.053],[.347,-.098],[.137,-.204],[-.166,-.190],[-.331,-.129]];
   plate('slate',k%2?'#293b42':'#293e48',armor,.132,M(p,0,1.635,.540,-.19,0,k%2?.018:-.021),.023);
   const path=[[-.387,.440,.471],[-.401,.653,.496],[-.389,.868,.509],[-.292,1.023,.562],[-.088,1.101,.610],[.139,1.198,.586],[.353,1.331,.554],[.467,1.470,.490],[.495,1.577,.466]];
   tube('cable','#393039',path,.075,p,full?12:7,full?7:5);
   const joins=M(p,.383,0,.439,0,.07,0);
   tube('cable','#2d2731',[[.064,.437,.100],[.087,.659,.109],[.111,.906,.098],[.110,1.206,.092],[.086,1.385,.075],[.037,1.528,.057]],.065,joins,full?7:4,full?6:4);
   const up=M(p,-.286,0,.597,0,.06,-.033);
   tube('cable','#302832',[[0,1.424,0],[.036,1.508,.023],[.048,1.654,.024],[.025,1.812,-.031],[-.014,1.881,-.117]],.105,up,full?9:5,full?8:5);
   const g=M(up,.018,1.460,.039,-.27,0,-.12);
   cyl('lacquer','#653467',.136,.149,.131,g,full?10:6);
   cyl('lacquer','#824e83',.155,.143,.046,M(g,0,-.049,0),full?10:6);
   const mouth=[[-.127,-.074],[.116,-.091],[.124,.054],[.075,.102],[-.023,.118],[-.111,.058]];
   plate('lacquer','#663960',mouth,.068,M(p,-.302,1.842,.625,-.22,.045,.014),.013);
   const m2=M(up,.024,1.793,.000,-.425,0,.077);
   cyl('lacquer','#693a6b',.119,.141,.068,m2,full?9:6);
   if(full&&k%2===0)cyl('lacquer','#925987',.128,.121,.027,M(m2,0,-.040,0),8);
   const corner=M(p,0,0,0,0,PI/4,0);
   // Recessed dark blue guide between the curved tubes; no texture at this scale.
   const guide=M(corner,-.071,0,.554,0,0,.042);
   const strip=[[-.067,.429],[.074,.429],[.085,.630],[.059,1.225],[.028,1.305],[-.063,1.286],[-.081,1.088],[-.082,.603]];
   plate('steel',k%2===0?'#526078':'#46566c',strip,.069,guide,.016,.081);
   const ribs=full?[.573,.665,.789,.900,1.017,1.132]:[.691,.945];
   for(let j=0;j<ribs.length;j++){
    const v=[[-.061,-.019],[.063,-.014],[.054,.021],[-.053,.017]];
    ridge('steel',j%2?'#717f98':'#646f89',v,M(guide,(seed(k*56+j)-.5)*.011,ribs[j],.041,.018,0,-.085+(seed(j+32)-.5)*.17),.010);
   }
   const skirt=[[-.127,1.739,.666],[.133,1.744,.664],[-.098,1.540,.695],[.091,1.551,.707],
   [.016,1.406,.660],[.004,1.584,.769],[-.002,1.746,.741]];
   coloredFacets('slate',skirt,[[0,2,5,'#354855'],[2,4,5,'#324450'],[4,3,5,'#263a46'],[5,3,1,'#273943'],[1,6,5,'#314352'],[5,6,0,'#4c5f66'],[6,1,0,'#53626b']],corner,.067);
   if(full)ridge('steel','#778898',[[-.035,-.022],[.037,-.021],[.030,.025],[-.031,.022]],M(p,.071,1.279,.556,0,0,.02),.006);
 }
 // Level 12-specific scalloped gold shoulder crown. The low point is at each corner.
 const outerRim=oct(1.303,1.307,.216).map(([x,z],i)=>[x+(seed(5+i)-.5)*.020,z+(seed(70+i)-.5)*.025]);
 const rim=full?outerRim.flatMap(([x,z],i)=>{
   const [tx,tz]=outerRim[(i+1)%outerRim.length], f=.38+.18*seed(i+61), indent=(i%3===2?.984:.996);
   return [[x,z],[(x+(tx-x)*f)*indent,(z+(tz-z)*f)*indent]];
 }):outerRim;
 const shape=(f,drop,k)=>map(rim,f).map(([x,z],j)=>{const isTip=Math.abs(x)>.43&&Math.abs(z)>.43;return [x,z,(isTip?drop:0)+k*(seed(18+j)-.5)];});
 loft('gold',[[1.790,shape(.764,-.105,.026),'#8b651e'],[1.888,shape(.986,-.124,.031),'#af802a'],[2.020,shape(1.027,-.034,.027),'#e8bb3c'],[2.066,shape(.987,-.020,.016),'#ffdf63']],null,.038);
 const bed=oct(1.163,1.165,.201);
 loft('slate',[[2.060,map(bed,.988),'#345766'],[2.090,bed,'#54808d'],[2.108,map(bed,.981),'#627e8d']],null,.043);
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
   loft('ice',[[2.091,wedge(pa(.99),.24),'#365c8e'],[2.121,wedge(pa(1),.45),'#5688bf'],[2.183,wedge(pa(.936,.94),.58),rampEdge],[2.216,wedge(pa(.854,.865),.65),rampTop]],ray,.059);
   if(full){
     const rail=[[-.111,-.015],[.096,-.013],[.073,.014],[-.084,.011]];
     ridge('ice',k===0?'#c5dffe':k===1?'#d5f0fb':'#9bb8da',rail,M(ray,.018,2.269,.493,-PI/2+.48,0,.073),.005);
   }
   const bridge=M(null,0,2.151,0,0,k*az,0);
   tier('steel',bridge,0,.122,.910,.049,.023,'#263640','#385765',.009);
   if(k===0||k===1){
     const bar=[[-.035,-.163],[.034,-.163],[.040,.118],[.027,.166],[-.027,.173],[-.042,.126]];
     const bp=M(bridge,0,.086,.405,.307,0,.017);
     loft('steel',[[0,map(bar,1.098,1.013),'#24434d'],[.022,bar,'#507d8c'],[.035,map(bar,.90,.992),'#80aab2']],bp,.031);
     loft('ice',[[.029,map(bar,.72,.923),'#67afb0'],[.043,map(bar,.81,.956),'#a4d9cd'],[.057,map(bar,.72,.922),'#ceefe4']],bp,.027);
   }
 }
 // Low faceted collar, then a dark-separated metallic neck below the globe.
 const neck=M(null,.005,0,-.005,0,PI/8+.11,0);
 const seat=(y,r)=>oct(r,r,r*.158);
 loft('steel',[[2.144,seat(0,.608),'#293e51'],[2.218,seat(0,.665),'#537a93'],[2.326,seat(0,.581),'#31485e']],neck,.054);
 loft('ice',[[2.247,seat(0,.588),'#495f8a'],[2.293,seat(0,.646),'#7ba3cf'],[2.322,seat(0,.625),'#bdd9ed'],[2.372,seat(0,.533),'#a9c9dd']],neck,.045);
 loft('gold',[[2.369,seat(0,.486),'#806327'],[2.405,seat(0,.545),'#b08a31'],[2.437,seat(0,.479),'#cda044']],neck,.052);
 loft('slate',[[2.439,seat(0,.460),'#363934'],[2.501,seat(0,.497),'#454341'],[2.539,seat(0,.584),'#414c58']],neck,.035);
 // Gold mounts visible at globe/neck junction. No simulated lightning.
 for(const k of [0,2]){
   const m=M(null,0,0,0,0,k*az+.67,0);
   plate('gold','#a8812e',[[-.107,-.043],[.104,-.043],[.091,.071],[-.064,.084]],.071,M(m,0,2.512,.270,.13,0,.09),.012,.032);
 }
 // A truncated icosahedral globe: six-sided silvery faces and five-sided
 // sockets. Tiny independent bevels make the hand-polished facets catch light.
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
    const bevelAmount=full&&n.y>-.16?.072:.0;
    const inner=rim.map(v=>v.clone().lerp(top,bevelAmount).addScaledVector(n,full&&n.y>-.16?.006:0));
    const edge=base.clone().multiplyScalar(i%4===1?1.13:.894);
    if(full&&n.y>-.16)for(let i=0;i<rim.length;i++){
      const t=(i+1)%rim.length;
      put(rim[i],edge);put(rim[t],edge);put(inner[t],base);
      put(rim[i],edge);put(inner[t],base);put(inner[i],base);
    }
    for(let j=1;j<inner.length-1;j++){
      const mild=(point)=>base.clone().multiplyScalar(1+((point.y-top.y)*.20+(point.x-top.x)*.057)*(full?1:.55));
      put(inner[0],mild(inner[0]));put(inner[j],mild(inner[j]));put(inner[j+1],mild(inner[j+1]));
    }
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));g.computeVertexNormals();add('steel',g,'#ffffff',null,full?.044:.027);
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
   const tip=rearTip?.57:.72, face=rearTip?.41:.56;
   loft('gold',[
    [-.012,pts(r*1.12),'#805a24'],[.027,pts(r*1.05),'#bf8f30'],
    ...(full?[[rearTip?.107:.093,pts(r*tip),'#f2bf48']]:[]),[rearTip?.119:.106,pts(r*face),'#ffd96c'],
   ],m,.044,(i,j)=>[1.12,.94,.82,1.05,.98][i],true);
 }
 if(full){
   // Scattered small bevel chips on the larger shoulder and foot surfaces.
   for(let k=0;k<4;k++){
     const p=M(null,0,0,0,0,k*az,0);
     const fleck=[[-.047,-.007],[.017,-.012],[.045,.000],[.023,.007],[-.028,.010]];
     const r=M(p,0,0,0,0,PI/4,0);
     if(k===0){
       ridge('gold','#e8bd53',fleck.slice(0,4),M(r,-.082,1.898,.827,.290,0,-.230),.004);
       ridge('gold','#9c7525',fleck.slice(0,4),M(r,.073,1.842,.818,-.286,0,.220),.003);
     }
     const oxide=[[-.035,-.012],[.027,-.006],[.034,.010],[-.022,.017]];
     ridge('steel','#68788c',oxide,M(p,.382,.550,.580,-.05,0,-.08),.005);
     plate('gold','#9f752c',fleck,.006,M(p,.391,.221,.662,-.09,0,-.36),.002);
     plate('steel','#97a0a8',fleck,.005,M(p,-.312,.866,.554,.02,0,.3),.002);
   }
 }
 return [...out].map(([id,[p,n,c]])=>{
   const pos=[],nor=[],rgb=[],ix=[],map=new Map();
   for(let i=0;i<p.length;i+=3){
     const vals=[p,n,c].flatMap(a=>[a[i],a[i+1],a[i+2]].map(Math.fround));
     const key=vals.map((v,j)=>Math.round(v*(j<3?1e6:1e5))).join(',');
     let k=map.get(key);
     if(k===undefined){k=pos.length/3;map.set(key,k);pos.push(...vals.slice(0,3));nor.push(...vals.slice(3,6));rgb.push(...vals.slice(6));}
     ix.push(k);
   }
   const g=new T.BufferGeometry();g.name='Hidden Tesla 12 / '+id;
   g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));g.setIndex(ix);g.computeBoundingBox();g.computeBoundingSphere();
   return [id,g];
 });
}
function state(T,detail){
 let c=cache.get(T);if(!c){c={models:new Map(),mats:new Map()};cache.set(T,c);}
 if(!c.models.has(detail)){
  c.models.set(detail,geometry(T,detail).map(([id,g])=>{
   if(!c.mats.has(id)){
    const [roughness,metalness]=MATERIALS[id];
    c.mats.set(id,new T.MeshStandardMaterial({name:'Hidden Tesla 12 / '+id,roughness,metalness,vertexColors:true}));
   }
   return [id,g,c.mats.get(id)];
  }));
 }
 return c.models.get(detail);
}
function group(detail,batched=false){
 const g={...hiddenTesla12Spec,state:'raised',detail:!!detail,batched};return g;
}
function tag(mesh,id){mesh.name='Hidden Tesla 12 / '+id;mesh.castShadow=true;mesh.receiveShadow=true;return mesh;}
function requireRaised(requested){
 if(requested!==undefined&&requested!=='raised'&&requested!=='revealed'&&requested!=='normal')throw new RangeError('Hidden Tesla 12 v1 provides only the raised state.');
}
export function createHiddenTesla12(T,{detail=true,state:requested,mode}={}){
 requireRaised(requested??mode);
 const g=new T.Group();g.name='Hidden Tesla · Level 12 (raised)';g.userData=group(detail);
 for(const [id,geo,mat] of state(T,!!detail))g.add(tag(new T.Mesh(geo,mat),id));
 return g;
}
export function instanceHiddenTesla12(T,matrices,{detail=true,state:requested,mode}={}){
 requireRaised(requested??mode);
 const g=new T.Group();g.name='Hidden Tesla · Level 12 (raised instances)';g.userData=group(detail,true);
 if(!matrices.length)return g;
 for(const [id,geo,mat] of state(T,!!detail)){
   const m=tag(new T.InstancedMesh(geo,mat,matrices.length),id);
   matrices.forEach((v,i)=>m.setMatrixAt(i,v));m.instanceMatrix.needsUpdate=true;m.computeBoundingSphere();g.add(m);
 }
 return g;
}
export function batchHiddenTesla12(T,placements,options={}){
 return instanceHiddenTesla12(T,placements.map(v=>v.matrix??v),options);
}
export function removeHiddenTesla12(g){
 g.removeFromParent();g.traverse(o=>{if(o.isInstancedMesh)o.dispose();});g.clear();
}
