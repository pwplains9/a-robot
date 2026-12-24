export function initPreloader() {
 const root=document.documentElement,overlay=document.querySelector('#axiom-preloader');
 if(!overlay||!root.classList.contains('is-loading'))return;
 const canvas=overlay.querySelector('canvas'),ctx=canvas.getContext('2d'),value=document.querySelector('#preloader-value');
 const locks=[document.querySelector('main'),document.querySelector('header')].filter(Boolean);
 locks.forEach(el=>{if(!el.inert){el.inert=true;el.setAttribute('data-preloader-lock','')}});
 const DURATION=3050,HOLD=420,EXIT=1080;
 const clamp=x=>Math.max(0,Math.min(1,x)),mix=(a,b,t)=>a+(b-a)*t;
 const ease=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)};
 const random=n=>{const f=Math.sin(n*127.1+311.7)*43758.5453;return f-Math.floor(f)};
 // The actual three-component AXIOM identity, not a generic font glyph.
 const polys=[[[-.96,.76],[-.24,-.84],[.04,-.84],[-.57,.76]],[[.15,-.84],[.94,.76],[.53,.76],[-.04,-.39]],[[-.37,.34],[.34,.34],[.49,.65],[-.51,.65]]];
 function inside(x,y,p){let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}return c}
 let W=1,H=1,D=1,S=1,points=[],progress=0,lastNumber=-1,start=performance.now(),last=start,frame=0,deadline=0,exiting=false,cleaned=false,pageDone=false,heroDone=false,fontDone=false;
 function resize(){
  if(!ctx)return;
  const r=canvas.getBoundingClientRect();D=Math.min(devicePixelRatio||1,2);W=Math.max(1,Math.round(r.width*D));H=Math.max(1,Math.round(r.height*D));canvas.width=W;canvas.height=H;S=Math.min(W*.31,H*.43);
  const step=innerWidth<600?.038:.030,targets=[];
  for(let row=0,y=-.84;y<=.77;y+=step,row++)for(let x=-.96+(row%2)*step*.5;x<=.95;x+=step)if(polys.some(poly=>inside(x,y,poly)))targets.push([x,y]);
  points=targets.map(([x,y],i)=>{
   // Two coherent incoming streams become the three pieces of the mark.
   const seed=random(i+11),side=x<-.04?-1:1;
   const drift=random(i+47),u=random(i+99);
   const sx=side*(.48+drift*1.04)+x*.16;
   const sy=y*.32+(u-.5)*.46+Math.sin(sx*2.6)*.24;
   const phase=clamp((x+.96)/1.90*.58+(y+.84)/1.60*.42);
   return {x,y,sx,sy,delay:.025+phase*.20+seed*.045,size:mix(.78,1.14,random(i+123)),curve:(random(i+67)-.5)*.28,shade:seed,phase};
  });
  draw();
 }
 function draw(){
  if(!ctx||!points.length)return;
  ctx.clearRect(0,0,W,H);
  const cx=W/2,cy=H/2,formation=progress,bins=[[],[],[],[],[]];
  for(const p of points){
   const k=ease(p.delay,.70+p.delay,formation),bend=Math.sin(k*Math.PI)*p.curve;
   const x=cx+(mix(p.sx,p.x,k)+bend)*S;
   const y=cy+(mix(p.sy,p.y,k)+Math.sin(k*Math.PI)*(.18*Math.sin(p.sx*3.0)+p.curve))*S;
   const scan=mix(-.35,1.36,ease(.48,.98,progress));
   const shine=Math.max(0,1-Math.abs(p.phase-scan)/.12)*ease(.48,.68,progress)*(1-ease(.94,1,progress));
   const r=Math.max(.5,D*(.57+p.size*.29+.15*k+.1*shine));
   const bin=Math.min(4,Math.floor(clamp(mix(.19+p.shade*.35,.75+p.shade*.23,k)+shine*.22)*5));
   bins[bin].push(x,y,r);
  }
  const shades=['#515852','#717b74','#9ba39d','#c8cec8','#eef1eb'];
  bins.forEach((b,i)=>{ctx.beginPath();for(let j=0;j<b.length;j+=3){ctx.moveTo(b[j]+b[j+2],b[j+1]);ctx.arc(b[j],b[j+1],b[j+2],0,Math.PI*2)}ctx.fillStyle=shades[i];ctx.fill()});
  const dot=ease(.91,1,progress);
  if(dot>0){ctx.fillStyle='#e26036';ctx.globalAlpha=dot;ctx.beginPath();ctx.arc(cx+.035*S,cy+.12*S,Math.max(1.8*D,S*.026)*dot,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1}

 }
 function number(n){if(n===lastNumber)return;lastNumber=n;value.textContent=String(n);overlay.setAttribute('aria-valuenow',String(n))}
 function unlock(){clearTimeout(window.axiomLoadTimeout);locks.forEach(el=>{if(el.hasAttribute('data-preloader-lock')){el.inert=false;el.removeAttribute('data-preloader-lock')}});window.smoothScroll?.start()}
 function cleanup(){if(cleaned)return;cleaned=true;root.classList.remove('is-revealing','is-loading');unlock();overlay.remove();removeEventListener('resize',resize);removeEventListener('keydown',skip)}
 function finish(){
  if(exiting)return;exiting=true;cancelAnimationFrame(frame);clearTimeout(deadline);clearTimeout(window.axiomLoadTimeout);
  progress=1;number(100);draw();
  setTimeout(()=>{
   root.classList.add('is-revealing');root.classList.remove('is-loading');
   overlay.addEventListener('transitionend',e=>{if(e.target===overlay&&e.propertyName==='transform')cleanup()});
   setTimeout(cleanup,EXIT+160);
  },HOLD);
 }
 function skip(e){if(e.key==='Escape')finish()}
 function tick(t){
  if(exiting||!root.classList.contains('is-loading')){unlock();return}
  const elapsed=t-start,canvasReady=document.querySelector('.intro-sticky')?.classList.contains('canvas-ready');
  const all=pageDone&&heroDone&&fontDone&&canvasReady;
  const cap=all?1:.12+(pageDone?.21:0)+(heroDone?.43:0)+(fontDone?.07:0)+(canvasReady?.12:0);
  const goal=Math.min(cap,elapsed/DURATION),dt=Math.min(500,t-last);last=t;
  progress=Math.max(progress,mix(progress,goal,1-Math.exp(-dt/140)));
  if(all&&elapsed>=DURATION&&progress>.985){finish();return}
  number(Math.floor(progress*100));draw();frame=requestAnimationFrame(tick);
 }
 const hero=new Image();hero.src='/hero.png';
 if(hero.decode)hero.decode().catch(()=>{}).finally(()=>{heroDone=true});else{hero.onload=hero.onerror=()=>{heroDone=true};if(hero.complete)heroDone=true}
 const domReady=()=>{pageDone=true;if(!exiting)window.smoothScroll?.stop()};
 if(document.readyState==='complete')domReady();else document.addEventListener('DOMContentLoaded',domReady,{once:true});
 if(document.fonts?.ready)document.fonts.ready.then(()=>fontDone=true,()=>fontDone=true);else fontDone=true;
 addEventListener('resize',resize,{passive:true});addEventListener('keydown',skip);
 resize();deadline=setTimeout(finish,7500);frame=requestAnimationFrame(tick);
}
