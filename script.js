import * as THREE from 'three';
const canvas=document.querySelector('#scene');
const scene=new THREE.Scene();
const camera=new THREE.PerspectiveCamera(38,1,.1,100);camera.position.set(0,0,7);
const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setClearColor(0x000000,0);
const group=new THREE.Group();scene.add(group);
const geometry=new THREE.IcosahedronGeometry(1.55,5);
const material=new THREE.MeshPhysicalMaterial({color:0x9b7aff,metalness:.72,roughness:.2,wireframe:false,transparent:true,opacity:.9,clearcoat:1,clearcoatRoughness:.12});
const core=new THREE.Mesh(geometry,material);group.add(core);
const wire=new THREE.Mesh(new THREE.IcosahedronGeometry(1.59,2),new THREE.MeshBasicMaterial({color:0xc7b5ff,wireframe:true,transparent:true,opacity:.23}));group.add(wire);
const ringMat=new THREE.MeshBasicMaterial({color:0xb7f5d2,transparent:true,opacity:.7});
for(let i=0;i<3;i++){const ring=new THREE.Mesh(new THREE.TorusGeometry(2.05+i*.16,.006,8,180),ringMat);ring.rotation.set(.6+i*.7,.3+i*.5,.2);group.add(ring)}
const points=new THREE.BufferGeometry(),positions=[];for(let i=0;i<700;i++){const r=2.5+Math.random()*1.4,a=Math.random()*Math.PI*2,b=Math.acos(2*Math.random()-1);positions.push(r*Math.sin(b)*Math.cos(a),r*Math.sin(b)*Math.sin(a),r*Math.cos(b))}points.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));scene.add(new THREE.Points(points,new THREE.PointsMaterial({color:0xaaa0d8,size:.018,transparent:true,opacity:.7})));
scene.add(new THREE.AmbientLight(0xffffff,1.4));const light=new THREE.PointLight(0xb49aff,35);light.position.set(3,3,4);scene.add(light);const mint=new THREE.PointLight(0x8fffc7,18);mint.position.set(-4,-2,2);scene.add(mint);
let targetX=0,targetY=0,mouseX=0,mouseY=0;window.addEventListener('pointermove',e=>{mouseX=(e.clientX/innerWidth-.5)*.55;mouseY=(e.clientY/innerHeight-.5)*.4});
function resize(){const r=canvas.getBoundingClientRect();if(!r.width||!r.height)return;renderer.setSize(r.width,r.height,false);camera.aspect=r.width/r.height;camera.updateProjectionMatrix()}new ResizeObserver(resize).observe(canvas);resize();
const clock=new THREE.Clock();function animate(){requestAnimationFrame(animate);const t=clock.getElapsedTime();targetX+=(mouseY-targetX)*.035;targetY+=(mouseX-targetY)*.035;group.rotation.x=targetX+Math.sin(t*.25)*.08;group.rotation.y=targetY+t*.12;core.rotation.y=-t*.08;wire.rotation.x=t*.07;renderer.render(scene,camera)}animate();
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('.section-tag,.section-heading,.intro-grid,.stats,.skill-grid,.project,.contact h2').forEach(el=>{el.classList.add('reveal');observer.observe(el)});
const progress=document.querySelector('#progress');addEventListener('scroll',()=>{const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max?scrollY/max*100:0)+'%'},{passive:true});
document.querySelector('#menu').addEventListener('click',()=>document.querySelector('.nav').classList.toggle('open'));
document.querySelectorAll('.nav nav a').forEach(a=>a.addEventListener('click',()=>document.querySelector('.nav').classList.remove('open')));

