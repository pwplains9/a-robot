export function initPreloader() {
const root = document.documentElement;
 const overlay = document.querySelector('#axiom-preloader');
 if (!root.classList.contains('is-loading') || !overlay) return;
 const canvas = overlay.querySelector('canvas'), ctx = canvas.getContext('2d');
 const value = document.querySelector('#preloader-value'), phase = document.querySelector('#preloader-phase');
 const line = overlay.querySelector('.preloader-progress-line i');
 let start = performance.now(), progress = 0, ready = 0, heroDone = false, pageDone = false, fontDone = false, exiting = false, lastFrame = start, deadline = 0, frame = 0, width=1,height=1,dpr=1,scale=1,points=[];
 const locks = [document.querySelector('main'),document.querySelector('header')].filter(Boolean);
 locks.forEach(el=>{if(!el.inert){el.inert=true;el.setAttribute('data-preloader-lock','')}});
 const clamp = x => Math.max(0, Math.min(1,x));
 const smooth = (a,b,x) => {const t=clamp((x-a)/(b-a));return t*t*(3-2*t)};
 const mix=(a,b,t)=>a+(b-a)*t;
 const random=n=>{const f=Math.sin(n*127.1+311.7)*43758.5453;return f-Math.floor(f)};
 const polys=[[[-.96,.76],[-.24,-.84],[.04,-.84],[-.57,.76]],[[.15,-.84],[.94,.76],[.53,.76],[-.04,-.39]],[[-.37,.34],[.34,.34],[.49,.65],[-.51,.65]]];
 function inside(x,y,p){let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}return c}
 function resize(){
  if(!ctx)return;
  const r=canvas.getBoundingClientRect();dpr=Math.min(devicePixelRatio||1,1.5);width=Math.max(1,Math.round(r.width*dpr));height=Math.max(1,Math.round(r.height*dpr));canvas.width=width;canvas.height=height;scale=Math.min(width,height)*.30;
  const n=innerWidth<600?1500:2700,targets=[];const step=innerWidth<600?.027:.020;
  for(let y=-.84;y<=.77;y+=step)for(let x=-.97;x<=.95;x+=step)if(polys.some(p=>inside(x,y,p)))targets.push([x,y]);
  targets.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
  points=Array.from({length:n},(_,i)=>{const r=random(i+5),angle=random(i+91)*Math.PI*2,rad=.48+random(i+172)*1.14;return {x:Math.cos(angle)*rad,y:Math.sin(angle)*rad*.83,depth:random(i+17),r,angle,rad,delay:random(i+233)*.20}}).sort((a,b)=>a.x-b.x);
  points.forEach((p,i)=>{const q=targets[Math.min(targets.length-1,Math.floor(i/n*targets.length))];p.tx=q[0];p.ty=q[1]});
 }
 function draw(t,elapsed){
  if(!ctx||!points.length)return;
  ctx.clearRect(0,0,width,height);
  const cx=width/2,cy=height/2,formation=smooth(.15,.96,progress),orbit=(1-formation)*elapsed*.00055;
  const c=Math.cos(orbit),s=Math.sin(orbit);
  const bins=[[],[],[],[],[]];
  for(const p of points){
   const k=smooth(p.delay*.65,.87+p.delay*.55,formation),scatter=Math.sin(k*Math.PI)*.27;
   const x=p.x*c-p.y*s,y=p.x*s+p.y*c;
   const px=cx+(mix(x,p.tx,k)+Math.cos(p.angle*3+t*.001)*scatter)*scale;
   const py=cy+(mix(y,p.ty,k)+Math.sin(p.angle*4+t*.001)*scatter)*scale;
   const sz=dpr*(.85+p.r*.85+.24*k);
   const hot=Math.abs(p.tx-(-1.1+formation*2.2))<.045&&p.r>.48;
   const index=hot?4:Math.min(3,Math.floor((.2+p.depth*.5+k*.28)*4));
   bins[index].push(px,py,sz);
  }
  const colors=['#343b35','#6c756a','#aeb6aa','#eef0e8','#e26036'];
  bins.forEach((b,i)=>{ctx.fillStyle=colors[i];ctx.beginPath();for(let j=0;j<b.length;j+=3)ctx.rect(b[j],b[j+1],b[j+2],b[j+2]);ctx.fill()});
  const dot=smooth(.77,.99,progress);if(dot>0){ctx.fillStyle='#e26036';ctx.globalAlpha=dot;ctx.beginPath();ctx.arc(cx+.035*scale,cy+.12*scale,scale*.041,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1}
 }
 function unlock(){clearTimeout(window.axiomLoadTimeout);locks.forEach(el=>{if(el.hasAttribute('data-preloader-lock')){el.inert=false;el.removeAttribute('data-preloader-lock')}});window.smoothScroll?.start()}
 function finish(){
  if(exiting)return;exiting=true;cancelAnimationFrame(frame);clearTimeout(deadline);clearTimeout(window.axiomLoadTimeout);
  progress=1;value.textContent='100';line.style.transform='scaleX(1)';phase.textContent='Ready';draw(performance.now(),performance.now()-start);
  setTimeout(()=>{
   root.classList.remove('is-loading');root.classList.add('is-revealing');unlock();
   const complete=()=>{root.classList.remove('is-revealing');overlay.remove();removeEventListener('resize',resize);removeEventListener('keydown',skip)};
   overlay.addEventListener('transitionend',e=>{if(e.target===overlay&&e.propertyName==='transform')complete()},{once:true});
   setTimeout(complete,1150);
  },160);
 }
 function skip(e){if(e.key==='Escape')finish()}
 function tick(t){
  if(exiting||!root.classList.contains('is-loading')){unlock();return}
  const elapsed=t-start;
  const canvasReady=document.querySelector('.intro-sticky')?.classList.contains('canvas-ready');
  ready=.12+(pageDone?.23:0)+(heroDone?.45:0)+(fontDone?.08:0)+(canvasReady?.12:0);
  const timed=elapsed>5700,all=pageDone&&heroDone&&fontDone&&canvasReady;
  const cap=all||timed?1:Math.min(.94,ready);
  const goal=Math.min(cap,Math.max(.025,elapsed/2050));
  const dt=Math.min(1000,t-lastFrame);lastFrame=t;
  progress=mix(progress,goal,1-Math.exp(-dt/135));
  if(goal===1&&progress>.985)progress=1;
  const number=Math.floor(progress*100);
  value.textContent=String(number).padStart(2,'0');line.style.transform='scaleX('+progress+')';
  const next=progress<.28?'Initializing':progress<.66?'Loading assets':'Assembling experience';
  if(phase.textContent!==next)phase.textContent=next;
  draw(t,elapsed);
  if(progress>=1&&elapsed>2050){finish();return}
  frame=requestAnimationFrame(tick);
 }
 const hero=new Image();hero.src='/hero.png';
 if(hero.decode)hero.decode().catch(()=>{}).finally(()=>{heroDone=true});else{hero.onload=hero.onerror=()=>{heroDone=true};if(hero.complete)heroDone=true}
 const domReady=()=>{pageDone=true;window.smoothScroll?.stop()};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',domReady,{once:true});else {document.addEventListener('DOMContentLoaded',domReady,{once:true});if(document.readyState==='complete')domReady()}
 if(document.fonts?.ready)document.fonts.ready.then(()=>fontDone=true,()=>fontDone=true);else fontDone=true;
 addEventListener('resize',resize,{passive:true});addEventListener('keydown',skip);resize();deadline=setTimeout(finish,6500);frame=requestAnimationFrame(tick);
}
