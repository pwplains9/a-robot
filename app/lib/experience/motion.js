import { clamp, lerp, smooth } from './math'

export function initMotion() {
const state=window.sceneState, accent='#e26036', polys=[
[[-.96,.76],[-.24,-.84],[.04,-.84],[-.57,.76]],
[[.15,-.84],[.94,.76],[.53,.76],[-.04,-.39]],
[[-.37,.34],[.34,.34],[.49,.65],[-.51,.65]]
];
const random=(n)=>{let v=Math.sin(n*127.1+311.7)*43758.5453123;return v-Math.floor(v)};
const fit=(canvas,maxDpr=1.5)=>{let b=canvas.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,maxDpr),w=Math.max(1,Math.round(b.width*d)),h=Math.max(1,Math.round(b.height*d));if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}return {w,h,d}};
function polygon(ctx,vertices){ctx.beginPath();vertices.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath()}
function inside(x,y,p){let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){let a=p[i],b=p[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}return c}
function markPoint(x,y){return polys.some(p=>inside(x,y,p))}
function drawLogo(canvas,angleX=0,angleY=0,study=false){
const {w,h}=fit(canvas),c=canvas.getContext('2d');c.clearRect(0,0,w,h);let scale=Math.min(w,h)*(study?.33:.43),cx=w/2,cy=h*(study?.45:.5);let ax=angleX*.24,ay=angleY*.24,cos=Math.cos(ay),sin=Math.sin(ay);function project(x,y,z){let xx=x*cos+z*sin,zz=-x*sin+z*cos,yy=y*Math.cos(ax)-zz*Math.sin(ax),dep=y*Math.sin(ax)+zz*Math.cos(ax);let k=1/(1-dep*.18);return [cx+xx*scale*k,cy+yy*scale*k]}
const depth=.095,shadow=study?.10:.15;c.save();c.translate(scale*.035,scale*.10);c.filter='blur('+Math.round(scale*.045)+'px)';c.fillStyle='rgba(0,0,0,'+shadow+')';polys.forEach(p=>{polygon(c,p.map(v=>project(v[0],v[1],-depth)));c.fill()});c.restore();
let faces=[];polys.forEach(p=>{for(let i=0;i<p.length;i++){let a=p[i],b=p[(i+1)%p.length];let v=[project(a[0],a[1],0),project(b[0],b[1],0),project(b[0],b[1],-depth),project(a[0],a[1],-depth)];v[2][0]+=scale*.065;v[2][1]+=scale*.08;v[3][0]+=scale*.065;v[3][1]+=scale*.08;faces.push({v,shade:i%2?'#171b19':'#4b504c'})}});
faces.forEach(f=>{polygon(c,f.v);c.fillStyle=f.shade;c.fill()});
const grad=c.createLinearGradient(cx-scale+angleY*scale*.38,cy-scale,cx+scale+angleY*scale*.38,cy+scale);grad.addColorStop(0,'#626763');grad.addColorStop(.31,'#171a18');grad.addColorStop(.58,'#3b403c');grad.addColorStop(1,'#111412');for(const p of polys){polygon(c,p.map(v=>project(v[0],v[1],0)));c.fillStyle=grad;c.fill();c.strokeStyle='#282d29';c.lineWidth=.8;c.stroke()}
if(study||state.reduced){let dot=project(.035,.12,.02);c.beginPath();c.arc(dot[0],dot[1],scale*.042,0,Math.PI*2);c.fillStyle=accent;c.fill();}
if(study){c.save();c.strokeStyle='#151a1517';c.lineWidth=1;for(let k=1;k<5;k++){c.beginPath();c.moveTo(w*k/5,0);c.lineTo(w*k/5,h);c.stroke();c.beginPath();c.moveTo(0,h*k/5);c.lineTo(w,h*k/5);c.stroke()}c.restore()}
}
// One photo, registered points, relief projection, then the existing identity.
// Depth is art-directed in image coordinates: architecture planes stay coherent
// as they rotate; the sampled high-frequency texture adds small surface relief.
const heroCanvas=document.querySelector('#particle-scene'), hero=heroCanvas.getContext('2d'), img=new Image(), photoSurface=document.createElement('canvas');
let particles=[],dim={w:0,h:0,d:1},imageReady=false,lastP=-2,cellW=0,cellH=0;
const faces=[
 {poly:[[.69,0],[.661,.233],[.523,.925],[.363,.925],[.54,.35]],z:(x,y)=>.11+.19*y+.035*x,normal:[-.75,-.14,.67]},
 {poly:[[.69,0],[1,.55],[1,.925],[.921,.925],[.661,.233]],z:(x,y)=>.12+.17*y-.32*(x-.66),normal:[.76,-.09,.64]},
 {poly:[[.661,.233],[.681,.425],[.605,.925],[.523,.925]],z:(x,y)=>.06+.14*y,normal:[.76,.13,.62]},
 {poly:[[.681,.425],[.731,.545],[.852,.925],[.824,.925]],z:(x,y)=>-.025+.10*y,normal:[-.58,.13,.80]},
 {poly:[[.728,.536],[.775,.62],[.903,.925],[.883,.925]],z:(x,y)=>-.09+.11*y,normal:[.48,.12,.86]},
 {poly:[[0,.923],[1,.923],[1,1],[0,1]],z:(x,y)=>-.19+(y-.923)*5.5,normal:[0,-.97,.24]}
];
function reliefAt(u,v,lum,detail,gradX,gradY){
 let plane=faces.find(f=>inside(u,v,f.poly)),z=plane?plane.z(u,v):-.24+.055*v+.035*Math.sin(u*7),n=plane?plane.normal:[.02,-.05,1];
 // Make material grain and slab seams read as height, not random scattering.
 const seam=Math.sin(u*37+v*11)*Math.sin(v*29-u*8);
 z+=(detail*.065+seam*.006)*(.45+lum*.55);
 return {z,nx:clamp(n[0]-gradX*.85,-1,1),ny:clamp(n[1]-gradY*.85,-1,1),nz:n[2],front:!!plane,rough:clamp(Math.abs(detail)*6+Math.abs(gradX)*2+Math.abs(gradY)*2)};
}
function buildParticles(){
 if(!imageReady||state.reduced||!hero)return;
 dim=fit(heroCanvas,1.25);const W=dim.w,H=dim.h;
 photoSurface.width=W;photoSurface.height=H;const pc=photoSurface.getContext('2d');
 const k=Math.max(W/img.naturalWidth,H/img.naturalHeight),iw=img.naturalWidth*k,ih=img.naturalHeight*k,focus=innerWidth<=600?.58:.5,ox=(W-iw)*focus,oy=(H-ih)*.5;
 pc.drawImage(img,ox,oy,iw,ih);
 let shade=pc.createLinearGradient(0,0,W*.8,0);shade.addColorStop(0,'#0708088f');shade.addColorStop(1,'#07080800');pc.fillStyle=shade;pc.fillRect(0,0,W,H);
 shade=pc.createLinearGradient(0,H,0,H*.47);shade.addColorStop(0,'#070808c6');shade.addColorStop(1,'#07080800');pc.fillStyle=shade;pc.fillRect(0,0,W,H);
 const budget=innerWidth<=600?29500:69000,step=Math.max(3.0*dim.d,Math.sqrt(W*H/budget)),cols=Math.ceil(W/step),rows=Math.ceil(H/step),sample=document.createElement('canvas');
 cellW=W/cols;cellH=H/rows;sample.width=cols;sample.height=rows;const ctx=sample.getContext('2d',{willReadFrequently:true});ctx.drawImage(photoSurface,0,0,cols,rows);
 const pixels=ctx.getImageData(0,0,cols,rows).data,pts=[],lum=new Float32Array(cols*rows);
 for(let i=0;i<lum.length;i++)lum[i]=(pixels[i*4]*.24+pixels[i*4+1]*.68+pixels[i*4+2]*.08)/255;
 const L=(x,y)=>lum[clamp(y,0,rows-1)*cols+clamp(x,0,cols-1)];
 for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){
  const n=y*cols+x,idx=n*4,l=lum[n],px=(x+.5)*cellW,py=(y+.5)*cellH;
  const local=(L(x-2,y)+L(x+2,y)+L(x,y-2)+L(x,y+2))*.25;
  const relief=reliefAt((px-ox)/iw,(py-oy)/ih,l,l-local,L(x+1,y)-L(x-1,y),L(x,y+1)-L(x,y-1));
  pts.push({x:px,y:py,l,r:random(n),s:random(n+17),u:random(n+87),key:x/cols+.045*Math.sin(y*.17),color:'rgb('+pixels[idx]+','+pixels[idx+1]+','+pixels[idx+2]+')',...relief});
 }
 let logo=document.querySelector('#logo-object').getBoundingClientRect(),cr=heroCanvas.getBoundingClientRect(),cx=(logo.left+logo.width/2-cr.left)*dim.d,cy=(logo.top+logo.height/2-cr.top)*dim.d,scale=Math.min(logo.width,logo.height)*dim.d*.43;
 const targets=[],ts=Math.max(1.65,Math.sqrt(scale*scale*1.05/Math.max(1,pts.length)));
 for(let sy=-.92;sy<.83;sy+=ts/scale)for(let sx=-1;sx<1;sx+=ts/scale)if(markPoint(sx,sy))targets.push({x:cx+sx*scale,y:cy+sy*scale,key:sx+.05*Math.sin(sy*17)});
 pts.sort((a,b)=>a.key-b.key);targets.sort((a,b)=>a.key-b.key);
 for(let i=0;i<pts.length;i++){const q=pts[i],t=targets[Math.min(targets.length-1,Math.floor(i/pts.length*targets.length))];q.tx=t?.x??cx;q.ty=t?.y??cy}
 particles=pts;lastP=-2;drawParticles();document.querySelector('.intro-sticky').classList.add('canvas-ready');
}
function dotSize(q){return Math.min(cellW,cellH)*(.33+.37*Math.pow(q.l,.55))}
const BINS=24,TINTS=8,groups=Array.from({length:BINS*TINTS},()=>[]);
 // A color-only scan: precompute a small palette from neutral silver to muted copper.
 // The scan never changes particle size, position, or baseline illumination.
 const pointPalette=Array.from({length:BINS*TINTS},(_,i)=>{
  const v=(i%BINS)/(BINS-1)*245,t=Math.floor(i/BINS)/(TINTS-1);
  return 'rgb('+Math.round(lerp(v,v*1.02,t))+','+Math.round(lerp(v,v*.64,t))+','+Math.round(lerp(v,v*.48,t))+')';
 });
