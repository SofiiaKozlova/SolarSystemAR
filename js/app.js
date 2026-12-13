import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const PLANETS = [
  {id:'mercury',name:'Меркурій',type:'КАМ’ЯНИСТА ПЛАНЕТА',texture:'mercury.jpg',radius:.22,distance:2.15,period:8,rotation:18,diameter:'4 879 км',fromSun:'0,39 а.о.',day:'58,6 земних діб',year:'88 діб',description:'Найменша планета та найближча до Сонця. Її поверхня вкрита кратерами, а майже відсутня атмосфера не утримує тепло.'},
  {id:'venus',name:'Венера',type:'КАМ’ЯНИСТА ПЛАНЕТА',texture:'venus.jpg',radius:.34,distance:3.25,period:12,rotation:28,diameter:'12 104 км',fromSun:'0,72 а.о.',day:'243 земні доби',year:'225 діб',description:'Друга планета від Сонця. Щільна атмосфера з вуглекислого газу створює надзвичайно сильний парниковий ефект.'},
  {id:'earth',name:'Земля',type:'КАМ’ЯНИСТА ПЛАНЕТА',texture:'earth.jpg',radius:.37,distance:4.55,period:16,rotation:12,diameter:'12 742 км',fromSun:'1 а.о.',day:'23 год 56 хв',year:'365,25 доби',description:'Наша домівка. На Землі є рідка вода на поверхні, активна геологія та атмосфера, що підтримує життя.'},
  {id:'mars',name:'Марс',type:'КАМ’ЯНИСТА ПЛАНЕТА',texture:'mars.jpg',radius:.29,distance:5.85,period:22,rotation:14,diameter:'6 779 км',fromSun:'1,52 а.о.',day:'24 год 37 хв',year:'687 діб',description:'Червона планета. Її відтінок спричинений оксидами заліза в ґрунті. На Марсі розташований Олімп — найбільший відомий вулкан Сонячної системи.'},
  {id:'jupiter',name:'Юпітер',type:'ГАЗОВИЙ ГІГАНТ',texture:'jupiter.jpg',radius:.88,distance:8.1,period:34,rotation:8,diameter:'139 820 км',fromSun:'5,2 а.о.',day:'9 год 56 хв',year:'11,86 року',description:'Найбільша планета Сонячної системи. Це газовий гігант із потужними смугами хмар і знаменитою Великою червоною плямою.'},
  {id:'saturn',name:'Сатурн',type:'ГАЗОВИЙ ГІГАНТ',texture:'saturn.jpg',radius:.74,distance:10.8,period:46,rotation:9,diameter:'116 460 км',fromSun:'9,58 а.о.',day:'10 год 33 хв',year:'29,4 року',description:'Газовий гігант, оточений широкою системою кілець із льоду, каміння та пилу. Кільця нахилені відносно площини орбіти.'},
  {id:'uranus',name:'Уран',type:'КРИЖАНИЙ ГІГАНТ',texture:'uranus.jpg',radius:.57,distance:13.45,period:60,rotation:11,diameter:'50 724 км',fromSun:'19,2 а.о.',day:'17 год 14 хв',year:'84 роки',description:'Крижаний гігант блакитно-зеленого кольору. Його вісь обертання дуже сильно нахилена, тому планета ніби котиться по орбіті.'},
  {id:'neptune',name:'Нептун',type:'КРИЖАНИЙ ГІГАНТ',texture:'neptune.jpg',radius:.55,distance:16.1,period:72,rotation:12,diameter:'49 244 км',fromSun:'30,1 а.о.',day:'16 год 6 хв',year:'164,8 року',description:'Найвіддаленіша від Сонця планета. Це холодний крижаний гігант із насиченим синім кольором та дуже швидкими вітрами.'}
];

const canvas = document.querySelector('#space');
const renderer = new THREE.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1,2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.18;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x030611);
scene.fog = new THREE.FogExp2(0x030611,0.0014);

