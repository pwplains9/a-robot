(()=>{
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
// One photograph surface drives the whole photo -> mosaic -> particle -> logo sequence.
const heroCanvas=document.querySelector('#particle-scene'), hero=heroCanvas.getContext('2d'), img=new Image(), photoSurface=document.createElement('canvas');
let particles=[],dim={w:0,h:0,d:1},imageReady=false,lastP=-2,cellW=0,cellH=0;
function buildParticles(){
if(!imageReady||state.reduced)return;
dim=fit(heroCanvas,1.25);const W=dim.w,H=dim.h;
photoSurface.width=W;photoSurface.height=H;const pc=photoSurface.getContext('2d');
const k=Math.max(W/img.naturalWidth,H/img.naturalHeight),iw=img.naturalWidth*k,ih=img.naturalHeight*k,focus=innerWidth<=600?.58:.5;
pc.drawImage(img,(W-iw)*focus,(H-ih)*.5,iw,ih);
// Bake the same hero shading into the source before sampling any particles.
let shade=pc.createLinearGradient(0,0,W*.8,0);shade.addColorStop(0,'#0708088f');shade.addColorStop(1,'#07080800');pc.fillStyle=shade;pc.fillRect(0,0,W,H);
shade=pc.createLinearGradient(0,H,0,H*.47);shade.addColorStop(0,'#070808c6');shade.addColorStop(1,'#07080800');pc.fillStyle=shade;pc.fillRect(0,0,W,H);
const step=Math.max(3.5,Math.sqrt(W*H/38000)),cols=Math.ceil(W/step),rows=Math.ceil(H/step),sample=document.createElement('canvas');cellW=W/cols;cellH=H/rows;
sample.width=cols;sample.height=rows;let ctx=sample.getContext('2d',{willReadFrequently:true});ctx.drawImage(photoSurface,0,0,cols,rows);
let pixels=ctx.getImageData(0,0,cols,rows).data,pts=[];
for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){
let idx=4*(y*cols+x),r=pixels[idx],g=pixels[idx+1],b=pixels[idx+2],l=(r*.24+g*.68+b*.08)/255,n=y*cols+x;
pts.push({x:(x+.5)*cellW,y:(y+.5)*cellH,l,r:random(n),s:random(n+17),u:random(n+87),key:x/cols+.045*Math.sin(y*.17),color:'rgb('+r+','+g+','+b+')'});
}
let logo=document.querySelector('#logo-object').getBoundingClientRect(),cr=heroCanvas.getBoundingClientRect(),cx=(logo.left+logo.width/2-cr.left)*dim.d,cy=(logo.top+logo.height/2-cr.top)*dim.d,scale=Math.min(logo.width,logo.height)*dim.d*.43;let targets=[];let ts=Math.max(1.65,Math.sqrt(scale*scale*1.05/Math.max(1,pts.length)));for(let sy=-.92;sy<.83;sy+=ts/scale)for(let sx=-1; sx<1;sx+=ts/scale){if(markPoint(sx,sy))targets.push({x:cx+sx*scale,y:cy+sy*scale,key:sx+.05*Math.sin(sy*17)})}
pts.sort((a,b)=>a.key-b.key);targets.sort((a,b)=>a.key-b.key);for(let i=0;i<pts.length;i++){let q=pts[i],t=targets[Math.min(targets.length-1,Math.floor(i/pts.length*targets.length))];q.tx=t?.x??cx;q.ty=t?.y??cy}particles=pts;
lastP=-2;drawParticles();document.querySelector('.intro-sticky').classList.add('canvas-ready');
}
function dotSize(q){return Math.min(2.2,Math.max(1.35,dim.d*2.05))*(.55+q.l*.65)}
function drawParticles(){
const p=state.intro;if(state.reduced||!imageReady||!particles.length||!dim.w||p===lastP)return;lastP=p;
const W=dim.w,H=dim.h;hero.clearRect(0,0,W,H);if(p>=.965)return;
if(p<=.065){hero.drawImage(photoSurface,0,0);return}
if(p<.34){
// Keep every pixel registered to the same grid cell. Open gaps in the photograph,
// shrinking those cells to points without changing crop, scale or framing.
const mix=smooth(.25,.34,p);
if(mix<1){hero.save();hero.beginPath();
for(const q of particles){let dissolve=smooth(.065+q.u*.055,.25+q.u*.025,p),s=dotSize(q),w=lerp(cellW,s,dissolve),h=lerp(cellH,s,dissolve);hero.rect(q.x-w/2,q.y-h/2,w,h)}
hero.clip();hero.globalAlpha=1-mix;hero.drawImage(photoSurface,0,0);hero.restore();}
if(mix>0){hero.globalAlpha=mix;for(const q of particles){let s=dotSize(q);hero.fillStyle=q.color;hero.fillRect(q.x-s/2,q.y-s/2,s,s)}hero.globalAlpha=1}
return;
}
let settle=smooth(.34,.48,p),vis=1-smooth(.84,.965,p),scatter=smooth(.34,.49,p)*(1-smooth(.49,.72,p)),morph=smooth(.42,.84,p),paper=smooth(.58,.77,p),groups=Array.from({length:10},()=>[]);
for(const q of particles){let xx=q.x,yy=q.y;let bend=(q.r-.5)*W*.55*scatter,lift=(q.s-.5)*H*.68*scatter;let swirl=Math.sin((q.y/H)*9+q.u*5+p*11)*H*.055*scatter;let x=lerp(xx,q.tx,morph)+bend*(1-morph*.25)+swirl,y=lerp(yy,q.ty,morph)+lift;
let brightness=lerp(q.l,lerp(.11+q.l*.89,.12+q.r*.2,paper),settle),alpha=vis*lerp(1,lerp(.18+q.l*.82,.75,paper),settle);
if(q.l<.055&&q.r<.79)alpha*=lerp(1,.12,settle*(1-paper));
let s=dotSize(q)*(1-.18*morph);
if(settle<1){let tone=Math.round(brightness*255);hero.fillStyle=settle===0?q.color:'rgb('+tone+','+tone+','+tone+')';hero.globalAlpha=alpha;hero.fillRect(x-s/2,y-s/2,s,s);continue}
let shade=clamp(Math.floor(brightness*9),0,9);if(alpha<.025)continue;groups[shade].push(x,y,alpha,s)}
for(let i=0;i<10;i++){let g=groups[i],brightness=Math.round(i/9*255);hero.fillStyle='rgb('+brightness+','+brightness+','+brightness+')';for(let j=0;j<g.length;j+=4){hero.globalAlpha=g[j+2];let s=g[j+3];hero.fillRect(g[j]-s/2,g[j+1]-s/2,s,s)}}hero.globalAlpha=1;
}
img.onload=()=>{imageReady=true;buildParticles()};img.src='hero.png';if(img.complete&&img.naturalWidth&&!imageReady){imageReady=true;buildParticles()}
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
})();
