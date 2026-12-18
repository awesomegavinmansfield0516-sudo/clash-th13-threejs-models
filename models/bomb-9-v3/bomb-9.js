// Cosmetic fantasy game prop. Generated mesh and materials only.
export const bomb9Spec=Object.freeze({id:'bomb-9',level:9,townHall:13,footprint:[1,1],front:'+Z',origin:[0,0,0]});
export function createBomb9(T,{detail=true}={}){
 const g=new T.Group();g.name='Bomb · Level 9';g.userData={...bomb9Spec};
 const ball=new T.Group();g.add(ball);
 const shade=(color,roughness=.64,metalness=.05,e=0)=>new T.MeshStandardMaterial({color,roughness,metalness,emissive:e?color:0,emissiveIntensity:e});
 const add=(n,geo,m,p=ball)=>{const o=new T.Mesh(geo,m);o.name=n;p.add(o);o.castShadow=true;o.receiveShadow=true;return o;};
 const basis=new T.Vector3(-.161,.290,.943).normalize(),right=new T.Vector3().crossVectors(new T.Vector3(0,1,0),basis).normalize(),up=new T.Vector3().crossVectors(basis,right);
 const point=(x,y,z)=>new T.Vector3().addScaledVector(right,x).addScaledVector(up,y).addScaledVector(basis,z);
 const normal=(x,y)=>point(x,y,Math.sqrt(Math.max(.023,1-x*x-y*y))).normalize();
 // Derive all 32 structural faces by clipping the 12 vertices of a regular icosahedron.
 // Oriented using the two highlighted neighboring hexagons and the pentagon below them.
 // These planes are the shell, not plates attached to a separate round hull.
 const phi=(1+Math.sqrt(5))/2,raw=[];
 for(const a of [-1,1])for(const b of [-phi,phi])raw.push([0,a,b],[a,b,0],[b,0,a]);
 const verts=raw.map(v=>new T.Vector3(...v).normalize());
 const isEdge=(a,b)=>Math.abs(a.dot(b)-1/Math.sqrt(5))<1e-6;
 const cut=(a,b)=>a.clone().lerp(b,1/3);
 const rawFaces=[];
 for(let i=0;i<verts.length;i++)for(let j=i+1;j<verts.length;j++)for(let k=j+1;k<verts.length;k++){
   const a=verts[i],b=verts[j],c=verts[k];
   if(!isEdge(a,b)||!isEdge(b,c)||!isEdge(c,a))continue;
   rawFaces.push({n:a.clone().add(b).add(c).normalize(),v:[cut(a,b),cut(b,a),cut(b,c),cut(c,b),cut(c,a),cut(a,c)]});
 }
 for(const a of verts)rawFaces.push({n:a.clone(),v:verts.filter(b=>isEdge(a,b)).map(b=>cut(a,b))});
 const rotation=new T.Quaternion(-.369859066,-.257799621,.717684586,-.530728238).normalize();
 const faceFields=[
   [new T.Vector3(-.934172359,-.356822090,0),'#b7a8a2','#8b8080'],
   [new T.Vector3(-.934172359,.356822090,0),'#a3968c','#797074'],
   [new T.Vector3(-.850650808,0,.525731112),'#716b70','#635b65']
 ];
 const rimTone=['#343950','#303750','#343b53','#292f47','#35394e','#2d334b','#39405b'];
 const faces=[],shellPos=[],shellCols=[];
 const housing=new T.Group();housing.name='32-face truncated icosahedron body';housing.userData.part='shell';ball.add(housing);
 const metal=new T.MeshStandardMaterial({roughness:.70,metalness:.06,vertexColors:true,emissive:'#484252',emissiveIntensity:.20});
 metal.onBeforeCompile=shader=>{
   shader.vertexShader='varying vec3 finishPos;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfinishPos=position;');
   shader.fragmentShader='varying vec3 finishPos;\n'+shader.fragmentShader.replace('#include <color_fragment>',
    '#include <color_fragment>\nvec3 q=finishPos*34.0;float grain=sin(q.x+q.z)*sin(q.y-q.x)*sin(q.z*.64+q.y);float fleck=sin(q.x*3.2+q.y)*sin(q.y*4.0-q.z)*sin(q.z*3.4+q.x);diffuseColor.rgb*=1.0+.061*grain+.022*fleck;');
 };
 for(let i=0;i<rawFaces.length;i++){
   const f=rawFaces[i],special=faceFields.find(p=>p[0].dot(f.n)>.9999);
   const d=f.n.clone().applyQuaternion(rotation);
   const ring=f.v.map(v=>v.clone().applyQuaternion(rotation).multiplyScalar(.374));
   const center=new T.Vector3();ring.forEach(v=>center.add(v));center.multiplyScalar(1/ring.length);
   const u=ring[0].clone().sub(center).normalize(),v=d.clone().cross(u);
   ring.sort((a,b)=>Math.atan2(a.clone().sub(center).dot(v),a.clone().sub(center).dot(u))-Math.atan2(b.clone().sub(center).dot(v),b.clone().sub(center).dot(u)));
   const floor=center.dot(d);faces.push({d,floor,ring});
   const t0=special ? '#393842' : '#282d41',t1=special?special[2]:'#35405d',t2=special?special[1]:rimTone[(i*7+Math.floor(i/3))%rimTone.length];
   const level=special ? .008 : .006, inner=special ? .758 : .861;
   const profileRings=[
     ring,
     ring.map(p=>center.clone().lerp(p,.972).addScaledVector(d,level*.07)),
     ring.map(p=>center.clone().lerp(p,.928).addScaledVector(d,level*.35)),
     ring.map(p=>center.clone().lerp(p,inner+.020).addScaledVector(d,level*.93)),
     ring.map(p=>center.clone().lerp(p,inner).addScaledVector(d,level))
   ];
   const c0=new T.Color(t0),c1=new T.Color(t1),c2=new T.Color(t2);
   const palette=[c0,c0.clone().lerp(c1,.16),c1,c1.clone().lerp(c2,.82),c2];
   const cuts=detail?[0,1,2,3,4]:[0,2,4],rings=cuts.map(k=>profileRings[k]),ramp=cuts.map(k=>palette[k]);
   const shine=new T.Vector3(-.326,.818,.475).normalize();
   const emit=(p,c,q)=>{
     const tint=c.clone().multiplyScalar(q*(special ? .955 : .84));if(!special){tint.r*=1.10;tint.b*=1.03;}
     shellPos.push(p.x,p.y,p.z);shellCols.push(tint.r,tint.g,tint.b);
   };
   for(let j=0;j<ring.length;j++){
     const k=(j+1)%ring.length;
     const w0=ring[j].clone().sub(center).normalize(),w1=ring[k].clone().sub(center).normalize();
     const q0=1+.115*w0.dot(shine),q1=1+.115*w1.dot(shine);
     for(let l=0;l<rings.length-1;l++){
       const [a,b,c,e]=[rings[l][j],rings[l][k],rings[l+1][k],rings[l+1][j]];
       emit(a,ramp[l],q0);emit(b,ramp[l],q1);emit(c,ramp[l+1],q1);
       emit(a,ramp[l],q0);emit(c,ramp[l+1],q1);emit(e,ramp[l+1],q0);
     }
     const faceRing=rings[rings.length-1];
     emit(faceRing[j],c2,q0);emit(faceRing[k],c2,q1);emit(center.clone().addScaledVector(d,level),c2,1);
   }

 }
 housing.userData.faces=faces.map(({d,ring})=>({normal:d.toArray(),perimeter:ring.map(p=>p.toArray())}));
 const shellGeo=new T.BufferGeometry();
 shellGeo.setAttribute('position',new T.Float32BufferAttribute(shellPos,3));shellGeo.setAttribute('color',new T.Float32BufferAttribute(shellCols,3));
 shellGeo.computeVertexNormals();add('Faceted body',shellGeo,metal,housing);
 const surface=(dir)=>Math.min(...faces.map(({d,floor})=>d.dot(dir)>0?floor/d.dot(dir):Infinity));
 const goldColors=['#ffd06a','#e9ab43','#b58a40','#d9a144','#c7a250'].map(c=>new T.Color(c).multiply(new T.Color().setRGB(1.12,1.15,.97)));
 const studPos=[],studCols=[],studFrames=[];
 const studCoords=[
  [-.620,.754,.081,.136,-.456],[-.959,-.250,.071,.160,.155],[-.150,-.923,.083,.139,-.115],
  [.724,-.739,.079,.160,.543],[.999,.252,.089,.167,.184],[.252,.939,.076,.140,.19],
  [-.346,.023,.095,.091,.259],[.659,-.279,.091,.110,.294],
 ];
 const square=(s,h)=>[[-s,h,-s],[s,h,-s],[s,h,s],[-s,h,s]];
 for(const [x,y,r,h,turn] of studCoords){
  const d=normal(x,y),q=new T.Group();q.position.copy(d.clone().multiplyScalar(surface(d)-.009));q.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d);q.rotateY(turn);
  studFrames.push({normal:d.toArray(),center:q.position.toArray()});
  const squareShift=(o)=>[o[0]+(h<.11?.020:-.004),o[1],o[2]+(h<.11?.014:0)];
  const verts=(scale,at,shift=false)=>square(r*scale,at).map(v=>shift?squareShift(v):v);
  const vert=[...verts(.64,-.012),...verts(.77,.013),...verts(.695,.025),...verts(.115,h-.007,true),...verts(.066,h,true)];
  const mid=new T.Vector3(0,.039,0),tri=(a,b,c,m)=>{
    const A=new T.Vector3(...vert[a]),B=new T.Vector3(...vert[b]),C=new T.Vector3(...vert[c]);
    if(B.clone().sub(A).cross(C.clone().sub(A)).dot(A.clone().add(B).add(C).multiplyScalar(1/3).sub(mid))<0)[b,c]=[c,b];
    const color=goldColors[m];
    for(const i of [a,b,c]){
      const [x,y,z]=vert[i],k=.92+.16*Math.exp(-((y-.024)**2)/.00022)+.16*(y/h)+.09*x/r;
      const p=new T.Vector3(x,y,z).applyQuaternion(q.quaternion).add(q.position);
      // Recess the hidden base ring into the adjacent planes across each footprint.
      // Its visible bevel and tip keep the reference silhouette.
      if(i<4){
        const axis=p.clone().normalize(),rho=surface(axis);
        p.copy(axis.multiplyScalar(Math.min(p.length(),rho-.010)));
      }
      studPos.push(p.x,p.y,p.z);studCols.push(color.r*k,color.g*k,color.b*k);
    }
  };
  for(let i=0;i<4;i++){
    const j=(i+1)%4;
    for(let ring=0;ring<4;ring++){
      const l=ring*4,u=l+4,m=ring===0?4:ring===1?(i%2===0?0:3):ring===3?0:i;
      tri(l+i,l+j,u+j,m);tri(l+i,u+j,u+i,m);
    }
  }
  tri(16,17,18,0);tri(16,18,19,0);
 }
 const studGeo=new T.BufferGeometry();
 studGeo.setAttribute('position',new T.Float32BufferAttribute(studPos,3));studGeo.setAttribute('color',new T.Float32BufferAttribute(studCols,3));
 studGeo.computeVertexNormals();
 const goldSkin=shade('#ffffff',.52,.13);goldSkin.vertexColors=true;
 add('Eight beveled golden cartoon studs',studGeo,goldSkin).userData.studFrames=studFrames;

 const cn=normal(.304,.66);const center=cn.clone().multiplyScalar(surface(cn)+.005);
 const round=(n,r,h,d,offset,m)=>{
  const prof=[[0,-h*.52],[r*.78,-h*.52],[r*.972,-h*.28],[r,h*.10],[r*.943,h*.39],[r*.80,h*.51],[0,h*.51]];
  const o=add(n,new T.LatheGeometry(prof.map(p=>new T.Vector2(...p)),detail?40:18),m);o.position.copy(center).addScaledVector(d,offset);
  o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d);return o;
 };
 const nd=cn;
 round('Soft blue-purple collar chamfer',.119,.039,nd,.009,shade('#43425a',.55,.14));
 round('Inset purple crown',.089,.016,nd,.026,shade('#333750',.60,.10));
 const base=center.clone().addScaledVector(nd,.036);
 const control=[base,base.clone().add(point(.027,.027,.020)),base.clone().add(point(.013,.065,.006)),base.clone().add(point(.050,.119,-.032)),base.clone().add(point(.069,.143,-.039))];
 const arc=new T.CatmullRomCurve3(control);
 add('Pale curved ornamental stroke',new T.TubeGeometry(arc,detail?23:12,.013,8,false),shade('#d5cec2',.77));
 const thread=control.map((v,i)=>v.clone().add(point(.008+Math.sin(i*1.8)*.002,-.002,.012)));
 add('Soft warm stripe on ornament',new T.TubeGeometry(new T.CatmullRomCurve3(thread),14,.004,5,false),shade('#8e877f',.78));
 const spark=center.clone().add(point(.087,.172,-.015));
 const coreMaterial=shade('#db9e1d',.83,0,.45);if(detail){coreMaterial.transparent=true;coreMaterial.opacity=.66;coreMaterial.depthWrite=false;}
 const glow=add('Small golden glint',new T.IcosahedronGeometry(detail?.019:.024,2),coreMaterial);
 glow.position.copy(spark).add(point(-.009,.000,-.012));glow.scale.set(.88,1.03,.69);glow.rotation.z=.43;glow.castShadow=false;glow.receiveShadow=false;
 if(detail){
  const flare=add('Soft outer edge of the golden glint',new T.SphereGeometry(.075,16,12),new T.ShaderMaterial({
   transparent:true,depthWrite:false,uniforms:{gold:{value:new T.Color('#e5aa1d')}},
   vertexShader:'varying vec3 no; varying vec3 dir;void main(){vec4 p=modelViewMatrix*vec4(position,1.);no=normalize(normalMatrix*normal);dir=normalize(-p.xyz);gl_Position=projectionMatrix*p;}',
   fragmentShader:'uniform vec3 gold;varying vec3 no; varying vec3 dir;void main(){vec3 n=normalize(no);float s=max(0.,dot(n,normalize(dir)));float q=sin(n.x*14.+n.z*7.)*sin(n.y*18.-n.z*5.);float a=smoothstep(0.,.96,pow(s,max(.64,1.53+q*.40)));vec3 c=gold*mix(1.3,.86,pow(s,2.));gl_FragColor=vec4(c,a*(.75+.065*q)); #include <colorspace_fragment>\n}'.replace('; #include',';\n#include')
  }));
  flare.position.copy(spark);flare.scale.set(.94,1.025,.82);flare.rotation.z=.34;flare.castShadow=false;flare.receiveShadow=false;
 }
 ball.updateMatrixWorld(true);
 const bb=new T.Box3().setFromObject(ball,true);
 ball.position.y=-bb.min.y;
 return g;
}
