import { useEffect, useRef, type MutableRefObject } from 'react';
import * as THREE from 'three';

type Props = { progressRef: MutableRefObject<number>; theme: 'light' | 'dark' };

const clamp = THREE.MathUtils.clamp;
const material = (color: THREE.ColorRepresentation, roughness=0.45, metalness=0.2, opacity=1) =>
  new THREE.MeshPhysicalMaterial({ color, roughness, metalness, transparent: opacity < 1, opacity, clearcoat: 0.7, clearcoatRoughness: 0.25 });

function addMesh(parent:THREE.Object3D, geo:THREE.BufferGeometry, mat:THREE.Material, pos:THREE.Vector3|[number,number,number], scale?:[number,number,number]) {
  const m = new THREE.Mesh(geo,mat);
  if (pos instanceof THREE.Vector3) m.position.copy(pos); else m.position.set(...pos);
  if (scale) m.scale.set(...scale);
  m.castShadow = true; m.receiveShadow = true; parent.add(m); return m;
}
function line(parent:THREE.Object3D, points:THREE.Vector3[], mat:THREE.Material, radius=0.008) {
  const curve = new THREE.CatmullRomCurve3(points);
  const mesh = addMesh(parent,new THREE.TubeGeometry(curve,Math.max(48,points.length*8),radius,8,false),mat,[0,0,0]);
  return mesh;
}
function panel(parent:THREE.Object3D, x:number,y:number,z:number,w:number,h:number, theme:'light'|'dark', variant=0) {
  const dark=theme==='dark';
  const group=new THREE.Group(); group.position.set(x,y,z); parent.add(group);
  const frame=material(dark?'#273747':'#d4d0c8',.34,.45,.88);
  const pane=material(dark?'#142332':'#f8f6f0',.24,.24,dark?.82:.74);
  addMesh(group,new THREE.BoxGeometry(w,h,.035),frame,[0,0,0]);
  addMesh(group,new THREE.BoxGeometry(w-.045,h-.045,.014),pane,[0,0,.023]);
  const ink=material(dark?'#b4c4d4':'#59636b',.62,.08);
  const accent=material(dark?'#e2767c':'#963b46',.38,.22);
  const pale=material(dark?'#4e718a':'#a5a8a5',.6,.1);
  const left=-w*.39, top=h*.34;
  for(let i=0;i<4;i++){
    const barW=w*(.22+(i%3)*.035);
    addMesh(group,new THREE.BoxGeometry(barW,.018,.009),i===0?accent:ink,[left+barW*.5,top-i*.075,.035]);
  }
  const pts:THREE.Vector3[]=[];
  for(let i=0;i<9;i++) pts.push(new THREE.Vector3(-w*.39+i*w*.097,-h*.07+Math.sin(i*.88+variant)*h*.12+Math.cos(i*.4)*h*.035,.052));
  line(group,pts,accent,.006);
  addMesh(group,new THREE.BoxGeometry(w*.78,.006,.008),pale,[0,-h*.31,.04]);
  for(let i=0;i<5;i++) addMesh(group,new THREE.BoxGeometry(w*.105,.018,.01),i===variant%5?accent:pale,[-w*.33+i*w*.16,-h*.39,.044]);
  return group;
}
function makeCore(theme:'light'|'dark') {
  const dark=theme==='dark';
  const group=new THREE.Group();
  const accent=material(dark?'#e2767c':'#983b46',.22,.58,.94);
  const shell=material(dark?'#33495c':'#c5c1b8',.22,.7,.27);
  const inner=material(dark?'#121f2e':'#f2eee6',.16,.4,.96);
  addMesh(group,new THREE.IcosahedronGeometry(.62,2),shell,[0,0,0]);
  const wire=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(.92,1)),new THREE.LineBasicMaterial({color:dark?'#93b8d0':'#8d5960',transparent:true,opacity:.72}));
  group.add(wire);
  const octa=addMesh(group,new THREE.OctahedronGeometry(.34,1),inner,[0,0,0]);
  octa.rotation.set(.4,.2,.15);
  const core=addMesh(group,new THREE.IcosahedronGeometry(.20,2),accent,[0,0,0]);
  const ringMat=new THREE.MeshBasicMaterial({color:dark?'#e2767c':'#963b46',transparent:true,opacity:.86});
  const ring1=addMesh(group,new THREE.TorusGeometry(1.20,.009,8,180),ringMat,[0,0,0]);
  ring1.rotation.set(.35,.15,.12);
  const ring2=addMesh(group,new THREE.TorusGeometry(1.48,.006,8,180),new THREE.MeshBasicMaterial({color:dark?'#7198b4':'#88979a',transparent:true,opacity:.58}),[0,0,0]);
  ring2.rotation.set(1.16,.48,-.3);
  const ring3=addMesh(group,new THREE.TorusGeometry(.82,.004,6,160),new THREE.MeshBasicMaterial({color:dark?'#b7cedc':'#b2a49b',transparent:true,opacity:.45}),[0,0,0]);
  ring3.rotation.set(.8,-.3,.55);
  return {group,wire,octa,core,ring1,ring2,ring3};
}
function createWorld(scene:THREE.Scene, theme:'light'|'dark') {
  const dark=theme==='dark';
  const world=new THREE.Group(); scene.add(world);
  const floor=material(dark?'#0f1a27':'#eeeae2',.64,.28);
  const trim=material(dark?'#45596a':'#aaa69d',.38,.48);
  const accent=material(dark?'#e2767c':'#963b46',.26,.5);
  const blue=material(dark?'#79a7c4':'#768d98',.28,.45);
  const floorMesh=addMesh(world,new THREE.PlaneGeometry(24,24),floor,[0,-2.15,-1]);
  floorMesh.rotation.x=-Math.PI/2;
  // Long, architectural fins create depth without a literal office or character.
  for(let i=0;i<15;i++){
    const x=-8+i*1.15;
    const fin=addMesh(world,new THREE.BoxGeometry(.018,5.5,.035),trim,[x,.55,-3.9-(i%3)*.24]);
    fin.material=trim;
  }
  for(let i=0;i<7;i++){
    const x=-7+i*2.3;
    addMesh(world,new THREE.BoxGeometry(1.6,.012,.035),trim,[x,2.25,-3.65]);
    addMesh(world,new THREE.BoxGeometry(1.6,.012,.035),trim,[x,-1.95,-2.9]);
  }
  // Perspective floor rails and fine grid.
  const gridMat=new THREE.LineBasicMaterial({color:dark?'#718ba0':'#99958c',transparent:true,opacity:dark?.18:.22});
  const grid=new THREE.Group();world.add(grid);
  for(let i=-12;i<=12;i++){
    const g1=new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(i*.62,-2.13,-7),new THREE.Vector3(i*.62,-2.13,7)]);
    const g2=new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-7,-2.13,i*.62),new THREE.Vector3(7,-2.13,i*.62)]);
    grid.add(new THREE.Line(g1,gridMat),new THREE.Line(g2,gridMat));
  }
  // Central security identity core and halo.
  const core=makeCore(theme);core.group.position.set(0,.12,-.05);world.add(core.group);
  const halos=new THREE.Group();world.add(halos);
  for(let i=0;i<4;i++){
    const ring=addMesh(halos,new THREE.TorusGeometry(1.75+i*.25,.0035,6,180),new THREE.MeshBasicMaterial({color:i%2?(dark?'#7798b0':'#929e9d'):(dark?'#e2767c':'#963b46'),transparent:true,opacity:.38-i*.045}),[0,-.15,-.1]);
    ring.rotation.set(.55+i*.18,.2+i*.31,.2);
  }
  // Side telemetry panes are intentionally restrained, like set dressing in a film title sequence.
  const leftPanel=panel(world,-3.3,.55,-1.2,1.75,1.14,theme,2);
  leftPanel.rotation.y=.19;leftPanel.rotation.x=-.05;
  const rightPanel=panel(world,3.25,.72,-1.4,1.95,1.24,theme,1);
  rightPanel.rotation.y=-.22;rightPanel.rotation.x=.04;
  const farPanel=panel(world,-2.65,-.7,-2.1,1.0,.70,theme,3);
  farPanel.rotation.y=.2;farPanel.rotation.x=-.08;
  // Data nodes form a spatial network around the core.
  const nodes:THREE.Mesh[]=[];
  const nodeMaterials=[accent,blue,trim];
  const positions:THREE.Vector3[]=[];
  for(let i=0;i<22;i++){
    const a=(i/22)*Math.PI*2;
    const r=2.15+(i%4)*.28;
    const p=new THREE.Vector3(Math.cos(a)*r,Math.sin(a*1.7)*.82+.12,Math.sin(a)*.8-0.25);
    positions.push(p);
    const n=addMesh(world,new THREE.IcosahedronGeometry(i%6===0?.075:.035,1),nodeMaterials[i%3],[p.x,p.y,p.z]);
    nodes.push(n);
  }
  const connections=new THREE.Group();world.add(connections);
  for(let i=0;i<positions.length;i++){
    const next=positions[(i+1)%positions.length];
    const g=new THREE.BufferGeometry().setFromPoints([positions[i],next]);
    connections.add(new THREE.Line(g,new THREE.LineBasicMaterial({color:dark?'#7d9db2':'#948d85',transparent:true,opacity:.28})));
    if(i%3===0){
      const center=new THREE.Vector3(positions[i].x*.24,positions[i].y*.24,positions[i].z*.24);
      const gg=new THREE.BufferGeometry().setFromPoints([positions[i],center]);
      connections.add(new THREE.Line(gg,new THREE.LineBasicMaterial({color:dark?'#e2767c':'#963b46',transparent:true,opacity:.3})));
    }
  }
  // Long exposure ribbons sweep across the scene.
  const ribbonA=line(world,[new THREE.Vector3(-7,-.85,-.1),new THREE.Vector3(-3,-.25,.15),new THREE.Vector3(0,.05,.18),new THREE.Vector3(3,.4,.1),new THREE.Vector3(7,1.15,-.4)],accent,.014);
  const ribbonB=line(world,[new THREE.Vector3(-6,.95,-.6),new THREE.Vector3(-2,.48,-.25),new THREE.Vector3(1,.2,-.15),new THREE.Vector3(4,-.15,-.2),new THREE.Vector3(7,-.65,-.6)],blue,.009);
  const streaks:THREE.Mesh[]=[];
  const streakMat=material(dark?'#e2767c':'#963b46',.24,.35,.72);
  for(let i=0;i<36;i++){
    const t=i/36;
    const streak=addMesh(world,new THREE.SphereGeometry(.012+(i%5)*.002,8,8),streakMat,[-6+t*12,Math.sin(t*8*Math.PI)*.8-.3,-.3-(i%4)*.22]);
    streaks.push(streak);
  }
  // Atmospheric dust, low density.
  const dustGeo=new THREE.BufferGeometry();const dustCount=180;const dustPos=new Float32Array(dustCount*3);
  for(let i=0;i<dustCount;i++){dustPos[i*3]=(Math.random()-.5)*15;dustPos[i*3+1]=(Math.random()-.5)*6;dustPos[i*3+2]=(Math.random()-.5)*9-1;}
  dustGeo.setAttribute('position',new THREE.BufferAttribute(dustPos,3));
  const dustMat=new THREE.PointsMaterial({color:dark?'#b7cad9':'#a2a09a',size:.015,transparent:true,opacity:dark?.48:.34,depthWrite:false});
  const dust=new THREE.Points(dustGeo,dustMat);world.add(dust);
  // Studio lighting with a soft key, cool rim and one warm edge light.
  const ambient=new THREE.HemisphereLight(dark?'#b8c9d8':'#ffffff',dark?'#17202c':'#8c877e',dark?1.1:1.65);scene.add(ambient);
  const key=new THREE.DirectionalLight(dark?'#d1e1ef':'#fffaf0',dark?2.5:2.9);key.position.set(-3,6,6);scene.add(key);
  const rim=new THREE.DirectionalLight(dark?'#7398b7':'#a6a7a3',dark?2.1:1.7);rim.position.set(5,3,-5);scene.add(rim);
  const redLight=new THREE.PointLight(dark?'#e2767c':'#963b46',dark?28:16,9);redLight.position.set(-2,1.2,2.8);scene.add(redLight);
  const fill=new THREE.PointLight(dark?'#6993b1':'#c6b4a4',dark?18:10,10);fill.position.set(3,-.1,2);scene.add(fill);
  return {world,core,halos,nodes,streaks,dust,leftPanel,rightPanel,farPanel,ribbonA,ribbonB,grid};
}
export default function AnimatedAnalystScene({progressRef,theme}:Props){
 const host=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  const node=host.current;if(!node)return;
  const dark=theme==='dark';
  const scene=new THREE.Scene();
  scene.background=new THREE.Color(dark?'#111923':'#ede9e1');
  scene.fog=new THREE.Fog(dark?'#111923':'#ede9e1',8,20);
  const mobile=window.matchMedia('(max-width:640px)').matches;
  const camera=new THREE.PerspectiveCamera(mobile?42:34,1,.1,60);
  camera.position.set(mobile?.25:0,mobile?.35:.25,mobile?12.5:11.2);
  camera.lookAt(0,0,0);
  const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));
  renderer.setSize(node.clientWidth,node.clientHeight,false);
  renderer.outputColorSpace=THREE.SRGBColorSpace;
  renderer.toneMapping=THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure=1.12;
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
  node.appendChild(renderer.domElement);
  const world=createWorld(scene,theme);
  const clock=new THREE.Clock();let frame=0,disposed=false;
  const target=new THREE.Vector3(),cameraTarget=new THREE.Vector3();
  const resize=()=>{const w=Math.max(1,node.clientWidth),h=Math.max(1,node.clientHeight);camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false);};
  const observer=new ResizeObserver(resize);observer.observe(node);resize();
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const animate=()=>{
    if(disposed)return;
    frame=requestAnimationFrame(animate);
    const t=reduce?0:clock.getElapsedTime();
    const p=reduce?0:clamp(progressRef.current,0,1);
    world.core.group.rotation.y=t*.085;
    world.core.group.rotation.x=Math.sin(t*.22)*.045;
    world.core.octa.rotation.y=-t*.16;
    world.core.core.rotation.x=t*.22;world.core.core.rotation.y=t*.31;
    world.core.ring1.rotation.z=t*.12;
    world.core.ring2.rotation.y=t*.085;world.core.ring3.rotation.x=t*.095;
    world.halos.rotation.y=-t*.035;world.halos.rotation.z=t*.025;
    world.nodes.forEach((n,i)=>{const k=i*.42;n.position.y+=Math.sin(t*.58+k)*.0009;n.scale.setScalar(1+Math.sin(t*1.3+k)*.12);});
    world.streaks.forEach((s,i)=>{const x=((i/36*12+t*.32+6)%12)-6;s.position.x=x;s.position.y=Math.sin((x+6)*.66+t*.42)*.72-.22;});
    const dust=world.dust.geometry.attributes.position as THREE.BufferAttribute;
    for(let i=1;i<dust.count;i++)dust.array[i*3+1]+=Math.sin(t*.2+i)*.0004;
    dust.needsUpdate=true;
    const approach=.035;
    camera.position.lerp(target.set(Math.sin(t*.11)*.12+p*.9, .28+Math.sin(t*.17)*.06-p*.15,11.2-p*2.2),approach);
    cameraTarget.lerp(new THREE.Vector3(Math.sin(t*.12)*.05,-.02,0).add(new THREE.Vector3(p*.25,0,0)),.04);
    camera.lookAt(cameraTarget);
    world.world.position.x=-p*.32;
    world.leftPanel.position.y=.55+Math.sin(t*.32)*.035;
    world.rightPanel.position.y=.72+Math.sin(t*.27+1)*.04;
    renderer.render(scene,camera);
  };
  animate();
  return ()=>{
    disposed=true;cancelAnimationFrame(frame);observer.disconnect();
    scene.traverse(o=>{const drawable=o as THREE.Mesh|THREE.Line|THREE.Points;if(drawable.geometry){drawable.geometry.dispose();const mats=Array.isArray(drawable.material)?drawable.material:[drawable.material];mats.forEach(v=>{const q=v as THREE.Material & {map?:THREE.Texture|null};if(q.map)q.map.dispose();q.dispose();});}});
    renderer.dispose();if(renderer.domElement.parentNode===node)node.removeChild(renderer.domElement);
  };
 },[progressRef,theme]);
 return <div className="ep-3d-stage" ref={host} aria-label="Cinematic animated cybersecurity visualization with a rotating identity core, network nodes and security telemetry" role="img"/>;
}