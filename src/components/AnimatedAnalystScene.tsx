import { useEffect, useRef, type MutableRefObject } from 'react';
import * as THREE from 'three';

type Props = { progressRef: MutableRefObject<number>; theme:'light'|'dark' };

const mat = (color: THREE.ColorRepresentation, roughness = 0.72, metalness = 0) =>
  new THREE.MeshStandardMaterial({ color, roughness, metalness });

function addMesh<T extends THREE.BufferGeometry>(
  parent: THREE.Object3D, geometry: T, material: THREE.Material,
  position: [number, number, number], scale?: [number, number, number]
) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(...position);
  if (scale) mesh.scale.set(...scale);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}
function ball(parent: THREE.Object3D, radius: number, material: THREE.Material,
  position: [number, number, number], scale: [number, number, number]) {
  return addMesh(parent, new THREE.SphereGeometry(radius, 32, 24), material, position, scale);
}
function box(parent: THREE.Object3D, size: [number, number, number], material: THREE.Material,
  position: [number, number, number], bevel = 0) {
  const geometry = bevel
    ? new THREE.BoxGeometry(...size, 4, 4, 4)
    : new THREE.BoxGeometry(...size);
  const mesh = addMesh(parent, geometry, material, position);
  if (bevel) mesh.geometry.computeVertexNormals();
  return mesh;
}
function bone(parent: THREE.Object3D, start: THREE.Vector3, end: THREE.Vector3,
  radius: number, material: THREE.Material) {
  const delta = new THREE.Vector3().subVectors(end, start);
  const length = delta.length();
  const mesh = addMesh(parent, new THREE.CapsuleGeometry(radius, Math.max(0.05, length - radius * 1.8), 8, 16),
    material, [0, 0, 0]);
  mesh.position.copy(start).add(end).multiplyScalar(0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), delta.normalize());
  return mesh;
}
function curve(parent: THREE.Object3D, points: THREE.Vector3[], radius: number, material: THREE.Material) {
  const path = new THREE.CatmullRomCurve3(points);
  return addMesh(parent, new THREE.TubeGeometry(path, 32, radius, 10, false), material, [0, 0, 0]);
}
function makeScreenTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024; canvas.height = 640;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createLinearGradient(0, 0, 1024, 640);
  grad.addColorStop(0, '#061629'); grad.addColorStop(1, '#102f50');
  ctx.fillStyle = grad; ctx.fillRect(0, 0, 1024, 640);
  ctx.fillStyle = '#f5f8ff'; ctx.font = '700 30px Arial'; ctx.fillText('SECURITY OPERATIONS', 55, 65);
  ctx.fillStyle = '#a7c5e3'; ctx.font = '18px Arial'; ctx.fillText('LIVE THREAT MONITORING  /  HYDERABAD SOC LAB', 55, 105);
  for (let i=0;i<4;i++) {
    ctx.fillStyle = ['#e50914','#173e62','#173e62','#173e62'][i];
    ctx.fillRect(55+i*230, 140, 205, 88);
    ctx.fillStyle = '#fff'; ctx.font = 'bold 15px Arial';
    ctx.fillText(['ALERT QUEUE','ENDPOINTS','IDENTITIES','NETWORK'][i], 72+i*230, 171);
    ctx.font = 'bold 31px Arial'; ctx.fillText(['08','124','32','99.8%'][i],72+i*230,211);
  }
  ctx.strokeStyle = '#27b7ee'; ctx.lineWidth = 5; ctx.beginPath();
  const pts = [0,1,2,3,4,5,6,7,8].map(i => [65+i*110, 390+Math.sin(i*1.1)*55+Math.cos(i*.42)*24]);
  pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y)); ctx.stroke();
  ctx.fillStyle = '#dce8f6'; ctx.font = '18px Arial'; ctx.fillText('EVENT CORRELATION  /  IDENTITY  /  ENDPOINT', 56, 490);
  for(let i=0;i<5;i++){ctx.fillStyle=i===1?'#e50914':'#1b4366';ctx.fillRect(58+i*185,530,150,55);}
  const texture = new THREE.CanvasTexture(canvas); texture.colorSpace = THREE.SRGBColorSpace; return texture;
}
function makeLaptopTexture() {
  const canvas = document.createElement('canvas'); canvas.width=512; canvas.height=320;
  const c=canvas.getContext('2d')!;
  c.fillStyle='#091725';c.fillRect(0,0,512,320);
  c.strokeStyle='#24b9eb';c.lineWidth=3;c.beginPath();
  for(let i=0;i<8;i++){const x=32+i*62,y=125+Math.sin(i*.95)*46;c.lineTo(x,y);}c.stroke();
  c.fillStyle='#fff';c.font='bold 24px Arial';c.fillText('SENTINEL / SOC',28,48);
  c.fillStyle='#e50914';c.fillRect(28,75,110,8);
  c.fillStyle='#8adcf5';c.font='16px Arial';c.fillText('DETECTION ENGINE ACTIVE',28,250);
  const t=new THREE.CanvasTexture(canvas);t.colorSpace=THREE.SRGBColorSpace;return t;
}

