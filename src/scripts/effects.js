const select=s=>document.querySelector(s), topWave=select('#top'),bottomWave=select('#bottom'),tile=select('.tile'),motion=select('#motion');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
motion.hidden=false;
let paused = reduced.matches, frame = 0, last = 0, t = 0, cursor = 0, aim = 0;
// Some browsers disable session storage for local files.
try { paused ||= sessionStorage.getItem('fc-paused') === 'yes'; } catch {}
const fit=()=> {
 const r=(select('.emblem') || select('.model')).getBoundingClientRect();
 topWave.style.top=(r.top+scrollY+r.height*.5-topWave.clientHeight*.5)+'px';
 for (const canvas of [topWave,bottomWave]){
   const d=Math.min(devicePixelRatio,1.8);
   canvas.width=Math.round(canvas.clientWidth*d);canvas.height=Math.round(canvas.clientHeight*d);
   canvas.getContext('2d').setTransform(d,0,0,d,0,0);
 }
 draw();
};
function wave(canvas,foot){
 const ctx=canvas.getContext('2d'),w=canvas.clientWidth,h=canvas.clientHeight;
 const cols=Math.ceil(w/(w<600?5:7)),rows=foot?22:38;
 ctx.clearRect(0,0,w,h);
 const haze=ctx.createRadialGradient(w/2,h*.55,0,w/2,h*.55,w*.56);
 haze.addColorStop(0,'rgba(0,112,255,.16)');haze.addColorStop(1,'rgba(0,100,255,0)');
 ctx.fillStyle=haze;ctx.fillRect(0,0,w,h);
 ctx.globalCompositeOperation='lighter';
 for(let j=0;j<rows;j++){
   const k=j/(rows-1),z=1/(1.46-.61*k),p=t*.52+(foot?2.45:0);
   ctx.beginPath();
   for(let i=-Math.ceil(cols*.8);i<=Math.ceil(cols*.8);i++){
     const x=i/cols,u=x*z;
     if(Math.abs(u)>.51)continue;
     const a=6.9*x+p+1.6*k;
     const y=foot?.75+.19*Math.cos(a)+.42*(k-.5)+.09*Math.sin(x*11+p*.7+k*2):
      .47+.134*Math.sin(a)+.098*Math.sin(x*9.5-1.6*p-k*2.9)+.28*(k-.5)+.07*Math.sin(13*x+p+k*1.1);
     const X=(u+.5)*w+cursor*10*(k-.3),Y=h*y;
     const size=(.6+k*.85)*(.82+.25*Math.cos(8*x-p))*(w<600?.76:1);
     ctx.moveTo(X+size,Y);ctx.arc(X,Y,size,0,6.284);
   }
   ctx.fillStyle='rgba('+(18+k*30)+','+(118+k*92)+',255,'+(.22+.53*k)+')';ctx.fill();
 }
 ctx.globalCompositeOperation='source-over';
}
function draw(){
 wave(topWave,false);wave(bottomWave,true);
 tile?.style.setProperty('--ry',(-14+5*Math.sin(t*.71)+cursor*10)+'deg');
 tile?.style.setProperty('--rx',(-8+4*Math.sin(t*.91))+'deg');
}
function animate(now){
 if(paused)return;
 if(now-last>32){t+=Math.min(.06,(now-last)/1000);last=now;cursor+=(aim-cursor)*.08;draw()}
 frame=requestAnimationFrame(animate)
}
function playback(){
 cancelAnimationFrame(frame);
 document.documentElement.classList.toggle('paused',paused);
 motion.setAttribute('aria-label',paused?'Avvia animazioni':'Pausa animazioni'); motion.title=motion.getAttribute("aria-label");
 motion.querySelector('path').setAttribute('d',paused?'M3 1 15 8 3 15Z':'M3 2h3v12H3zM10 2h3v12h-3z');
 if(!paused)frame=requestAnimationFrame(animate);
}
document.addEventListener('pointermove',e=>{aim=2*e.clientX/innerWidth-1},{passive:true});
motion.onclick = () => {
  paused = !paused;
  playback();
  try { sessionStorage.setItem('fc-paused', paused ? 'yes' : 'no'); } catch {}
};
reduced.onchange=()=>{paused=reduced.matches;playback()};
for (const link of document.querySelectorAll('.glass')){
 function show(e){
  if(paused)return;
  const r=link.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
  link.style.setProperty('--rx',(0.5-y)*10+'deg');link.style.setProperty('--ry',(x-.5)*12+'deg');
  link.style.setProperty('--x',x*100+'%');link.style.setProperty('--y',y*100+'%')
 }
 link.onpointermove=link.onpointerdown=show;
 link.onpointerleave=link.onpointercancel=link.onpointerup=()=>link.removeAttribute('style');
}
new ResizeObserver(fit).observe(document.body);
addEventListener('resize',fit);addEventListener('load',fit);fit();playback();