const camera = new THREE.PerspectiveCamera(43,1,.1,240);
camera.position.set(17,18,24);
const controls = new OrbitControls(camera,renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = .045;
controls.minDistance = 3.5;
controls.maxDistance = 55;
controls.maxPolarAngle = Math.PI*.49;
controls.target.set(0,0,0);

scene.add(new THREE.AmbientLight(0x8394cb,.62));
const sunLight = new THREE.PointLight(0xffd49a,185,95,1.25);
sunLight.position.set(0,0,0);
scene.add(sunLight);

const loader = new THREE.TextureLoader();
const textureCache = new Map();
function tex(name,color=true){
  if(textureCache.has(name))return textureCache.get(name);
  const t=loader.load(`textures/${name}`);
  if(color)t.colorSpace=THREE.SRGBColorSpace;
  t.anisotropy=renderer.capabilities.getMaxAnisotropy();
  textureCache.set(name,t);
  return t;
}

// Thousands of small stars provide depth without distracting from the planets.
{
  const count=4400, positions=new Float32Array(count*3), colors=new Float32Array(count*3);
  const palette=['#d9e7ff','#ffffff','#b8c5ff','#ffe4c5'];
  for(let i=0;i<count;i++){
    const r=62+Math.random()*110, theta=Math.random()*Math.PI*2, phi=Math.acos(2*Math.random()-1);
    positions[i*3]=r*Math.sin(phi)*Math.cos(theta);
    positions[i*3+1]=r*Math.cos(phi);
    positions[i*3+2]=r*Math.sin(phi)*Math.sin(theta);
    const c=new THREE.Color(palette[Math.floor(Math.random()*palette.length)]);
    colors[i*3]=c.r;colors[i*3+1]=c.g;colors[i*3+2]=c.b;
  }
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.BufferAttribute(positions,3));
  geo.setAttribute('color',new THREE.BufferAttribute(colors,3));
  scene.add(new THREE.Points(geo,new THREE.PointsMaterial({size:.17,sizeAttenuation:true,vertexColors:true,transparent:true,opacity:.9,depthWrite:false})));
}

