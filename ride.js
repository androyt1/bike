(()=>{
const section=document.querySelector('.ride'),video=section.querySelector('video');
if(matchMedia('(prefers-reduced-motion: reduce)').matches){
  section.classList.add('still');video.controls=true;video.preload='none';video.src='ride.mp4';return;
}
if(window.quality.saving){section.classList.add('still');return}
const source=window.quality.low||innerWidth<700?'ride-small.mp4':'ride.mp4';
let loaded=false,visible=false,shown=0;
const useDirect=()=>{video.src=source};
function load(){
  if(loaded)return;loaded=true;
  fetch(source).then(r=>{if(!r.ok)throw new Error(r.status);return r.blob()})
    .then(blob=>{video.src=URL.createObjectURL(blob)}).catch(useDirect);
}
video.addEventListener('loadeddata',()=>{const unlock=video.play();if(unlock)unlock.then(()=>video.pause()).catch(()=>{})},{once:true});
function scrub(){
  if(!visible)return;
  const box=section.getBoundingClientRect(),travel=box.height-innerHeight;
  const progress=Math.min(1,Math.max(0,-box.top/travel));
  if(video.duration){
    shown+=(progress*(video.duration-.05)-shown)*.18;
    if(!video.seeking&&Math.abs(video.currentTime-shown)>.03)video.currentTime=shown;
  }
  requestAnimationFrame(scrub);
}
new IntersectionObserver(([entry])=>{if(entry.isIntersecting)load()},{rootMargin:'200% 0px'}).observe(section);
new IntersectionObserver(([entry])=>{const was=visible;visible=entry.isIntersecting;if(visible&&!was)scrub()}).observe(section);
})();
