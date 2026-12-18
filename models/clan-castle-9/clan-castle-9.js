// Original procedural geometry; no sprites, meshes or artwork imported.
// Caller supplies its three.js namespace so the module slots into existing renderers.
export const clanCastle9Spec=Object.freeze({id:'clan-castle-9', townHall:13, level:9, footprint:[3,3], origin:[0,0,0], front:'+Z', height:2.571, states:['empty','treasury']});
export function createClanCastle9(T, {detail=true,treasury=false}={}) {
  const g=new T.Group();g.name='Clan Castle • L9';g.userData={...clanCastle9Spec};
  const material=new T.MeshStandardMaterial({vertexColors:true,roughness:.79,metalness:.025});
  const roofMaterial=material.clone();roofMaterial.roughness=.61;
  const iceMaterial=new T.MeshPhysicalMaterial({vertexColors:true,roughness:.41,metalness:.015,clearcoat:.42,clearcoatRoughness:.31,emissive:0x008FC8,emissiveIntensity:.67});
  function paintedSurface(m, amount, surface='stone'){
    // Original 3D grain, not sampled from the reference. Small-scale texture is
    // spatially anchored to the castle, so it stays fixed as the camera orbits.
    m.onBeforeCompile=shader=>{
      shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vStoneLocal;\nattribute vec3 aCastlePaint;')
        .replace('#include <begin_vertex>','#include <begin_vertex>\nvStoneLocal = aCastlePaint;');
      shader.fragmentShader=shader.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 vStoneLocal;
float ccHash(vec3 a) { return fract(sin(dot(a,vec3(127.1,311.7,74.7)))*43758.5453); }
float ccPaint(vec3 p) {
  vec3 a=floor(p), f=fract(p);f=f*f*(3.0-2.0*f);
  return mix(mix(mix(ccHash(a),ccHash(a+vec3(1,0,0)),f.x),mix(ccHash(a+vec3(0,1,0)),ccHash(a+vec3(1,1,0)),f.x),f.y),
      mix(mix(ccHash(a+vec3(0,0,1)),ccHash(a+vec3(1,0,1)),f.x),mix(ccHash(a+vec3(0,1,1)),ccHash(a+vec3(1,1,1)),f.x),f.y),f.z);
}`).replace('#include <color_fragment>',`#include <color_fragment>
float ccBrush=0.58*(ccPaint(vStoneLocal*vec3(10.0,5.0,7.0))-0.5)+0.27*(ccPaint(vStoneLocal*34.0)-0.5)+0.15*(ccPaint(vStoneLocal*108.0)-0.5);
diffuseColor.rgb*=1.0+ccBrush*${amount.toFixed(2)};
${surface==='roof' ? 'vec3 ccRoof=vStoneLocal;ccRoof.x+=0.060*sin(ccRoof.z*7.0)+0.044*sin(ccRoof.z*16.0);diffuseColor.rgb*=0.76+0.41*ccPaint(ccRoof*vec3(14.0,1.0,2.6))+0.12*ccPaint(ccRoof*vec3(27.0,0.55,4.7)); float ccEdge=max(abs(vStoneLocal.x),abs(vStoneLocal.z)); diffuseColor.rgb*=1.0-0.40*smoothstep(0.69,0.97,ccEdge);' : surface==='stone' ? 'float ccFace=max(abs(vStoneLocal.x),abs(vStoneLocal.z));float ccCorner=min(abs(vStoneLocal.x),abs(vStoneLocal.z));float ccCap=exp(-pow((vStoneLocal.y-1.68)*9.0,2.0));float ccHeel=exp(-vStoneLocal.y*14.0);diffuseColor.rgb*=1.0-0.16*ccCap*smoothstep(0.62,1.13,ccCorner)-0.11*ccHeel*smoothstep(0.90,1.40,ccFace);' : ''}`);
    };
    m.customProgramCacheKey=()=>`CC9 paint ${amount} ${surface}`;
  }
  paintedSurface(material,.54);paintedSurface(iceMaterial,.18,'ice');paintedSurface(roofMaterial,.20,'roof');
  const dark='#263033', lit='#42454F', purple='#815075', bluegray='#7683AD', slate='#45475D';
  const cut=(w,d,c)=>[[-w/2+c,-d/2],[w/2-c,-d/2],[w/2,-d/2+c],[w/2,d/2-c],[w/2-c,d/2],[-w/2+c,d/2],[-w/2,d/2-c],[-w/2,-d/2+c]];
  function surf(name, verts, faces, parent=g, mat=material) {
    const positions=[],colors=[];
    for(const {ids,col,shade=1} of faces){
      const base=new T.Color(col).multiplyScalar(shade);
      for(let i=1;i<ids.length-1;i++)for(const j of [ids[0],ids[i],ids[i+1]]) {
        positions.push(...verts[j]);colors.push(base.r,base.g,base.b);
      }
    }
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));
    geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.computeVertexNormals();
    const m=new T.Mesh(geo,mat);m.name=name;m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;
  }
  function prism(name, layers, cols, parent=g, x=0,z=0, mat=material, closeTop=true){
    const verts=layers.flatMap(l=>l.p.map(([u,v])=>[u+x,l.y,v+z]));
    const n=layers[0].p.length, f=[];
    for(let k=0;k<layers.length-1;k++)for(let i=0;i<n;i++){
      const j=(i+1)%n;
      f.push({ids:[k*n+i,(k+1)*n+i,(k+1)*n+j,k*n+j],col:cols[k],shade:[.92,1.04,.84,.91,1,.92,.88,1.06][i%8]});
    }
    for(const [layer,upper] of [[0,false],[layers.length-1,true]]){
      if(upper&&!closeTop)continue;
      const contour=layers[layer].p.map(([u,v])=>new T.Vector2(u,v));
      for(const ids of T.ShapeUtils.triangulateShape(contour,[])){
        const [a,b,c]=ids.map(i=>contour[i]);
        const sign=(b.x-a.x)*(c.y-a.y)-(c.x-a.x)*(b.y-a.y);
        if((upper&&sign>0)||(!upper&&sign<0))ids.reverse();
        f.push({ids:ids.map(i=>layer*n+i),col:upper?cols.at(-1):cols[0],shade:upper?1:.76});
      }
    }
    return surf(name,verts,f,parent,mat);
  }
  const row=(w,d,c,y)=>({p:cut(w,d,c),y});
  function box(name,w,h,d,x,y,z,c,col,parent=g){
    const b=Math.min(c,h*.21);
    return prism(name,[row(w-2*b,d-2*b,c,y-h/2),row(w,d,c,y-h/2+b),row(w,d,c,y+h/2-b),row(w-2*b,d-2*b,c,y+h/2)],[col,col,col,col],parent,x,z);
  }
  function profile(name,pts,z,d,col,parent,bevel=0,opening=null) {
    const loop=points=>points.map(([x,y])=>new T.Vector2(x,y));
    const shape=new T.Shape(loop(pts));
    if(opening)shape.holes.push(new T.Path(loop(opening).reverse()));
    const geom=new T.ExtrudeGeometry(shape,{steps:1,depth:d,bevelEnabled:bevel>0,bevelSegments:1,bevelThickness:bevel,bevelSize:bevel,curveSegments:2});
    const rgb=new T.Color(col), cc=[];for(let j=0;j<geom.attributes.position.count;j++)cc.push(rgb.r,rgb.g,rgb.b);
    geom.setAttribute('color',new T.Float32BufferAttribute(cc,3));
    const m=new T.Mesh(geom,material);m.name=name;m.position.z=z;m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;
  }
  // Compact core; bottom is almost hidden by the feet. No board under the castle.
  prism('Stepped charcoal lower core',[row(2.04,2.04,.23,.025),row(2.15,2.15,.17,.20),row(2.10,2.10,.13,1.48),row(2.14,2.14,.125,1.84)],
    ['#303638','#333542','#3A3947','#4C4A60']);
  // Four walls with slate side panels, narrow metal seams and paired decorative gold locks.
  for(let side=0;side<4;side++){
    const p=new T.Group();p.name='Slate facade '+(side+1);p.rotation.y=side*Math.PI/2;g.add(p);
    const wallz=1.04;
    box('Dark base sill',1.76,.11,.16,0,.245,wallz+.025,.032,'#2C3236',p);
    box('Sill bevel catches light',1.63,.04,.131,0,.261,wallz+.091,.010,side===1?'#58535E':'#454A5D',p);
    // Two irregular recessed slate inserts. The visible lock spans their mullion.
    for(let i=0;i<2;i++){
      const x=(i-.5)*.779, lean=i===0?.052:-.027;
      const col=side===1?['#6B6878','#5F596A'][i]:['#536891','#515F89'][i];
      const outline=[[x-.363,.233],[x+.348,.270],[x+.328+lean,1.484],[x+.251,1.568],[x-.299,1.572],[x-.368+lean,1.438]];
      const inset=[[x-.239,.346],[x+.223,.380],[x+.209+lean,1.309],[x+.146,1.391],[x-.177,1.423],[x-.246+lean,1.287]];
      const inner=inset.map(([u,v])=>[x+(u-x)*1.13,.885+(v-.885)*1.047]);
      profile('Open raised frame around inset slate',outline,wallz-.056,.137,i===0?'#353647':'#42404F',p,.013,inner);
      profile('Periwinkle slate panel',inset,wallz+.031,.042,col,p,.017);
      if(detail){
        profile('Narrow burnished slate edge',[[x-.251,.415],[x-.230,.447],[x-.209+lean,1.318],[x-.229+lean,1.366]],wallz+.075,.008,i===0?'#7484AD':'#666E8D',p,.002);
        profile('Subtle slate relief facet',[[x+.226,.403],[x+.224+lean,1.243],[x+.169+lean,1.345],[x+.069,.489]],wallz+.073,.004,side===1?'#697086':'#586C8B',p,.002);
      }
    }
    const seam=side===1?-.012:.004;
    profile('Thick polygonal central mullion',[[seam-.103,.265],[seam+.093,.259],[seam+.110,1.493],[seam-.077,1.557]],wallz+.078,.059,'#3B3B48',p,.016);
    box('Black upper opening seam',1.70,.083,.125,0,1.518,1.054,.015,'#282B38',p);
    box('Stone header beam',1.74,.15,.145,0,1.633,1.054,.024,'#55596F',p);
    for(const sideX of [-1,1]){
      const x=sideX*.756;
      profile('Outer jamb cast relief',[[x-.046,.276],[x+.046,.285],[x+.054,1.448],[x+.021,1.560],[x-.049,1.493]],1.111,.032,
        side===1?'#55515F':'#494B64',p,.009);
    }
    if(detail){
      for(const [x,y,c] of [[-.743,1.51,'#313943'],[.528,1.548,'#7A768D'],[.706,1.482,'#2D3942'],[-.444,1.59,'#686985']]){
        profile('Irregular weathered header edge',[[x-.064,y-.036],[x+.018,y-.013],[x+.059,y+.051],[x-.030,y+.059]],1.13,.006,c,p,.003);
      }
    }
    if(side===0||side===1){
      const lock=new T.Group();lock.rotation.set(side===1?-.15:.05,side===1?.08:-.14,side===1?.18:-.19);lock.scale.set(.92,.73,1);lock.position.set(side===1?.143:-.034,side===1?.825:.851,1.183);p.add(lock);
      profile('Shadow behind lock',[[-.29,-.119],[.238,-.128],[.287,.081],[-.249,.12]],0,.019,'#39352C',lock,.008);
      profile('Left triangular gold flange',[[-.324,-.098],[-.260,.094],[-.099,.094],[-.097,-.104]],.033,.093,side===1?'#C58D28':'#8C6320',lock,.013);
      profile('Right triangular gold flange',[[.104,-.098],[.102,.084],[.260,.119],[.326,-.082]],.035,.080,side===1?'#E4AD3A':'#A77D29',lock,.012);
      profile('Large central beveled gold hasp',[[-.096,-.152],[.068,-.147],[.123,.033],[.105,.151],[-.082,.192],[-.127,.036]],.112,.096,side===1?'#DDA23D':'#9F7327',lock,.019);
      profile('High gold shoulder',[[-.115,.066],[.112,.076],[.103,.147],[-.080,.184]],.207,.010,side===1?'#FFF0AE':'#C49A50',lock,.011);
      profile('Dark keyhole',[[-.028,-.069],[.021,-.068],[.009,-.011],[.028,.016],[.015,.044],[-.015,.045],[-.028,.016],[-.009,-.011]],.227,.005,'#3E301E',lock,.002);
    }
    // Yellow coping is segmented and wrapped around the blue courtyard.
    for(let i=0;i<3;i++){
      const x=-.604+.604*i;
      box('Coping dark bed joint',.598,.198,.227,x,1.841,1.074,.026,'#524836',p);
      const gold=['#D59B37','#E5AD38','#C68F2E'][i];
      prism('Beveled gold coping ingot',[
        row(.551,.175,.023,1.810),row(.583,.204,.027,1.857),
        row(.583,.203,.029,1.969),row(.555,.170,.018,2.011)
      ],['#9E6927',gold,'#F7C453','#E6A632'],p,x,1.110);
      box('Thin inner dark edging',.598,.068,.044,x,1.961,.941,.009,'#27404B',p);
    }
  }
  // Top is a blue inset with scored wide diagonal-looking boards, not a glass roof.
  const deck=new T.Group();deck.name='Inset blue roof deck';g.add(deck);
  deck.position.y=-.065;
  box('Recessed blue square backing',1.94,.095,1.94,0,1.852,0,.04,'#234552',deck);
  const cyan=['#3C8FAA','#277E9C','#388AA5','#3384A1','#2F7B98'];
  for(let j=0;j<3;j++){
    const x=-.633+j*.633;
    box('Cyan planked roof',.614,.069,1.86,x,1.925,0,.016,cyan[j],deck);
    const vv=[[x-.302,1.962,-.908],[x+.300,1.962,-.906],[x+.298,1.963,-.23],[x+.297,1.965,.91],[x-.3,1.965,.91],[x-.111,1.964,.037],[x+.060,1.962,-.451]];
    const ff=[[0,6,1],[1,6,2],[2,6,5],[2,5,3],[3,5,4],[4,5,0],[0,5,6]];
    surf('Broad blue roof facets',vv,ff.map((ids,i)=>({ids,col:cyan[j],shade:[.91,1.045,1.10,.94,1.06,.96,1.08][(i+j)%7]})),deck,roofMaterial);
    if(j<2){
      box('Scored dark seam between deck boards',.027,.011,1.82,x+.311,1.977,0,.003,'#0C2B3A',deck);
      box('Narrow aqua inner lip',.015,.009,1.83,x+.330,1.984,0,.001,'#7AB9DD',deck);
    }
  }
  if(detail){
    const scoring=[
      [[-.922,-.28],[-.764,-.263],[-.690,-.239],[-.672,-.213]],
      [[-.287,.26],[-.185,.279],[-.072,.282],[.003,.302]],
      [[.328,.355],[.462,.378],[.528,.409]],
      [[.555,.711],[.645,.717],[.700,.741]],
      [[.678,-.301],[.743,-.306],[.842,-.268]]
    ];
    for(const path of scoring){
      const positions=path.flatMap(([x,z],i)=>[[x,1.971,z],[x,1.972,z+.014*(1-i/path.length)]]);
      const sides=path.slice(1).map((_,i)=>({ids:[i*2,i*2+1,(i+1)*2+1,(i+1)*2],col:'#215569'}));
      surf('Short tapered split in a roof board',positions,sides,deck);
    }
  }
  const wellFaces=[
    {ids:[0,4,5,1],col:'#1D4556'},{ids:[1,5,6,2],col:'#294F65'},
    {ids:[2,6,7,3],col:'#1F3B51'},{ids:[3,7,4,0],col:'#315971'}
  ];
  surf('Recessed deck well wall',[
    [-.914,1.855,-.925],[.914,1.855,-.925],[.914,1.855,.925],[-.914,1.855,.925],
    [-.963,1.993,-.970],[.963,1.993,-.970],[.963,1.993,.970],[-.963,1.993,.970]
  ],wellFaces,g,roofMaterial);
  const frontShoulder=(x,z)=>x===1&&z===1?.862:.824;
  const capFaces=['#2B303D','#222C35','#293942','#605B75'];
  for(const xx of [-1,1])for(const zz of [-1,1]) {
    const p=new T.Group();p.name='Ice-capped corner pier';p.position.set(xx*1.035,0,zz*1.035);
    p.rotation.y=(xx===1&&zz===1)?0:(xx===1&&zz===-1)?Math.PI/2:(xx===-1&&zz===-1)?Math.PI:-Math.PI/2;g.add(p);
    const r=(w,c,y)=>row(w,w,c,y);
    // Three-dimensional stone buttress rises toward the upper stem.
    prism('Broad splayed black buttress',[r(.767,.123,.022),r(.779,.124,.131),r(.687,.117,.380),r(.582,.092,.829)],['#1C232A','#20262A','#2B343A','#45485B'],p);
    prism('Plum collar',[r(.589,.101,.814),r(.571,.101,.837),r(.543,.096,.928)],['#4D304E',purple,'#703B64'],p);
    prism('Blue slate upright',[r(.536,.097,.907),r(.529,.096,.964),r(.546,.105,1.47),r(.530,.105,1.60)],[bluegray,xx===1&&zz===1?'#6479AA':xx===1?'#6E76A7':'#6876AE','#929FCA','#A1AADE'],p);
    // Two small sloping stone claws seen around the outside edges.
    for(const [x,z,a] of [[.392,.058,Math.PI*.48],[.056,.392,.045],[-.155,.221,-.43],[.221,-.155,Math.PI*.65]]){
      const b=new T.Group();b.position.set(x,0,z);b.rotation.y=a;p.add(b);
      const boot=(w,d,c,y,slant)=>({p:cut(w,d,c).map(([u,v])=>[u+.04*slant,v-slant]),y});
      prism('Sloping stone claw',[boot(.243,.247,.039,.023,-.010),boot(.259,.270,.033,.077,-.015),
        boot(.237,.257,.039,.150,-.003),boot(.204,.231,.029,.321,.017),boot(.154,.193,.025,.502,.059)],['#2D2D3D','#3E3C4F','#4A4D61','#65637B','#706D84'],b);
      const recessed=surf('Sloped inset boot facet',[
        [-.060,.176,.137],[.061,.169,.135],[.067,.319,.105],[.033,.397,.092],[-.056,.372,.091],[-.076,.293,.123]
      ],[{ids:[0,1,2,3,4,5],col:'#263636'}],b);
      recessed.position.z+=.003;
      surf('Edge of inset boot facet',[
        [-.075,.292,.131],[-.061,.298,.129],[-.051,.369,.103],[-.066,.375,.101],
        [.062,.312,.113],[.027,.380,.105]
      ],[{ids:[0,1,2,3],col:'#5D6978'},{ids:[2,4,5],col:'#356068'}],b);
    }
    const uplift=xx===1&&zz===1?.024:0;
    prism('Black top guard with thick slate edge',[r(.547,.116,1.49+uplift),r(.763,.123,1.562+uplift),r(frontShoulder(xx,zz),.131,1.921),r(.772,.132,2.086)],
      capFaces,p);
    // Very narrow turquoise edge between the worn cap and the dark vertical shield.
    const contact=[
      [[.353,.112],[.345,.208],[.261,.304],[.153,.348]],
      [[.155,.355],[.051,.361],[-.123,.355]],
    ];
    for(const line of contact){
      const vv=line.flatMap(([x,z],i)=>[[x,1.963+(i%2)*.009,z],[x,1.992-(i%2)*.004,z]]);
      for(let i=0;i<line.length-1;i++)surf('Worn teal edge segment',vv,[{ids:[i*2,i*2+1,i*2+3,i*2+2],col:'#41626C'},{ids:[i*2+2,i*2+3,i*2+1,i*2],col:'#41626C'}],p);
    }
    // Symmetric kite in corner-local coordinates: outer tip toward the cap's
    // vertex, shallow shoulders, blunter inner lip hanging over the roof.
    const diagonal=(u,v)=>[(u+v)*Math.SQRT1_2,(v-u)*Math.SQRT1_2];
    const crest=[[-.341,-.110],[-.208,-.292],[.226,-.271],[.345,-.085],[.249,.103],[.013,.345],[-.256,.129]].map(q=>diagonal(...q));
    const frontCorner=xx===1&&zz===1;
    const sideCorner=xx!==zz;
    const topIce=frontCorner?2.169:sideCorner?2.209:2.258;
    const orientIce=(x,z)=>[x,(sideCorner?z*.94:z)];
    const iceShape=crest.map(([x,z])=>orientIce(x,z));
    const slope=(x,z)=>sideCorner?-(x+z)*.12:frontCorner?(x+z)*.13:0;
    const iceBase=prism('Ice-blue inset bevel',[
      {p:iceShape.map(([x,z])=>[x*.96-.058,z*.96-.058]),y:2.048},
      {p:iceShape.map(([x,z])=>[x*1.069-.060,z*1.069-.060]),y:topIce-.085},
      {p:iceShape.map(([x,z])=>[x*1.031-.059,z*1.031-.059]),y:topIce-.041},
      {p:iceShape.map(([x,z])=>[x*.98-.058,z*.98-.058]),y:topIce}
    ],['#4086C4','#66BFF4','#7ADBF6','#A9EDFF'],p,0,0,iceMaterial,false);
    const ipv=iceBase.geometry.attributes.position;
    for(let i=0;i<ipv.count;i++){
      const y=ipv.getY(i);
      const strength=Math.min(1,Math.max(0,(y-2.048)/(topIce-2.048)));
      ipv.setY(i,y+strength*slope(ipv.getX(i)+.058,ipv.getZ(i)+.058));
    }
    iceBase.geometry.computeVertexNormals();
    // Two mitered arms, with a single high outside corner. The rails remain
    // thin in plan so the gem reads as an inset rather than a jewel on a pedestal.
    for(let leg=0;leg<2;leg++){
      let q=[[-.312,.255],[-.316,.351],[-.243,.375],[.266,.375],[.340,.312],[.337,.255],[.263,.241]];
      if(leg) q=q.map(([x,z])=>[z,x]).reverse();
      const outs=q.map(([x,z])=>[x,2.045,z]);
      const hi=q.map(([x,z])=>[x,2.151+.122*Math.max(0,(leg?z:x)+.28)/.62,z]);
      const n=q.length, ff=q.map((_,i)=>({ids:[i,n+i,n+(i+1)%n,(i+1)%n],col:['#4D4E66','#615F76','#5F5B73','#645E74','#54596C','#59556A','#635D73'][i]}));
      for(const t of T.ShapeUtils.triangulateShape(q.map(([x,z])=>new T.Vector2(x,z)),[])){
        const [u,v,w]=t.map(i=>q[i]);
        if((v[0]-u[0])*(w[1]-u[1])-(v[1]-u[1])*(w[0]-u[0])>0)t.reverse();
        ff.push({ids:t.map(i=>i+n),col:'#605B72'});
      }
      surf('Mitered outer cap guard',outs.concat(hi),ff,p);
    }
    // Broad pointed patch gives the ice cut edges; outer edge remains dark.
    const iceTop=iceShape.map(([x,z])=>[x*.98-.058,topIce+slope(x*.98,z*.98),z*.98-.058]);
    iceTop.push([-.125,topIce+.014,-.098],[.076,topIce+.009,-.058]);
    const blueFacets=[
      [[0,7,1],'#8BDCF9'],[[1,7,2],'#99E7FF'],[[2,7,8],'#C3F4FC'],
      [[2,8,3],'#7AD2F2'],[[3,8,4],'#92E6FA'],[[4,8,5],'#B6F6FF'],
      [[5,8,6],'#9AE7FC'],[[6,8,7],'#BCEEFC'],[[6,7,0],'#78DBF6']
    ];
    surf('Raised hand-cut ice facets',iceTop,blueFacets.map(([ids,col])=>({ids,col})),p,iceMaterial);
    if(detail){
      const at=(u,v,t)=>u.map((n,k)=>n+(v[k]-n)*t);
      for(const [a,b,c,t,j] of [[0,1,7,.13,.76],[1,2,7,.09,.71],[2,3,8,.06,.56],[4,5,8,.21,.94],[5,6,8,.05,.46]]){
        const u=iceTop[a],v=iceTop[b],w=iceTop[c];
        const p0=at(u,v,t),p1=at(u,v,j),p2=at(at(u,v,(t+j)*.5),w,.13);
        const vv=[p0,p1,p2].map(([x,y,z])=>[x,y+.0028,z]);
        surf('Broken ice bevel glint',vv,[{ids:[0,2,1],col:'#C5F9FD'}],p,iceMaterial);
      }
    }
  }
  const piled=new T.Group();piled.name='Treasury coin display';piled.visible=false;g.add(piled);
  const coinMetal=new T.MeshStandardMaterial({vertexColors:true,roughness:.66,metalness:.055});
  const rCoin=.120;
  const coinProfile=[[0,-.028],[rCoin*.78,-.028],[rCoin*.96,-.022],[rCoin,-.011],[rCoin,.014],[rCoin*.91,.026],[rCoin*.90,.027],[rCoin*.85,.023],[0,.023]];
  const disk=new T.LatheGeometry(coinProfile.map(([r,y])=>new T.Vector2(r,y)),18);
  const paint=['#5C3312','#694319','#815017','#8D580E','#A66B17','#F5BF2E','#D79518','#E5AB2B','#FCC249'].map(x=>new T.Color(x));
  const dCol=[];
  for(let j=0;j<disk.attributes.position.count;j++){
    const c=paint[j%paint.length];
    dCol.push(c.r,c.g,c.b);
  }
  disk.setAttribute('color',new T.Float32BufferAttribute(dCol,3));
  function coin(x,z,y,r=1,tilt=0,az=0){
    const m=new T.Mesh(disk,coinMetal);m.name='Beveled treasury coin';m.position.set(x,y,z);m.scale.set(r,1,r);m.rotation.set(tilt,az,tilt*.44);
    if(y<.55){
      const q=new T.Quaternion().setFromEuler(m.rotation);
      const limb=new T.Vector3(0,1,0).applyQuaternion(q);
      const bottom=.024+Math.abs(limb.y)*.028+Math.sqrt(Math.max(0,1-limb.y*limb.y))*r*rCoin;
      m.position.y=Math.max(y,bottom);
    }
    m.castShadow=true;m.receiveShadow=true;piled.add(m);
  }
  const topCoins=[
    [-0.736, -0.697, 2.149, 1.040, 0.230],
    [-0.659, -0.409, 2.205, 1.120, 0.270],
    [-0.625, -0.317, 2.149, 1.080, 0.240],
    [-0.665, -0.222, 2.099, 1.100, 0.150],
    [-0.341, -0.533, 2.240, 1.180, 0.520],
    [-0.243, -0.571, 2.177, 1.040, 0.240],
    [-0.376, -0.395, 2.104, 1.040, 0.120],
    [-0.001, -0.598, 2.108, 1.090, 0.150],
    [0.065, -0.571, 2.093, 0.990, 0.110],
    [0.345, -0.579, 2.098, 1.020, 0.170],
    [0.496, -0.544, 2.111, 0.990, 0.190],
    [0.633, -0.503, 2.153, 1.130, 0.110],
    [0.647, -0.489, 2.104, 1.100, 0.110],
    [-0.581, -0.003, 2.101, 1.040, 0.120],
    [-0.533, -0.032, 2.146, 1.070, 0.090],
    [-0.606, 0.145, 2.093, 0.960, 0.120],
    [-0.584, 0.378, 2.115, 1.100, 0.210],
    [-0.549, 0.395, 2.093, 1.040, 0.170],
    [-0.560, 0.614, 2.107, 1.100, 0.120],
    [-0.301, 0.700, 2.101, 1.040, 0.120],
    [-0.560, -0.483, 2.137, 1.060, 0.210]
  ];
  const floorCoins=[
    [-1.153,1.518,.490,1.04,.12],[-1.151,1.514,.457,1.07,.10],[-1.147,1.510,.423,1.01,.09],[-.746,1.426,.302,1.03,.21],
    [1.486,-1.019,.514,1.04,.18],[1.482,-1.016,.484,1.03,.17],[1.478,-1.010,.451,1.00,.16],[1.403,-.752,.490,1.05,.25],
    [1.567,-.963,.326,1.04,.10],[1.421,-.731,.258,.99,.17],[1.554,-.474,.106,1.03,.26]
  ];
  topCoins.forEach(([x,z,y,r,t],i)=>coin(x-.046,z-.046,y-.052,r,t,i*.70));
  floorCoins.forEach((q,i)=>coin(...q,i*.70));
  g.traverse(o=>{
    if(!o.isMesh)return;
    // Match the stepped masonry: raise the visible upper shoulders, not the feet.
    const pos=o.geometry.attributes.position;
    if(o.geometry.type==='BufferGeometry'){
      for(let i=0;i<pos.count;i++){
        const y=pos.getY(i);
        if(y>.85)pos.setY(i,y+Math.min(.108,(y-.85)*.087));
      }
      pos.needsUpdate=true;o.geometry.computeVertexNormals();
    }
  });
  g.userData.states=['empty','treasury'];
  g.setTreasuryVisible=active=>{piled.visible=!!active;};
  g.setTreasuryVisible(treasury);
  for(const child of g.children) child.position.y-=.022;
  g.scale.set(.940,1.09,.940);
  // Store the paint field in castle-local coordinates instead of world-space:
  // moving/rotating the entire group must not slide the procedural grain.
  g.updateMatrixWorld(true);
  const worldInverse=g.matrixWorld.clone().invert(), configSpace=new T.Matrix4(), v=new T.Vector3();
  g.traverse(m=>{
    if(!m.isMesh||m.material===coinMetal)return;
    configSpace.multiplyMatrices(worldInverse,m.matrixWorld);
    const positions=m.geometry.attributes.position, field=new Float32Array(positions.count*3);
    for(let i=0;i<positions.count;i++)v.fromBufferAttribute(positions,i).applyMatrix4(configSpace).toArray(field,i*3);
    m.geometry.setAttribute('aCastlePaint',new T.BufferAttribute(field,3));
  });
  return g;
}
