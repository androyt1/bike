const more=document.querySelector('.more'),top_=document.querySelector('header');
addEventListener('scroll',()=>top_.classList.toggle('solid',scrollY>more.offsetTop-80),{passive:true});
document.querySelectorAll('.choose').forEach(b=>b.onclick=()=>{document.getElementById('chosen').textContent=b.dataset.name+' selected. This is a demo, so nothing was ordered.'});
const height=document.getElementById('height');
height.oninput=()=>{const h=+height.value;document.getElementById('cm').textContent=h+' cm';document.getElementById('frame').textContent=(h<165?49:h<173?52:h<180?54:h<188?56:58)+' cm'};
const {low}=window.quality;
const buy=document.getElementById('buy');
buy.onclick=()=>{document.getElementById('note').textContent='This is a demo, so nothing was reserved. Connect this button to your checkout.'};
document.querySelectorAll('.copy h1,.copy h2').forEach(h=>{let n=0;const text=h.textContent;h.setAttribute('aria-label',text);
h.innerHTML=text.split(' ').map(w=>`<span class="w" aria-hidden="true">${[...w].map(l=>`<b style="transition-delay:${n++*30}ms">${l}</b>`).join('')}</span>`).join(' ')});
document.querySelectorAll('dt').forEach(el=>el.dataset.v=el.textContent);
const countUp=el=>{const end=parseFloat(el.dataset.v),unit=el.dataset.v.replace(/[\d.]+/,''),places=end%1?1:0,start=performance.now();
(function step(now){const k=Math.min(1,Math.max(0,(now-start)/1400));el.textContent=(end*(1-(1-k)**3)).toFixed(places)+unit;if(k<1)requestAnimationFrame(step)})(start)};
const seen=new IntersectionObserver(es=>es.forEach(e=>{e.target.classList.toggle('in',e.isIntersecting);if(e.isIntersecting)e.target.querySelectorAll('dt').forEach(countUp)}),{threshold:.3});
document.querySelectorAll('.copy').forEach(el=>seen.observe(el));
try{
const T=THREE,V=(x,y,z=0)=>new T.Vector3(x,y,z),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const renderer=new T.WebGLRenderer({antialias:!low&&devicePixelRatio<2,alpha:true,powerPreference:'high-performance'});
const small=Math.min(screen.width,screen.height)<600;let ratio=low?Math.min(devicePixelRatio,1.25):Math.min(devicePixelRatio,small?1.5:1.75),frames=0,since=0,drawn=0;
renderer.setPixelRatio(ratio);
renderer.outputEncoding=T.sRGBEncoding;renderer.toneMapping=T.ACESFilmicToneMapping;
document.querySelector('.stage').appendChild(renderer.domElement);
const scene=new T.Scene(),camera=new T.PerspectiveCamera(30,1,.1,200),bike=new T.Group();scene.add(bike);

const studio=new T.Scene();studio.background=new T.Color(.18,.2,.24);
[[0,20,0,30,12,3],[-20,6,8,6,24,2],[20,4,-6,10,20,1.5],[0,6,22,30,4,1]].forEach(([x,y,z,w,h,i])=>{
const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(i,i,i),side:T.DoubleSide}));
m.position.set(x,y,z);m.lookAt(0,0,0);studio.add(m)});
scene.environment=new T.PMREMGenerator(renderer).fromScene(studio,.03).texture;
const sun=new T.DirectionalLight(0xffffff,.8);sun.position.set(5,10,8);scene.add(sun);
const back=new T.DirectionalLight(0x9db8ff,1.6);back.position.set(-8,6,-10);scene.add(back);