function createScene(scene: THREE.Scene, theme:'light'|'dark') {
  const dark=theme==='dark';
  const white=mat(dark?'#252d37':'#f7f8fa',.82), wall=mat(dark?'#1a2430':'#e9eff5',.88);
  const black=mat(dark?'#0d1219':'#171922',.88), jacket=mat(dark?'#202936':'#252a34',.86), lapel=mat(dark?'#35404d':'#3a414c',.84);
  const skin=mat('#c98d71',.9), skinLight=mat('#e0aa8d',.88), hair=mat('#211e24',.78);
  const hairHi=mat('#38333b',.76), gold=mat('#bba278',.48,.35), red=mat(dark?'#eb777d':'#ae3340',.62);
  const deskMat=mat(dark?'#222d38':'#f1f0ec',.78), silver=mat(dark?'#606e7c':'#aeb8c5',.42,.28), keyMat=mat(dark?'#303b47':'#414854',.78);
  const green=mat(dark?'#405b4d':'#5a946d',.9);
  const root = new THREE.Group(); scene.add(root);

  // Bright studio office and window wall.
  box(root,[14,8,.25],wall,[0,4.1,-2.9]);
  box(root,[14,.18,6],deskMat,[0,.72,.4]);
  for(let x=-4.3;x<=4.31;x+=2.15) box(root,[.035,4.8,.06],white,[x,4.05,-2.73]);
  box(root,[14,.08,.08],white,[0,2.75,-2.72]);
  box(root,[14,.08,.08],white,[0,5.2,-2.72]);

  // Large SOC display with live-looking illustrative telemetry.
  const monitor = new THREE.Group(); root.add(monitor);
  box(monitor,[3.65,2.22,.16],silver,[2.42,3.55,-2.03]);
  const screenTex=makeScreenTexture();
  const screen=addMesh(monitor,new THREE.PlaneGeometry(3.42,1.98),
    new THREE.MeshBasicMaterial({map:screenTex}),[2.42,3.55,-1.935]);
  const screenScan=box(monitor,[3.15,.026,.018],mat('#28c7ff',.3,.3),[2.42,3.50,-1.86]);
  box(monitor,[.22,.75,.22],silver,[2.42,2.05,-2.03]);
  box(monitor,[1.25,.12,.72],silver,[2.42,1.66,-1.94]);
  const pulse=ball(monitor,.09,red,[4.0,4.48,-1.83],[1,1,1]);

  // Plant in a ceramic pot.
  const plant=new THREE.Group();plant.position.set(-4.05,.83,-.65);root.add(plant);
  addMesh(plant,new THREE.CylinderGeometry(.28,.38,.65,32),white,[0,.32,0]);
  addMesh(plant,new THREE.CylinderGeometry(.29,.29,.08,32),silver,[0,.66,0]);
  const leaves: THREE.Mesh[]=[];
  for(let i=0;i<8;i++){
    const angle=i*Math.PI/4;
    const leaf=ball(plant,.4,green,[Math.cos(angle)*.46,1.03+((i%3)*.14),Math.sin(angle)*.2],[.26,.67,.11]);
    leaf.rotation.z=-Math.cos(angle)*.72;leaf.rotation.y=angle;leaves.push(leaf);
  }
  // Coffee mug and notebook.
  const mug=new THREE.Group();mug.position.set(-2.6,.83,.65);root.add(mug);
  addMesh(mug,new THREE.CylinderGeometry(.23,.2,.45,40),white,[0,.23,0]);
  const handle=addMesh(mug,new THREE.TorusGeometry(.17,.045,12,32),white,[.22,.25,0]);handle.rotation.y=Math.PI/2;
  curve(mug,[new THREE.Vector3(-.04,.3,.207),new THREE.Vector3(0,.4,.208),new THREE.Vector3(.05,.3,.207)],.012,red);
  box(root,[1.25,.09,.78],mat('#242933'),[-1.55,.83,.8]);
  box(root,[1.2,.025,.74],white,[-1.55,.89,.8]);

  // Chair, cast shadow and seated character.
  const chair=new THREE.Group();chair.position.set(-.72,.82,-.95);root.add(chair);
  box(chair,[1.45,1.65,.22],mat('#a8b4c1'),[0,.9,-.18]);
  box(chair,[1.28,.16,.9],black,[0,.13,.12]);
  bone(chair,new THREE.Vector3(-.5,.25,.1),new THREE.Vector3(-.5,-.35,.15),.065,silver);
  bone(chair,new THREE.Vector3(.5,.25,.1),new THREE.Vector3(.5,-.35,.15),.065,silver);

  const person=new THREE.Group();person.position.set(-.45,.82,-.18);root.add(person);
  // Torso and blazer silhouette.
  const breathing=new THREE.Group();person.add(breathing);
  ball(breathing,.72,jacket,[0,.98,0],[.95,1.18,.57]);
  ball(breathing,.48,black,[0,1.13,.41],[.74,1.0,.18]);
  // Jacket lapels.
  const makeLapel=(side:number)=>{
    const shape=new THREE.Shape();shape.moveTo(0,0);shape.lineTo(side*.47,-.25);shape.lineTo(side*.2,-.9);shape.lineTo(side*.02,-.47);shape.closePath();
    const mesh=addMesh(breathing,new THREE.ShapeGeometry(shape),lapel,[side*.03,2.03,.49]);
    mesh.rotation.x=0;return mesh;
  };
  makeLapel(-1);makeLapel(1);
  // Neck.
  addMesh(person,new THREE.CylinderGeometry(.19,.22,.42,32),skin,[0,2.12,.03]);
  // Head pivot, jaw and face.
  const head=new THREE.Group();head.position.set(0,2.42,.08);head.scale.set(.64,.68,.68);person.add(head);
  ball(head,.7,skinLight,[0,.38,.08],[.79,.96,.69]);
  // Ears and earrings.
  for(const side of [-1,1]){
    ball(head,.16,skin, [side*.72,.28,.08],[.55,.85,.56]);
    ball(head,.065,gold,[side*.78,.12,.2],[.72,.72,.5]);
  }
  // Voluminous hair cap, long back and ponytail.
  ball(head,.54,hair,[0,.86,-.14],[.96,.60,.80]);
  ball(head,.29,hair,[-.68,.2,-.22],[.72,1.45,.44]);
  // Swept fringe stays above the eyes; long side locks frame the cheeks instead of crossing the face.
  const bangShape=new THREE.Shape();
  bangShape.moveTo(-.66,1.02);bangShape.bezierCurveTo(-.64,1.55,-.12,1.67,.34,1.42);
  bangShape.bezierCurveTo(.55,1.30,.63,1.08,.56,.88);bangShape.bezierCurveTo(.30,1.15,.04,1.25,-.19,1.17);
  bangShape.bezierCurveTo(-.39,1.12,-.52,1.00,-.66,1.02);
  addMesh(head,new THREE.ShapeGeometry(bangShape,36),hair,[0,0,.66]);
  curve(head,[new THREE.Vector3(.61,.82,.28),new THREE.Vector3(.71,.48,.35),new THREE.Vector3(.68,.08,.22),new THREE.Vector3(.55,-.18,.04)],.065,hair);
  curve(head,[new THREE.Vector3(-.62,.72,.26),new THREE.Vector3(-.76,.34,.28),new THREE.Vector3(-.72,-.12,.12)],.06,hairHi);
  // Face eyes: large animated pupils and lids.
  const eyeGroups: THREE.Group[]=[];const lids: THREE.Mesh[]=[];
  for(const side of [-1,1]){
    const eye=new THREE.Group();eye.position.set(side*.265,.43,.62);eye.scale.setScalar(.68);head.add(eye);eyeGroups.push(eye);
    ball(eye,.125,white,[0,0,0],[1,.78,.4]);
    ball(eye,.064,mat('#6a4130',.88),[.025,-.005,.052],[1,1,.45]);
    ball(eye,.036,mat('#14151a',.82),[.032,-.008,.082],[1,1,.35]);
    ball(eye,.014,white,[.048,.03,.1],[1,1,.4]);
    const lid=ball(eye,.13,skinLight,[0,.13,.07],[1,.22,.38]);lids.push(lid);
    curve(eye,[new THREE.Vector3(-.16,.13,.035),new THREE.Vector3(0,.18,.06),new THREE.Vector3(.15,.12,.035)],.025,hair);
    curve(eye,[new THREE.Vector3(-.15,-.14,.02),new THREE.Vector3(0,-.18,.05),new THREE.Vector3(.15,-.13,.02)],.012,skin);
  }
  ball(head,.05,skin,[0,.18,.7],[.55,.68,.48]);
  curve(head,[new THREE.Vector3(-.18,-.02,.69),new THREE.Vector3(0,-.1,.74),new THREE.Vector3(.18,-.02,.69)],.027,mat('#a85d5d'));
  ball(head,.06,mat('#b96f69',.92),[0,-.18,.69],[.25,.045,.055]);
  // Hair bun and ponytail detail.
  ball(head,.26,hair,[-.58,.48,-.30],[.78,1.04,.70]);
  for(let i=0;i<5;i++){
    curve(head,[new THREE.Vector3(-.45-i*.05,.75,-.4),new THREE.Vector3(-.78-i*.06,.25,-.5),new THREE.Vector3(-.64-i*.03,-.28,-.4)],.035,i%2?hairHi:hair);
  }

  // Arms: articulated capsule segments and hands over the keyboard.
  const arms: THREE.Group[]=[];const hands: THREE.Group[]=[];const typingFingers: THREE.Mesh[]=[];
  const makeArm=(sx:number,ex:number,wx:number)=>{
    const arm=new THREE.Group();person.add(arm);arms.push(arm);
    const shoulder=new THREE.Vector3(sx,1.86,.18),elbow=new THREE.Vector3(ex,1.42,.74),wrist=new THREE.Vector3(wx,1.02,1.14);
    bone(arm,shoulder,elbow,.16,jacket);
    ball(arm,.16,jacket,[sx,1.86,.18],[1,1,1]);
    ball(arm,.12,skin,elbow.toArray() as [number,number,number],[1,1,1]);
    bone(arm,elbow,wrist,.105,skin);
    const hand=new THREE.Group();hand.position.copy(wrist);arm.add(hand);hands.push(hand);
    ball(hand,.12,skinLight,[0,0,.02],[1.14,.48,.60]);
    for(let f=0;f<4;f++){
      const finger=addMesh(hand,new THREE.CapsuleGeometry(.027,.14,6,10),skinLight,[.1+(f-1.5)*.075,-.055,.16],[1,1,1]);
      finger.rotation.x=-.64;finger.rotation.z=(f-1.5)*.075;typingFingers.push(finger);
    }
    return arm;
  };
  makeArm(-.46,.25,.96);makeArm(.48,.88,1.46);

  // Laptop with illuminated screen, keyboard and trackpad.
  const laptop=new THREE.Group();laptop.position.set(1.0,.84,.48);laptop.rotation.y=-.26;root.add(laptop);
  box(laptop,[2.15,.09,1.35],silver,[0,.08,0]);
  box(laptop,[2.08,.035,1.26],keyMat,[0,.14,-.02]);
  for(let row=0;row<4;row++)for(let col=0;col<13;col++)
    box(laptop,[.105,.018,.105],mat('#77818e',.6),[-.91+col*.15,.166,-.42+row*.15]);
  box(laptop,[.5,.015,.29],silver,[0,.165,.42]);
  const lid=new THREE.Group();lid.position.set(0,.13,-.62);lid.rotation.x=-.10;laptop.add(lid);
  box(lid,[2.15,1.38,.09],black,[0,.69,0]);
  const laptopTex=makeLaptopTexture();
  addMesh(lid,new THREE.PlaneGeometry(1.98,1.22),new THREE.MeshBasicMaterial({map:laptopTex}),[0,.69,.051]);
  ball(lid,.1,red,[0,.69,.105],[.65,.65,.12]);

  // Additional warm studio lighting and floating dust motes.
  const particles: THREE.Mesh[]=[];
  for(let i=0;i<26;i++){
    const p=ball(root,.018,mat(i%3?'#d7e6f2':'#e8a1a4'),[(Math.sin(i*7.7)*4),1.3+(i%7)*.48,-1.5+(i%5)*.42],[1,1,1]);
    particles.push(p);
  }
  return {root,person,breathing,head,eyeGroups,lids,arms,hands,typingFingers,leaves,pulse,screen,screenScan,laptop,lid,particles,monitor};
}