function drawParticles(){
 const p=state.intro;if(state.reduced||!imageReady||!particles.length||!dim.w||Math.abs(p-lastP)<.00009)return;lastP=p;
 const W=dim.w,H=dim.h;hero.clearRect(0,0,W,H);if(p>=.975)return;
 if(p<=.045){hero.drawImage(photoSurface,0,0);return}
 if(p<.25){
  // Same crop and positions: the actual photograph opens into a regular dot grid.
  const mix=smooth(.17,.25,p);
  if(mix<1){hero.save();hero.beginPath();
   for(const q of particles){const d=smooth(.045+q.u*.034,.19+q.u*.033,p),s=dotSize(q),w=lerp(cellW+.35,s,d),h=lerp(cellH+.35,s,d);hero.rect(q.x-w/2,q.y-h/2,w,h)}
   hero.clip();hero.globalAlpha=1-mix;hero.drawImage(photoSurface,0,0);hero.restore()}
  if(mix>0){hero.globalAlpha=mix;for(const q of particles){const s=dotSize(q);hero.fillStyle=q.color;hero.fillRect(q.x-s/2,q.y-s/2,s,s)}hero.globalAlpha=1}
  return;
 }
 // The photograph is now a point surface in world space. All transforms and
 // the moving directional light are deterministic functions of scroll alone.
 const emerge=smooth(.25,.46,p),turn=smooth(.29,.65,p)*.70,roll=-.045*turn;
 const ay=-.53*turn,ax=.12*turn,cy=Math.cos(ay),sy=Math.sin(ay),cx=Math.cos(ax),sx=Math.sin(ax),cr=Math.cos(roll),sr=Math.sin(roll);
 const morph=smooth(.67,.91,p),paper=smooth(.72,.87,p),vis=1-smooth(.91,.975,p);
 const scan=smooth(.34,.69,p),beam=lerp(-.30,1.30,scan),scanOn=smooth(.33,.40,p)*(1-smooth(.65,.71,p));
 const depthScale=Math.min(W,H)*1.05*.70,scale=1+.20*turn,originX=W*.53,originY=H*.48;
 for(const g of groups)g.length=0;
 for(const q of particles){
  const grain=emerge*(.12+.88*q.rough);
  const x0=q.x-originX+(q.r-.5)*cellW*grain*.82,y0=q.y-originY+(q.s-.5)*cellH*grain*.82,z0=(q.z+(q.u-.5)*.018*q.rough)*depthScale*emerge;
  const xx=x0*cy+z0*sy,az=-x0*sy+z0*cy,yy=y0*cx-az*sx,zz=y0*sx+az*cx;
  const persp=1/(1-zz/(Math.max(W,H)*1.9));
  const px=originX+(xx*cr-yy*sr)*persp*scale+W*.025*turn;
  const py=originY+(xx*sr+yy*cr)*persp*scale-H*.018*turn;
  const scanField=q.x/W+.085*q.y/H+q.z*.10;
  const dd=Math.abs(scanField-beam),tint=scanOn*(1-smooth(.004,.028,dd))*(1-paper);
  const normal=clamp(.5+.42*(-q.nx*.72-q.ny*.24+q.nz*.55),.1,1);
  const relit=clamp(Math.pow(q.l,.71)*(.54+.62*normal)+.10*emerge*(q.front?.7:.25),0,1);
  const bright=clamp(lerp(q.l,relit,emerge)*1.06,0,1);
  const edgeFade=lerp(1,smooth(0,.075,q.x/W),emerge);
  const shade=lerp(bright*edgeFade,.10+q.r*.13,paper);
  const x=lerp(px,q.tx,morph),y=lerp(py,q.ty,morph);
  if(x<-3||x>W+3||y<-3||y>H+3)continue;
  if(q.l<.035&&!q.front&&q.r>1-emerge*.67&&morph<.5)continue;
  const s=dotSize(q)*lerp(1,persp*(1+.13*emerge),emerge)*(1-.22*morph);
  const index=Math.round(clamp(shade)* (BINS-1));
  const tintIndex=Math.round(clamp(tint)*(TINTS-1));
  groups[index+tintIndex*BINS].push(x,y,s);
 }
 hero.globalAlpha=vis;
 for(let i=0;i<groups.length;i++){
  const g=groups[i];if(!g.length)continue;hero.fillStyle=pointPalette[i];
  // Rounded bright pixels and compact background dots. Grouped paths avoid one
  // expensive fill / style change per point.
  if(i%BINS>10&&morph<.85){hero.beginPath();for(let j=0;j<g.length;j+=3){const r=g[j+2]*.53;hero.moveTo(g[j]+r,g[j+1]);hero.arc(g[j],g[j+1],r,0,Math.PI*2)}hero.fill()}
  else for(let j=0;j<g.length;j+=3){const s=g[j+2];hero.fillRect(g[j]-s*.5,g[j+1]-s*.5,s,s)}
 }
 hero.globalAlpha=1;
}
img.onload=()=>{imageReady=true;buildParticles()};img.src='/hero.png';if(img.complete&&img.naturalWidth&&!imageReady){imageReady=true;buildParticles()}
const wave=document.querySelector('#wave'),wc=wave.getContext('2d');let waveT=0,prevT=0,prevWP=-1;
function drawWave(t){let bounds=wave.getBoundingClientRect();if(bounds.bottom<0||bounds.top>innerHeight)return;let {w,h}=fit(wave,1.25);if(!state.pauseWave&&!state.reduced)waveT+=Math.min(40,t-prevT||16)*.00048;prevT=t;let p=state.reduced?1:state.wave;if(state.pauseWave&&p===prevWP&&prevT!==0)return;prevWP=p;wc.clearRect(0,0,w,h);
let order=smooth(.01,.55,p),morph=smooth(.30,.87,p),cols=innerWidth<600?125:210,rows=innerWidth<600?65:100,phase=waveT+p*2.5;
const pulse=-1.14+((waveT*.4+p*.85)%1)*2.28,scrollPulse=-1.15+smooth(.21,.91,p)*2.3;
// Two linked waveforms, with a travelling crest and a warm reflected highlight.
for(let row=0;row<rows;row++){let z=row/(rows-1),persp=.50+z*.94,opacity=Math.sin(Math.PI*clamp(z*.93+.045))*.77,yb=h*(.43+z*.59);
for(let col=0;col<cols;col++){let u=col/(cols-1)*2-1,index=row*cols+col;
let a=Math.sin(u*5.4+z*5.9-phase)*.64+Math.sin(u*8.1-z*7.6+phase*.72)*.23+Math.cos(u*3.1+z*6.5+phase*.5)*.5;
let b=Math.sin(u*3.4-z*5.5-phase)*.75+Math.cos(u*5.7+z*8.2+phase*.7)*.42;
let ridge=lerp(a,b,morph),travel=u+z*.64-.32,glint=Math.exp(-Math.pow((travel-pulse)*7.5,2)),handoff=Math.exp(-Math.pow((travel-scrollPulse)*8,2))*Math.sin(Math.PI*morph),highlight=Math.max(glint*.94,handoff);
let hill=ridge*h*.12*persp+highlight*h*.018*persp,jitter=(1-order)*(random(index+3)-.5)*h*.064;
let x=w*.5+u*w*.82*persp+Math.sin(z*7+phase)*w*.025+jitter*.3,y=yb-hill+jitter;
let light=opacity*(.57+.43*Math.cos(u*1.6)),fade=clamp((y-h*.21)/(h*.21))*clamp((h*1.06-y)/(h*.22)),alpha=light*fade*(.90+.3*highlight),crest=clamp(highlight*1.5),red=lerp(24,226,crest),green=lerp(29,96,crest),blue=lerp(25,54,crest);
wc.fillStyle='rgba('+Math.round(red)+','+Math.round(green)+','+Math.round(blue)+','+clamp(alpha+.55*highlight*fade)+')';
let size=(.9+z*1.5)*(1-.18*(1-order))*(1+highlight*.44);wc.fillRect(x-size*.5,y-size*.5,size,size)
}}}
const logo=document.querySelector('#logo-object'),study=document.querySelector('#identity-study');let last=0,logoX=0,logoY=0;
function frame(t){requestAnimationFrame(frame);if(document.hidden||t-last<29)return;last=t;if(document.querySelector('.intro-track').getBoundingClientRect().bottom>0)drawParticles();if((state.intro>.72||state.reduced)&&document.querySelector('.intro-track').getBoundingClientRect().bottom>0){logoX+=(state.mouseY-logoX)*.06;logoY+=(state.mouseX-logoY)*.06;let alive=smooth(.91,.99,state.intro);drawLogo(logo,state.reduced?0:logoX+Math.sin(t*.0011)*.47*alive,state.reduced?0:logoY+Math.cos(t*.00085)*.82*alive)}drawWave(t);if(study.getBoundingClientRect().top<innerHeight&&study.getBoundingClientRect().bottom>0)drawLogo(study,state.reduced?0:-.12+Math.sin(t*.0012)*.52+state.mouseY*.28,state.reduced?0:.18+Math.cos(t*.0008)*.70+state.mouseX*.48,true)}
addEventListener('resize',()=>{buildParticles();lastP=-2;prevWP=-1});requestAnimationFrame(frame);
}