const mat=(c,metalness,roughness)=>new T[low?'MeshStandardMaterial':'MeshPhysicalMaterial']({color:new T.Color(c).convertSRGBToLinear(),metalness,roughness});
const paint=mat('#c8321e',.45,.28);paint.clearcoat=1;paint.clearcoatRoughness=.05;
const add=(geo,m,parent=bike,pos)=>{const o=new T.Mesh(geo,m);if(pos)o.position.copy(pos);parent.add(o);return o};
const wheels=[],status=document.getElementById('status');
const failed=()=>{status.textContent='The bike could not load. Refresh to try again.'};
const tag=document.createElement('script');tag.src='bike-model.js';tag.onerror=failed;
tag.onload=()=>{const text=atob(window.BIKE_GLB),bytes=new Uint8Array(text.length);window.BIKE_GLB=null;
for(let i=0;i<text.length;i++)bytes[i]=text.charCodeAt(i);
new T.GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parse(bytes.buffer,'',gltf=>{
gltf.scene.traverse(o=>{if(!o.isMesh)return;const n=o.material.name;
if(n==='orange.metal'||n==='Blue')o.material=paint;else{o.material.metalness=Math.min(o.material.metalness,.7);o.material.roughness=Math.min(o.material.roughness,.6)}});
wheels.push(gltf.scene.getObjectByName('wheelA'),gltf.scene.getObjectByName('wheelB'));bike.add(gltf.scene);status.textContent='';intro=calm?0:1},failed)};
document.body.appendChild(tag);

const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),gr=g.createRadialGradient(64,64,0,64,64,64);
gr.addColorStop(0,'rgba(0,0,0,.55)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,128,128);
const shadow=add(new T.PlaneGeometry(20,4),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false}),scene,V(0,-3.6));shadow.rotation.x=-Math.PI/2;

const sc=document.createElement('canvas');sc.width=sc.height=128;const sg=sc.getContext('2d');
for(let i=0;i<40;i++){const x=34+Math.random()*60,y=34+Math.random()*60,r=12+Math.random()*22,q=sg.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,'rgba(255,255,255,.16)');q.addColorStop(1,'rgba(255,255,255,0)');sg.fillStyle=q;sg.fillRect(0,0,128,128)}
const puff=new T.CanvasTexture(sc),white=new T.Color(1,1,1);
const bar=document.querySelector('.bar');
const smoke=Array.from({length:low?14:small?45:90},(_,i)=>{const s=new T.Sprite(new T.SpriteMaterial({map:puff,transparent:true,depthWrite:false,opacity:0}));s.userData={life:i/(low?14:small?45:90),vx:0,vy:0};scene.add(s);return s});
const streakMat=new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}),streakGeo=new T.BoxGeometry(1,.02,.02);
const streaks=Array.from({length:low?12:small?30:60},()=>{const s=add(streakGeo,streakMat,scene,V(Math.random()*50-25,Math.random()*16-4,Math.random()*14-9));s.scale.x=1+Math.random()*4;return s});
const rim=new T.PointLight(0xffffff,2,30);scene.add(rim);
let boost=0,kick=0,intro=calm?0:1,lastY=scrollY,mx=0,my=0,time=0;
addEventListener('pointermove',e=>{if(!calm&&e.pointerType==='mouse'){mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5}});
function fx(dt,p){
word.style.transform=`translateX(${calm?0:-p*5}vw)`;
bar.style.transform=`scaleX(${p/4})`;
if(calm)return;
time+=dt;const speed=Math.abs(scrollY-lastY)/Hh/Math.max(dt,.001);lastY=scrollY;
kick*=Math.exp(-2*dt);intro=Math.max(0,intro-dt/2);
boost+=(Math.min(1.5,speed*.8+kick+intro*1.5)-boost)*Math.min(1,dt*6);
bike.position.x=-28*intro**3;bike.updateMatrixWorld();
const flash=window.flash||0;rim.intensity=2+flash*10;sun.intensity=.8+flash*2;
rim.color.copy(paint.color);rim.position.set(Math.cos(time)*9,3,Math.sin(time)*9);
smoke.forEach(s=>{const u=s.userData;u.life+=dt*(.25+boost*.35);
if(u.life>1){u.life%=1;s.position.copy(bike.localToWorld(V(-5.4+Math.random(),-3.3+Math.random()*.7,Math.random()*1.6-.8)));u.vx=-1-Math.random()*3;u.vy=Math.random();s.material.color.copy(paint.color).lerp(white,.3)}
s.position.x+=u.vx*dt*(1+boost*2);s.position.y+=u.vy*dt;
s.scale.setScalar(.8+u.life*6);s.material.rotation+=dt*.3;
s.material.opacity=u.vx?Math.sin(Math.PI*u.life)*(.2+boost*.3):0});
streakMat.color.copy(paint.color);streakMat.opacity=Math.min(.7,boost*.6);
streaks.forEach(s=>{s.position.x-=dt*(20+boost*40);if(s.position.x<-25)s.position.x+=50})}

