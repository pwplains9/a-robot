export function initAssembly() {
const track=document.querySelector('.assembly-track'),canvas=document.querySelector('#assembly-canvas'),ctx=canvas.getContext('2d');
 if(!ctx||!track)return;
 const steps=[...track.querySelectorAll('.assembly-step')],bars=[...track.querySelectorAll('.assembly-timeline i')],name=track.querySelector('#assembly-stage-name'),counter=track.querySelector('#assembly-count');
 const labels=['Fragment','Connection','Coherence'],reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const clamp=x=>Math.min(1,Math.max(0,x)),ease=(a,b,x)=>{let v=clamp((x-a)/(b-a));return v*v*(3-2*v)},mix=(a,b,t)=>a+(b-a)*t;
 const rand=n=>{let r=Math.sin(n*127.1+311.7)*43758.5453;return r-Math.floor(r)};
 let W=1,H=1,D=1,cx=0,cy=0,S=1,shapes=[],seeds=[],last=0,mx=0,my=0,visible=false,dirty=true,previous=-1;
 function build(){
  const r=canvas.getBoundingClientRect(),mobile=innerWidth<=600;
  D=Math.min(devicePixelRatio||1,mobile?1.3:1.5);W=Math.max(1,Math.round(r.width*D));H=Math.max(1,Math.round(r.height*D));canvas.width=W;canvas.height=H;
  cx=W*(reduced?.5:mobile?.5:.70);cy=H*(reduced?.5:mobile?.65:.49);
  S=Math.min(W*(mobile?.44:reduced?.38:.29),H*(mobile?.24:.39));
  const nu=mobile?112:184,nv=mobile?36:56;shapes=[];seeds=[];
  for(let n=0;n<nu*nv;n++)seeds.push([rand(n+7),rand(n+37),rand(n+727)]);
  for(let part=0;part<3;part++){
   const points=[];
   for(let u=0;u<nu;u++)for(let v=0;v<nv;v++){
    const a=u/(nu-1),b=v/(nv-1),theta=a*Math.PI*2;let x,y,z;
    if(part===0){const w=(b-.5)*.72,rr=.77+w*Math.cos(theta*1.5);x=rr*Math.cos(theta);y=rr*Math.sin(theta);z=w*Math.sin(theta*1.5)+.12*Math.sin(3*theta)}
    else if(part===1){const band=Math.min(2,Math.floor(b*3)),w=(b*3-band-.5)*.32,angle=a*Math.PI*4.6+band*Math.PI*2/3,rr=.54+.1*Math.sin(a*Math.PI*2)+w*Math.cos(angle*.6);x=rr*Math.cos(angle);y=(a-.5)*2.04+w*Math.sin(angle);z=rr*Math.sin(angle)+w}
    else{const phi=b*Math.PI*2,rr=.68+.22*Math.cos(5*theta)+.25*Math.cos(phi);x=rr*Math.cos(theta);y=rr*Math.sin(theta);z=.29*Math.sin(phi)+.21*Math.sin(5*theta)}
    points.push([x,y,z]);
   }
   // Stable spatial ordering: particles keep their identity throughout both morphs.
   points.sort((a,b)=>(Math.round(a[0]*10)-Math.round(b[0]*10))||(a[1]-b[1])||(a[2]-b[2]));
   shapes.push(points);
  }
  dirty=true;
 }
 function frame(t){
  requestAnimationFrame(frame);
  if(!visible||document.hidden||t-last<32||(reduced&&!dirty))return;last=t;dirty=false;
  const scroll=-track.getBoundingClientRect().top,view=innerHeight;
  const starts=steps.map(s=>s.offsetTop),ends=steps.map(s=>s.offsetTop+s.offsetHeight);
  const m1=ease(starts[0]+steps[0].offsetHeight*.52,starts[1]+view*.24,scroll),m2=ease(starts[1]+steps[1].offsetHeight*.52,starts[2]+view*.24,scroll);
  const f=reduced?0:m1+m2,part=Math.min(1,Math.floor(f)),blend=f-part,active=Math.min(2,Math.round(f));
  if(Math.abs(scroll-previous)>.5||previous===-1){previous=scroll;
   steps.forEach((s,i)=>{const p=(scroll-starts[i])/Math.max(1,s.offsetHeight-view),vis=ease(-1.15,-.08,p)*(1-ease(1.04,1.66,p));bars[i].style.setProperty('--assembled',ease(starts[i]-view*.1,ends[i]-view*.3,scroll));const c=s.querySelector('.assembly-copy');c.style.opacity=vis;c.style.transform='translateY('+((1-vis)*22)+'px)'});
   name.textContent=labels[active];counter.textContent='0'+(active+1)+' / 03';
  }
  ctx.clearRect(0,0,W,H);const time=reduced?0:t*.001;
  mx=mix(mx,window.sceneState.mouseX||0,.045);my=mix(my,window.sceneState.mouseY||0,.045);
  const ax=mix([.38,.08,.38][part],[.38,.08,.38][part+1],blend)+Math.sin(time*.32)*.19+my*.13;
  const ay=mix([-.55,-.35,.45][part],[-.55,-.35,.45][part+1],blend)+Math.sin(time*.28)*.26+mx*.15;
  const az=mix([.35,-.4,-.22][part],[.35,-.4,-.22][part+1],blend)+Math.sin(time*.2)*.09;
  const ca=Math.cos(ax),sa=Math.sin(ax),cb=Math.cos(ay),sb=Math.sin(ay),cc=Math.cos(az),sc=Math.sin(az);
  const mid=Math.sin(Math.PI*blend),bins=Array.from({length:12},()=>[]),a=shapes[part],b=shapes[part+1];
  for(let i=0;i<a.length;i++){
   const q=a[i],r=b[i],seed=seeds[i],u=seed[0],v=seed[1],w=seed[2],k=ease(v*.17,.83+v*.17,blend);
   let x=mix(q[0],r[0],k),y=mix(q[1],r[1],k),z=mix(q[2],r[2],k);
   x+=mid*(u-.5)*.27;y+=mid*(w-.5)*.23;z+=mid*Math.sin(v*16)*.27;
   const yy=y*ca-z*sa,zz=y*sa+z*ca,xx=x*cb+zz*sb;z=-x*sb+zz*cb;
   x=xx*cc-yy*sc;y=xx*sc+yy*cc;
   const persp=1/(1-z*.18),px=cx+x*S*persp,py=cy-y*S*persp,sz=D*(.70+u*.81+.32*Math.max(0,z));
   const warm=Math.abs(v-((time*.09+f*.30)%1))<.013&&u>.5,index=warm?11:Math.min(10,Math.floor(clamp(.50+z*.57+u*.30)*10));
   bins[index].push(px,py,sz);
  }
  for(let i=0;i<bins.length;i++){const points=bins[i],tone=Math.round(68+i*16);ctx.fillStyle=i===11?'#f67f4b':'rgb('+Math.round(tone*.94)+','+tone+','+Math.round(tone*.95)+')';ctx.beginPath();for(let j=0;j<points.length;j+=3){let s=points[j+2];ctx.rect(points[j]-s/2,points[j+1]-s/2,s,s)}ctx.fill()}
 }
 build();new ResizeObserver(build).observe(canvas);new IntersectionObserver(es=>{visible=es[0].isIntersecting;dirty=true}).observe(track);requestAnimationFrame(frame);
}
