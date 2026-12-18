// Original procedural meshes. No game artwork is loaded by this module.
export const builderHut1Spec = Object.freeze({ id:'builder-hut-1', level:1, townHall:13, footprint:[2,2], front:'+Z', origin:[0,0,0] });

export function createBuilderHut1(T) {
  const root=new T.Group();root.name='Builder’s Hut · Level 1';root.userData={...builderHut1Spec};
  const palette=new Map(),boxGeo=new T.BoxGeometry(1,1,1);
  const get=(color,rough=.86,metal=0)=>{const key=[color,rough,metal].join(':');if(!palette.has(key))palette.set(key,new T.MeshStandardMaterial({color,roughness:rough,metalness:metal}));return palette.get(key)};
  const add=(n,geom,mat,p,x=0,y=0,z=0)=>{
    const m=new T.Mesh(geom,mat);m.name=n;m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;p.add(m);return m;
  };
  const box=(n,w,h,d,x,y,z,c,p=root)=>{const m=add(n,boxGeo,get(c),p,x,y,z);m.scale.set(w,h,d);return m};
  const slab=(n,points,d,bevel,mat,p,x=0,y=0,z=0,hole=[])=>{
    const V=a=>a.map(v=>new T.Vector2(...v));const shape=new T.Shape(V(points));
    if(hole.length)shape.holes.push(new T.Path(V(hole).reverse()));
    return add(n,new T.ExtrudeGeometry(shape,{depth:d,bevelEnabled:bevel>0,bevelSize:bevel,bevelThickness:bevel,bevelSegments:1,steps:1,curveSegments:3}),mat,p,x,y,z);
  };
  const oct=(w,h,r)=>[[-w/2+r,-h/2],[w/2-r,-h/2],[w/2,-h/2+r],[w/2,h/2-r],[w/2-r,h/2],[-w/2+r,h/2],[-w/2,h/2-r],[-w/2,-h/2+r]];
  const cx=-.14, cz=-.18;
  const cabin=new T.Group();cabin.position.set(cx,0,cz);root.add(cabin);
  // Rough threshold and sill are small; there is no full-width floating base.
  const step=slab('Worn gray threshold',oct(.50,.253,.075),.050,.012,get('#68615D'),cabin,0,.062,.548);
  step.rotation.x=Math.PI/2;
  box('Dark interior floor',.93,.05,.92,0,.032,0,'#272321',cabin);
  for(const x of [-.448,.448])for(const z of [-.445,.445]){
    const yTop=z<0?1.155:.978;
    const p=slab('Shaped timber post',[[-.103,0],[-.077,.032],[-.045,.015],[-.016,.030],[.018,.006],[.060,.024],[.095,.008],[.112,yTop],[-.089,yTop]],.153,0,get(x<0?'#725330':'#875E35'),cabin,x,.012,z-.08);
    p.rotation.z=x<0?.018:-.021;
    for(const [u,h,col] of [[-.038,.58,'#634827'],[.029,.46,'#9B6E3E'],[.062,.32,'#5D4325']]){
      box('Broken vertical timber grain',.012,h,.004,u,h*.54,.155,col,p);
    }
  }
  // Full side wall with a small black square recess. Open doorway at +Z.
  const boards=['#60544A','#51473D','#57524D','#55473B','#665641'];
  for(let i=0;i<5;i++){
    const z=-.36+i*.179;
    box('Back board',.173,1.03,.056,z,.552,-.456,boards[i],cabin);
    box('Far side board',.054,.88-z*.56,.175,.455,.463-z*.28,z,boards[(i+2)%5],cabin);
    if(i===2||i===3){
      box('Lower wall board under window',.060,.34,.175,-.454,.20,z,boards[i],cabin);
      box('Top wall board over window',.060,.25,.175,-.454,.751,z,boards[i],cabin);
    }else box('Left wall board',.060,.91-z*.60,.175,-.454,.48-z*.30,z,boards[i],cabin);
  }
  box('Deep black window recess',.012,.30,.31,-.410,.500,.087,'#191C1B',cabin);
  box('Window lintel',.061,.044,.29,-.475,.615,.086,'#565A5B',cabin);
  box('Window sill',.065,.040,.29,-.475,.390,.085,'#666361',cabin);
  for(const x of [-.333,.334])box('Entry jamb infill',.183,.817,.069,x,.445,.460,'#584432',cabin);
  box('Door lintel',.690,.112,.145,0,.812,.470,'#4F412E',cabin);
  box('Shadowed inner wall',.72,.73,.037,0,.410,-.198,'#26221E',cabin);
  const roof=new T.Group();roof.position.set(0,1.131,0);roof.rotation.x=.365;roof.rotation.z=-.036;cabin.add(roof);
  const boardColors=['#423C37','#474038','#4E433B','#4E443D','#4B433A'];
  for(let i=0;i<5;i++){
    const x=-.523+i*.261;
    const board=slab('Uneven charcoal roof plank',oct(.251,1.302+((i%3)-1)*.013,.030),.085,.012,get(boardColors[i]),roof,x,0,(i%2-.5)*.013);
    board.rotation.x=-Math.PI/2;
    const margin=i%2===0?.071:-.068;
    box('Grain line in roof plank',.010,.003,.37,x+margin,.110,-.32+i*.071,'#3E342D',roof);
  }
  // One iron handsaw runs nearly left–right in the reference; separate D handle.
  const saw=new T.Group();saw.position.set(.054,.154,.058);saw.rotation.y=-.57;roof.add(saw);
  const blade=[[-.489,.105],[.337,.095],[.337,-.077]];
  for(let i=0;i<7;i++){const x=.308-i*.112;blade.push([x,-.100],[x-.057,-.147],[x-.098,-.074]);}
  blade.push([-.466,-.092]);
  const iron=get('#D3D3D3',.54,.10);
  const laid=(n,pts,extr,b,mat,p,x,y,z,hole)=>{const o=slab(n,pts,extr,b,mat,p,x,y,z,hole);o.rotation.x=-Math.PI/2;return o};
  laid('Handsaw blade with seven cut teeth',blade,.034,.004,iron,saw,0,0,0);
  const handleMat=get('#C98B51',.72);
  laid('Open D-shaped wooden saw grip',
      [[.281,-.121],[.490,-.143],[.551,-.095],[.555,.076],[.513,.137],[.306,.147],[.270,.111]],
      .063,.016,handleMat,saw,0,.001,0,[[.324,-.074],[.440,-.091],[.478,-.054],[.488,.056],[.454,.091],[.334,.100]]);
  // Hammer crosses the saw, with its silver head toward the rear.
  const hammer=new T.Group();hammer.position.set(.017,.226,-.070);hammer.rotation.y=-.77;roof.add(hammer);
  const shaft=slab('Tapered wooden hammer handle',[[-.051,-.464],[.040,-.462],[.064,-.404],[.057,.230],[-.043,.230],[-.070,-.398]],.073,.015,get('#9E6839',.68),hammer);
  shaft.rotation.x=-Math.PI/2;
  laid('Silver chamfered hammer head',oct(.441,.244,.035),.109,.022,get('#B7B8BD',.52,.15),hammer,-.014,.004,-.273);
  laid('Hammer crown highlight',oct(.375,.193,.023),.018,.006,get('#D0CECC',.57,.09),hammer,-.014,.119,-.273);
  // Standalone wooden exclamation sign; laid out as removable scenery for UI states.
  const sign=new T.Group();sign.name='Removable exclamation sign';sign.position.set(.655,0,.567);sign.rotation.y=-.88;root.add(sign);
  box('Sign peg',.100,.669,.111,0,.335,0,'#6B472A',sign);
  slab('Amber peg cap',oct(.116,.066,.016),.076,.008,get('#C1854F'),sign,0,.679,-.035);
  for(const [dy,col] of [[.34,'#986035'],[.462,'#AA6838'],[.584,'#B2723D']]){
    slab('Chamfered sign board',oct(.423,.130,.013),.061,.008,get(col),sign,0,dy,.021);
  }
  const mark=get('#F4EEE1');
  slab('White exclamation bar',[[-.046,.011],[.040,.011],[.027,-.146],[-.026,-.146]],.011,.004,mark,sign,0,.578,.095);
  slab('White exclamation dot',oct(.056,.055,.011),.008,.003,mark,sign,0,.361,.097);
  root.setSignVisible=visible=>{sign.visible=!!visible;};
  return root;
}