// Soft atmospheric nebula clouds behind the orbital plane.
function glowMap(inner,outer){
  const c=document.createElement('canvas');c.width=c.height=256;
  const ctx=c.getContext('2d'),g=ctx.createRadialGradient(128,128,3,128,128,126);
  g.addColorStop(0,inner);g.addColorStop(.3,inner);g.addColorStop(1,outer);
  ctx.fillStyle=g;ctx.fillRect(0,0,256,256);
  return new THREE.CanvasTexture(c);
}
const nebulaTexture=glowMap('rgba(105,92,190,.18)','rgba(22,28,74,0)');
for(const [x,y,z,s] of [[-22,9,-35,48],[26,-10,-48,55],[-3,-20,-57,44]]){
  const sprite=new THREE.Sprite(new THREE.SpriteMaterial({map:nebulaTexture,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));
  sprite.position.set(x,y,z);sprite.scale.set(s,s*.6,1);scene.add(sprite);
}

// The Sun: bright textured sphere with layered corona.
const sunGroup=new THREE.Group();scene.add(sunGroup);
sunGroup.add(new THREE.Mesh(new THREE.SphereGeometry(1.34,96,72),
  new THREE.MeshBasicMaterial({map:tex('sun.jpg'),color:0xffe6bc})));
const corona=new THREE.Sprite(new THREE.SpriteMaterial({map:glowMap('rgba(255,154,62,.44)','rgba(255,92,24,0)'),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));
corona.scale.set(7.5,7.5,1);sunGroup.add(corona);
const coronaSoft=new THREE.Sprite(new THREE.SpriteMaterial({map:glowMap('rgba(255,217,139,.24)','rgba(255,134,42,0)'),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));
coronaSoft.scale.set(5,5,1);sunGroup.add(coronaSoft);

const orbitalRoot=new THREE.Group();scene.add(orbitalRoot);
const pivots=new Map(),groups=new Map(),meshes=new Map();

function addOrbit(radius,index){
  const points=[];
  for(let i=0;i<=320;i++){const a=i/320*Math.PI*2;points.push(new THREE.Vector3(Math.cos(a)*radius,Math.sin(a*.7+index)*.055,Math.sin(a)*radius));}
  const geometry=new THREE.BufferGeometry().setFromPoints(points);
  orbitalRoot.add(new THREE.LineLoop(geometry,new THREE.LineBasicMaterial({color:index%2?0x59688f:0x7889b8,transparent:true,opacity:.3})));
}
function addAtmosphere(parent,radius,color,opacity=.13){
  parent.add(new THREE.Mesh(new THREE.SphereGeometry(radius*1.07,64,48),
    new THREE.MeshBasicMaterial({color,transparent:true,opacity,side:THREE.BackSide,blending:THREE.AdditiveBlending,depthWrite:false})));
}
function addSaturnRings(parent,radius){
  const ringTex=tex('saturn-ring.png');
  const ring=new THREE.Mesh(new THREE.RingGeometry(radius*1.25,radius*2.35,180),
    new THREE.MeshStandardMaterial({map:ringTex,side:THREE.DoubleSide,transparent:true,opacity:.98,roughness:1,depthWrite:false}));
  // Saturn's rings lie around the equator and are clearly tilted toward the viewer.
  ring.rotation.x=Math.PI/2-.38;ring.rotation.z=.16;ring.renderOrder=2;parent.add(ring);
  const outer=new THREE.Mesh(new THREE.RingGeometry(radius*2.35,radius*2.48,140),
    new THREE.MeshBasicMaterial({color:0xbba77e,transparent:true,opacity:.2,side:THREE.DoubleSide,depthWrite:false}));
  outer.rotation.copy(ring.rotation);parent.add(outer);
}

PLANETS.forEach((p,index)=>{
  addOrbit(p.distance,index);
  const pivot=new THREE.Group();orbitalRoot.add(pivot);
  const group=new THREE.Group();group.position.x=p.distance;pivot.add(group);
  const material=new THREE.MeshStandardMaterial({map:tex(p.texture),roughness:p.id==='earth'?.78:.92,metalness:0});
  const mesh=new THREE.Mesh(new THREE.SphereGeometry(p.radius,80,64),material);
  mesh.rotation.z=p.id==='uranus'?1.18:.05;group.add(mesh);
  if(p.id==='earth'){
    const clouds=new THREE.Mesh(new THREE.SphereGeometry(p.radius*1.012,80,64),
      new THREE.MeshStandardMaterial({map:tex('earth-clouds.png',false),transparent:true,opacity:.48,depthWrite:false,roughness:1}));
    group.add(clouds);addAtmosphere(group,p.radius,0x459cff,.1);
  }
  if(p.id==='venus')addAtmosphere(group,p.radius,0xe9a35a,.13);
  if(p.id==='uranus'||p.id==='neptune')addAtmosphere(group,p.radius,0x67c6ff,.12);
  if(p.id==='saturn')addSaturnRings(group,p.radius);
  mesh.userData.planetId=p.id;
  pivots.set(p.id,pivot);groups.set(p.id,group);meshes.set(p.id,mesh);
});

const colors={mercury:'#a19b91',venus:'#d8a56b',earth:'#428bd6',mars:'#c95f3c',jupiter:'#d0a780',saturn:'#d7bd8c',uranus:'#81d0d5',neptune:'#416fd5'};
const ui={
  list:document.querySelector('#planet-list'),
  dot:document.querySelector('#info-dot'),type:document.querySelector('#info-type'),
  name:document.querySelector('#info-name'),description:document.querySelector('#info-description'),
  diameter:document.querySelector('#info-diameter'),distance:document.querySelector('#info-distance'),
  day:document.querySelector('#info-day'),year:document.querySelector('#info-year'),
  scale:document.querySelector('#planet-scale'),scaleValue:document.querySelector('#scale-value')
};

let selectedId=null,selectedScale=1;
let cameraGoal=camera.position.clone(),targetGoal=controls.target.clone();
let focusFollow=false;

function updateInfo(p){
  ui.dot.style.background=colors[p.id];ui.dot.style.boxShadow=`0 0 10px ${colors[p.id]}`;
  ui.type.textContent=p.type;ui.name.textContent=p.name;ui.description.textContent=p.description;
  ui.diameter.textContent=p.diameter;ui.distance.textContent=p.fromSun;ui.day.textContent=p.day;ui.year.textContent=p.year;
}
function focusPlanet(){
  if(!selectedId)return;
  groups.get(selectedId).getWorldPosition(targetGoal);
  const p=PLANETS.find(x=>x.id===selectedId);
  const dir=new THREE.Vector3(.52,.38,1).normalize();
  cameraGoal=targetGoal.clone().add(dir.multiplyScalar(Math.max(4.5,p.radius*selectedScale*8)));
  focusFollow=true;
  document.querySelector('#focus-view').classList.add('active');
  document.querySelector('#system-view').classList.remove('active');
}
function selectPlanet(id,focus=true){
  const p=PLANETS.find(x=>x.id===id);if(!p)return;
  selectedId=id;selectedScale=1;ui.scale.value='1';ui.scaleValue.textContent='1.0×';
  groups.get(id).scale.setScalar(1);
  updateInfo(p);
  document.querySelectorAll('.planet-button').forEach(b=>b.classList.toggle('selected',b.dataset.id===id));
  if(focus)focusPlanet();
}
PLANETS.forEach(p=>{
  const button=document.createElement('button');
  button.className='planet-button';button.dataset.id=p.id;
  button.innerHTML=`<span class="planet-swatch" style="background:radial-gradient(circle at 30% 28%,#fff8,${colors[p.id]} 48%,#10182d);color:${colors[p.id]}"></span><span>${p.name}</span>`;
  button.addEventListener('click',()=>selectPlanet(p.id,true));
  ui.list.appendChild(button);
});

function setPlanetScale(value){
  if(!selectedId)return;
  selectedScale=Math.max(.7,Math.min(3.5,Number(value)));
  groups.get(selectedId).scale.setScalar(selectedScale);
  ui.scale.value=String(selectedScale);ui.scaleValue.textContent=selectedScale.toFixed(1)+'×';
  if(focusFollow)focusPlanet();
}
ui.scale.addEventListener('input',e=>setPlanetScale(e.target.value));
document.querySelector('#scale-up').addEventListener('click',()=>setPlanetScale(selectedScale+.2));
document.querySelector('#scale-down').addEventListener('click',()=>setPlanetScale(selectedScale-.2));
document.querySelector('#scale-reset').addEventListener('click',()=>setPlanetScale(1));

document.querySelector('#focus-view').addEventListener('click',focusPlanet);
document.querySelector('#system-view').addEventListener('click',()=>{
  focusFollow=false;cameraGoal.set(17,18,24);targetGoal.set(0,0,0);
  document.querySelector('#system-view').classList.add('active');
  document.querySelector('#focus-view').classList.remove('active');
});
document.querySelector('#reset-view').addEventListener('click',()=>{
  focusFollow=false;cameraGoal.set(17,18,24);targetGoal.set(0,0,0);controls.reset();
});

const raycaster=new THREE.Raycaster(),pointer=new THREE.Vector2();
let pointerDown=null;
renderer.domElement.addEventListener('pointerdown',e=>pointerDown={x:e.clientX,y:e.clientY});
renderer.domElement.addEventListener('pointerup',e=>{
  if(!pointerDown||Math.hypot(e.clientX-pointerDown.x,e.clientY-pointerDown.y)>5){pointerDown=null;return;}
  pointerDown=null;
  const rect=renderer.domElement.getBoundingClientRect();
  pointer.x=((e.clientX-rect.left)/rect.width)*2-1;
  pointer.y=-((e.clientY-rect.top)/rect.height)*2+1;
  raycaster.setFromCamera(pointer,camera);
  const hits=raycaster.intersectObjects([...meshes.values()],false);
  if(hits.length)selectPlanet(hits[0].object.userData.planetId,true);
});

function resize(){
  const rect=canvas.getBoundingClientRect(),w=Math.max(1,rect.width),h=Math.max(1,rect.height);
  renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();
}
new ResizeObserver(resize).observe(canvas);window.addEventListener('resize',resize);resize();

const clock=new THREE.Clock();
function animate(){
  requestAnimationFrame(animate);
  const dt=Math.min(clock.getDelta(),.05);
  sunGroup.rotation.y+=dt*.075;
  PLANETS.forEach(p=>{
    pivots.get(p.id).rotation.y+=dt*(Math.PI*2/p.period);
    const sphere=meshes.get(p.id);sphere.rotation.y+=dt*(Math.PI*2/p.rotation);
  });
  if(focusFollow&&selectedId){
    groups.get(selectedId).getWorldPosition(targetGoal);
    const currentDistance=cameraGoal.distanceTo(targetGoal);
    const desired=Math.max(4.5,PLANETS.find(p=>p.id===selectedId).radius*selectedScale*8);
    if(Math.abs(currentDistance-desired)>.3){
      const dir=cameraGoal.clone().sub(targetGoal).normalize();
      cameraGoal.copy(targetGoal).add(dir.multiplyScalar(desired));
    }
  }
  camera.position.lerp(cameraGoal,.045);controls.target.lerp(targetGoal,.045);
  controls.update();renderer.render(scene,camera);
}
animate();
selectPlanet('earth',false);
document.querySelector('#loading-screen').classList.add('hidden');
