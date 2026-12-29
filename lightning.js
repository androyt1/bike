(()=>{
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
const stage=document.querySelector('.stage'),more=document.querySelector('.more');
const canvas=document.createElement('canvas'),g=canvas.getContext('2d');
canvas.style.cssText='width:100%;height:100%';stage.appendChild(canvas);
const DURATION_MS=650,MIN_GAP_MS=1200;
let bolts=[],born=-1e9,next=performance.now()+1500,dirty=false;
const size=()=>{canvas.width=stage.clientWidth;canvas.height=stage.clientHeight};
size();addEventListener('resize',size);

function path(x1,y1,x2,y2,spread){
  if(spread<6)return[[x1,y1],[x2,y2]];
  const mx=(x1+x2)/2+(Math.random()-.5)*spread,my=(y1+y2)/2+(Math.random()-.5)*spread*.4;
  return path(x1,y1,mx,my,spread/2).concat(path(mx,my,x2,y2,spread/2).slice(1));
}
function strike(){
  const now=performance.now();
  if(now-born<MIN_GAP_MS)return;
  const w=canvas.width,h=canvas.height,x=w*(.25+Math.random()*.7),end=x+(Math.random()-.5)*w*.3;
  const main=path(x,-10,end,h*(.55+Math.random()*.25),h*.28);
  const branches=[.3,.55].map(at=>{
    const [bx,by]=main[Math.floor(main.length*at)];
    return path(bx,by,bx+(Math.random()-.5)*w*.3,by+h*.2,h*.12);
  });
  bolts=[{points:main,width:3},...branches.map(points=>({points,width:1.2}))];
  born=now;next=now+3500+Math.random()*4000;
}
function draw(fade){
  const [x]=bolts[0].points[0];
  const sky=g.createRadialGradient(x,0,0,x,0,canvas.height);
  sky.addColorStop(0,`rgba(140,175,255,${.3*fade})`);sky.addColorStop(1,'rgba(140,175,255,0)');
  g.fillStyle=sky;g.fillRect(0,0,canvas.width,canvas.height);
  g.shadowColor='#6f9bff';g.shadowBlur=window.quality.low?0:24;g.lineJoin='round';
  g.strokeStyle=`rgba(232,240,255,${fade})`;
  bolts.forEach(({points,width})=>{
    g.lineWidth=width;g.beginPath();
    points.forEach(([px,py],i)=>i?g.lineTo(px,py):g.moveTo(px,py));
    g.stroke();
  });
  g.shadowBlur=0;
}
(function frame(now){
  const visible=scrollY<more.offsetTop;
  if(visible&&now>next)strike();
  const fade=Math.max(0,1-(now-born)/DURATION_MS)**2;
  window.flash=fade;
  if(dirty)g.clearRect(0,0,canvas.width,canvas.height);
  dirty=visible&&fade>0;
  if(dirty)draw(fade);
  requestAnimationFrame(frame);
})(performance.now());
document.querySelectorAll('.swatches button').forEach(b=>b.addEventListener('click',strike));
})();