// per section: target x, target y, distance, yaw, pitch, screen side
const shots=[[.2,1,37,-.35,.08,.23],[.6,2.4,29,.35,.12,-.2],[-1.8,-.3,15,-.12,.06,.18],[4.6,.3,18,.6,.04,-.2],[.2,1,36,0,.05,.2]];
const now=shots[0].slice(),word=document.querySelector('.word');
let W=1,Hh=1,step=1,drag=0,last=null;
const stage=document.querySelector('.stage'),first=document.querySelector('section');
const size=()=>{const w=stage.clientWidth,h=stage.clientHeight,tall=first.offsetHeight;if(!w||!h||!tall)return;
W=w;Hh=h;step=tall;renderer.setSize(W,Hh);camera.aspect=W/Hh};size();addEventListener('resize',size);
addEventListener('pointerdown',e=>{if(!e.target.closest('.more,header'))last=e.clientX});
addEventListener('pointermove',e=>{if(last!==null){drag+=(e.clientX-last)*.008;last=e.clientX}});
['pointerup','pointercancel'].forEach(n=>addEventListener(n,()=>last=null));
document.querySelectorAll('.swatches button').forEach((b,_,all)=>b.onclick=()=>{
const col=b.style.getPropertyValue('--c');paint.color.set(col).convertSRGBToLinear();kick=1.4;
document.documentElement.style.setProperty('--paint',col);all.forEach(o=>o.setAttribute('aria-pressed',o===b))});

const root=document.documentElement;
function lighten(){
ratio=Math.min(ratio,1);
if(!root.classList.contains('lite')){root.classList.add('lite');smoke.splice(14).forEach(p=>scene.remove(p));streaks.splice(12).forEach(p=>scene.remove(p))}
renderer.setPixelRatio(ratio);size()}
function govern(){
const now=performance.now();if(!frames)since=now;
if(++frames<45)return;
if((now-since)/(frames-1)>(low?45:26))lighten();
frames=0}
document.addEventListener('visibilitychange',()=>{frames=0});
const clock=new T.Clock();
(function frame(time_){
if(low&&time_-drawn<30){requestAnimationFrame(frame);return}
drawn=time_||0;
const dt=Math.min(clock.getDelta(),.05),p=Math.max(0,Math.min(scrollY/step,shots.length-1)),i=Math.min(Math.floor(p),shots.length-2),f=p-i,e=f*f*(3-2*f),k=calm?1:1-Math.exp(-6*dt);
now.forEach((v,j)=>now[j]+=(shots[i][j]+(shots[i+1][j]-shots[i][j])*e-v)*k);
const [x,y,d,yaw,pitch,side]=now,stacked=W<Hh,dist=d*Math.max(1,(stacked?1:1.6)/camera.aspect);
camera.position.set(x+Math.sin(yaw)*Math.cos(pitch)*dist,y+Math.sin(pitch)*dist,Math.cos(yaw)*Math.cos(pitch)*dist);
camera.position.x+=mx*1.5;camera.position.y-=my;
camera.lookAt(x,y,0);
camera.setViewOffset(W,Hh,stacked?0:-side*W,stacked?Hh*.17:0,W,Hh);
if(last===null)drag*=1-k*.15;
bike.rotation.y=drag;fx(dt,p);
if(!calm){wheels.forEach(w=>w.rotation.z-=dt*(1.6+boost*9))}
if(scrollY<more.offsetTop)renderer.render(scene,camera);
if(wheels.length)govern();
requestAnimationFrame(frame)})();
}catch(err){document.querySelector('.word').textContent='3D unavailable'}