export default function AnimatedAnalystScene({progressRef,theme}:Props) {
  const host=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const node=host.current;if(!node)return;
    const scene=new THREE.Scene();const dark=theme==='dark';scene.background=new THREE.Color(dark?'#141b24':'#edf2f7');
    const mobile=window.matchMedia('(max-width: 640px)').matches;
    const camera=new THREE.PerspectiveCamera(mobile ? 40 : 34,1,.1,60);
    camera.position.set(mobile ? .35 : 0,mobile ? 3.15 : 3.25,mobile ? 7.1 : 10.8);camera.lookAt(mobile ? .5 : 0,2.0,0);
    const renderer=new THREE.WebGLRenderer({alpha:false,antialias:true,powerPreference:'high-performance'});
    renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.7));
    renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
    renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.18;
    node.appendChild(renderer.domElement);
    const ambient=new THREE.HemisphereLight(dark?'#9eacc0':'#ffffff',dark?'#222c39':'#75869b',dark?1.15:2.15);scene.add(ambient);
    const key=new THREE.DirectionalLight(dark?'#d5deeb':'#fff4e9',dark?2.0:3.4);key.position.set(-4,8,7);key.castShadow=true;key.shadow.mapSize.set(1024,1024);scene.add(key);
    const rim=new THREE.DirectionalLight(dark?'#7694b8':'#a8d7ff',dark?1.7:2.2);rim.position.set(4,5,-5);scene.add(rim);
    const fill=new THREE.PointLight(dark?'#c77c80':'#ffb6a1',dark?18:35,12);fill.position.set(-3,3,4);scene.add(fill);
    const parts=createScene(scene,theme);
    const cameraPositions=[
      new THREE.Vector3(0,3.3,10.8),
      new THREE.Vector3(-3.9,3.7,7.3),
      new THREE.Vector3(3.5,3.0,4.4),
      new THREE.Vector3(1.55,1.9,2.55)
    ];
    const cameraTargets=[
      new THREE.Vector3(.0,2.0,0),
      new THREE.Vector3(-.1,2.0,0),
      new THREE.Vector3(1.2,1.7,.5),
      new THREE.Vector3(1.0,1.38,.55)
    ];
    const posCurve=new THREE.CatmullRomCurve3(cameraPositions);
    const targetCurve=new THREE.CatmullRomCurve3(cameraTargets);
    const desiredPos=new THREE.Vector3(),desiredTarget=new THREE.Vector3();
    const clock=new THREE.Clock();let frame=0;let disposed=false;let lastBlink=-3;
    const resize=()=>{
      const w=Math.max(1,node.clientWidth),h=Math.max(1,node.clientHeight);
      camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false);
    };
    const observer=new ResizeObserver(resize);observer.observe(node);resize();
    const tick=()=>{
      if(disposed)return;
      frame=requestAnimationFrame(tick);
      const t=clock.getElapsedTime();
      const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const p=reduce?0:THREE.MathUtils.clamp(progressRef.current,0,1);
      const animTime=reduce?0:t;
      posCurve.getPoint(p,desiredPos);targetCurve.getPoint(p,desiredTarget);
      camera.position.lerp(desiredPos,.055);
      const currentLook=new THREE.Vector3();camera.getWorldDirection(currentLook);
      const nextLook=desiredTarget.clone().sub(camera.position).normalize();
      camera.lookAt(camera.position.clone().add(currentLook.lerp(nextLook,.07).multiplyScalar(5)));
      parts.breathing.position.y=Math.sin(animTime*1.65)*.027;
      parts.breathing.scale.y=1+Math.sin(animTime*1.65)*.008;
      parts.head.rotation.y=.34+Math.sin(animTime*.62)*.11 + Math.sin(animTime*.23)*.035;
      parts.head.rotation.x=.045+Math.sin(animTime*.78)*.04;
      parts.eyeGroups.forEach((eye,i)=>{eye.rotation.y=.045+Math.sin(animTime*.7+i*.08)*.035;});
      parts.arms[0].rotation.z=Math.sin(animTime*7.8)*.035;
      parts.arms[1].rotation.z=Math.sin(animTime*8.6+1)*.04;
      parts.hands[0].position.y=.25+Math.sin(animTime*11)*.065;
      parts.hands[1].position.y=.25+Math.sin(animTime*12+1.2)*.07;
      parts.typingFingers.forEach((f,i)=>{f.rotation.x=-.7+Math.max(0,Math.sin(animTime*10+i*.92))*.55;});
      parts.leaves.forEach((leaf,i)=>{leaf.rotation.z+=Math.sin(t*.7+i)*.0007;});
      parts.pulse.scale.setScalar(.82+Math.sin(animTime*3.2)*.16);
      parts.screenScan.position.y=3.55+Math.sin(animTime*1.2)*.58;
      if(parts.pulse.material instanceof THREE.MeshStandardMaterial) parts.pulse.material.emissive.set('#e50914');
      parts.lid.rotation.x=-.10+Math.sin(t*.55)*.012;
      if(animTime-lastBlink>3.4+(Math.sin(t*.3)+1)*1.2){
        lastBlink=animTime;
      }
      const blink= animTime-lastBlink < .16 ? Math.sin(((animTime-lastBlink)/.16)*Math.PI) : 0;
      parts.lids.forEach(l=>{l.position.y=.145-blink*.13;l.scale.y=.22+blink*.78;});
      parts.particles.forEach((m,i)=>{m.position.y=1.2+(i%7)*.48+Math.sin(animTime*.48+i)*.07;});
      renderer.render(scene,camera);
    };
    tick();
    return ()=>{
      disposed=true;cancelAnimationFrame(frame);observer.disconnect();
      scene.traverse(o=>{const m=o as THREE.Mesh;if(m.isMesh){m.geometry.dispose();const materials=Array.isArray(m.material)?m.material:[m.material];materials.forEach(v=>{const tex=(v as THREE.MeshStandardMaterial).map;if(tex)tex.dispose();v.dispose();});}});
      renderer.dispose();if(renderer.domElement.parentNode===node)node.removeChild(renderer.domElement);
    };
  },[progressRef,theme]);
  return <div className="ep-3d-stage" ref={host} aria-label="Animated 3D scene of a cybersecurity analyst working at her laptop"><div className="ep-3d-vignette"/><div className="ep-3d-caption">3D SOC ANALYST / LIVE CHARACTER SCENE</div></div>;
}