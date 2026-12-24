import Lenis from 'lenis'

export function initAppExperience() {
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s)), clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)), smooth=(a,b,x)=>{let t=clamp((x-a)/(b-a));return t*t*(3-2*t)}, lerp=(a,b,t)=>a+(b-a)*t;
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const intro=$('.intro-track'), arch=$('.architecture-track'), wave=$('.wave-track');
window.sceneState={intro:0,arch:0,wave:0,mode:0,pauseWave:reduced,reduced,mouseX:0,mouseY:0};
const state=window.sceneState, rectProgress=el=>clamp(-el.getBoundingClientRect().top/Math.max(1,el.offsetHeight-innerHeight));
let lastScroll=-1,scrollRAF=false,lastIntro=-1,lastWave=-1;
const observer=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.12});$$('.reveal').forEach(el=>observer.observe(el));
function update(){scrollRAF=false;let p=state.intro=rectProgress(intro), ap=state.arch=rectProgress(arch), wp=state.wave=rectProgress(wave), y=scrollY,h=innerHeight;
let theme='dark';$$('section[data-theme]').forEach(s=>{let r=s.getBoundingClientRect();if(r.top<50&&r.bottom>50)theme=s.dataset.theme});if(intro.getBoundingClientRect().bottom>55&&p>.80)theme='light';$('#header').classList.toggle('light',theme==='light');
$('#scroll-progress').style.width=(y/Math.max(1,document.documentElement.scrollHeight-h)*100)+'%';
if(!reduced){
if(Math.abs(p-lastIntro)>.00005){lastIntro=p;let photo=1-smooth(.09,.32,p), text=1-smooth(.04,.18,p), paper=smooth(.72,.87,p), logo=smooth(.89,.975,p);
$('.hero-photo').style.opacity=photo;$('.hero-shade').style.opacity=photo;
$('.hero-text').style.opacity=text;$('.hero-text').style.transform='translateY('+(-75*(1-text))+'px)';$('.journey-link').style.pointerEvents=text>.2?'auto':'none';$('.photo-caption').style.opacity=photo;
$('.intro-bg').style.opacity=paper;$('.intro-sticky').classList.toggle('on-paper',paper>.58);$('.narrative-one').style.opacity=smooth(.17,.29,p)*(1-smooth(.43,.50,p));$('.narrative-two').style.opacity=smooth(.47,.54,p)*(1-smooth(.65,.72,p));$('.logo-scene').style.opacity=logo;$('#intro-stage').textContent=p<.25?'FORM':p<.43?'SIGNAL':p<.67?'RELIEF':p<.89?'ASSEMBLY':'IDENTITY';}

$$('.morph-title').forEach(el=>{let r=el.getBoundingClientRect();if(r.bottom<0||r.top>h)return;let v=clamp((h*.88-r.top)/(h*.65)),k=Math.sin(v*Math.PI);el.style.setProperty('--slice',(k*(Math.sin(v*11)*18))+'px');el.style.setProperty('--blur',(k*.7)+'px');el.style.setProperty('--band',(-28+v*57)+'%');el.style.setProperty('--bandopacity',String(.3+.65*k))});
if(Math.abs(wp-lastWave)>.00005){lastWave=wp;let k=smooth(.30,.70,wp);const wm=$('.wave-messages');wm.style.setProperty('--wave-mix',k);wm.style.setProperty('--wave-out',1-smooth(0,.49,k));wm.style.setProperty('--wave-in',smooth(.51,1,k));wm.children[0].setAttribute('aria-hidden',String(k>.5));wm.children[1].setAttribute('aria-hidden',String(k<=.5))}
updateDot(y,h);
}else{$$('.dot-anchor').forEach(x=>x.style.setProperty('--anchor-opacity','1'))}
lastScroll=y}
function updateDot(y,h){const d=$('#travel-dot'),anchors=$$('.principle .dot-anchor'),p=state.intro,lr=$('#logo-object').getBoundingClientRect(),ir=intro.getBoundingClientRect(),ls=Math.min(lr.width,lr.height)*.43,logoX=lr.left+lr.width*.5+.035*ls,logoY=lr.top+lr.height*.5+.12*ls,exit=ir.bottom+y-h,anchorY=exit+h*.5-h*.04+.12*ls;const points=anchors.map(a=>{let r=a.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2+y,size:Math.max(11,r.width*.68)}});let scrollCenter=y+h*.53,end=points[2].y+h*.75;
$('#dot4').style.setProperty('--anchor-opacity','1');anchors.forEach(x=>x.style.setProperty('--anchor-opacity','0'));
let pos,size,alpha=1;
if(p<.93&&y<=exit){d.style.opacity=0;return}
if(y<=exit){pos={x:logoX,y:logoY+y};size=ls*.084;alpha=smooth(.93,.985,p)}
else if(scrollCenter>end){d.style.opacity=0;anchors[2].style.setProperty('--anchor-opacity','1');return}
else {let a={x:logoX,y:anchorY,size:ls*.084},b=points[0],t=smooth(anchorY,b.y,scrollCenter);pos={x:lerp(a.x,b.x,t),y:lerp(a.y,b.y,t)};size=lerp(a.size,b.size,t);
for(let i=0;i<points.length-1;i++){let a=points[i],b=points[i+1],t=smooth(a.y+(b.y-a.y)*.18,b.y-(b.y-a.y)*.18,scrollCenter);if(scrollCenter>=a.y){pos={x:lerp(a.x,b.x,t),y:lerp(a.y,b.y,t)};size=lerp(a.size,b.size,t)}}}
d.style.opacity=String(alpha);d.style.width=d.style.height=size+'px';d.style.transform='translate3d('+(pos.x-size/2)+'px,'+(pos.y-y-size/2)+'px,0)';}

addEventListener('scroll',()=>{if(!scrollRAF){requestAnimationFrame(update);scrollRAF=true}},{passive:true});addEventListener('resize',update);update();
const menu=$('.menu'),mobileNav=$('#mobile-nav'),menuLinks=$$('#mobile-nav a');
function setMenu(open,restore=true){
 if(open===document.body.classList.contains('menu-open'))return;
 document.body.classList.toggle('menu-open',open);menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');menu.querySelector('.menu-label').textContent=open?'Close':'Menu';
 mobileNav.inert=!open;$('#home').inert=open;mobileNav.setAttribute('aria-hidden',String(!open));if(open){window.smoothScroll?.stop();menuLinks[0].focus({preventScroll:true})}else{window.smoothScroll?.start();if(restore)menu.focus({preventScroll:true})}
}
menu.addEventListener('click',()=>setMenu(menu.getAttribute('aria-expanded')!=='true'));
menuLinks.forEach(a=>a.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();const dest=$(a.hash);setMenu(false,false);if(window.smoothScroll)window.smoothScroll.scrollTo(dest,{offset:0,duration:1.3});else dest.scrollIntoView({behavior:reduced?'instant':'smooth'});history.replaceState(null,'',a.hash)}));
addEventListener('keydown',e=>{if(menu.getAttribute('aria-expanded')!=='true')return;if(e.key==='Escape')setMenu(false);if(e.key==='Tab'){const items=[menu,...menuLinks],i=items.indexOf(document.activeElement);if(e.shiftKey&&i===0){e.preventDefault();items.at(-1).focus()}else if(!e.shiftKey&&i===items.length-1){e.preventDefault();menu.focus()}}});
addEventListener('resize',()=>{if(innerWidth>850)setMenu(false,false)});
$$('.accordion button').forEach(b=>b.addEventListener('click',()=>{let open=b.getAttribute('aria-expanded')==='true';$$('.accordion button').forEach(x=>{x.setAttribute('aria-expanded','false');x.querySelector('b').textContent='+';x.nextElementSibling.classList.remove('open')});if(!open){b.setAttribute('aria-expanded','true');b.querySelector('b').textContent='−';b.nextElementSibling.classList.add('open')}}));
$('#wave-toggle').addEventListener('click',()=>{state.pauseWave=!state.pauseWave;$('#wave-toggle').setAttribute('aria-pressed',String(state.pauseWave));$('#wave-toggle').textContent=state.pauseWave?'Resume motion':'Pause motion'});
addEventListener('pointermove',e=>{state.mouseX=e.clientX/innerWidth*2-1;state.mouseY=e.clientY/innerHeight*2-1},{passive:true});

// Use Lenis' native scroll position so sticky scenes and scroll progress stay aligned.
if(!reduced && typeof Lenis==='function'){
 const lenis=new Lenis({lerp:.085,smoothWheel:true,anchors:{offset:0},syncTouch:false,autoRaf:true});
 window.smoothScroll=lenis;lenis.on('scroll',()=>{if(!scrollRAF){scrollRAF=true;requestAnimationFrame(update)}});
 document.documentElement.classList.add('smooth-active');
}
const optic=$('#optical-study'), opticButton=$('#optical-toggle'), track=$('.research-track'), researchStates=$$('.research-state'),researchButtons=$$('.research-controls button'),researchSecond=$('.research-feature.reverse');
const captions=['Representation / optical layers','Reasoning / connected structures','Adaptation / flexible forms'];
const researchImages=$$('.research-visual');
let researchMode=-1,lastResearch=-1,lastStatement=-1,lastSecond=-1;
function setResearch(p){
 const v=clamp(p)*2, m=Math.round(v);
 if(m!==researchMode){researchMode=m;optic.dataset.mode=m;$('#optical-caption').textContent=captions[m];researchButtons.forEach((x,i)=>x.setAttribute('aria-pressed',String(i===m)))}
 researchImages.forEach((img,i)=>{const alpha=i===0?1:smooth(i-1+.20,i-1+.80,v);img.style.opacity=alpha;optic.style.setProperty('--image-'+i,alpha);img.setAttribute('aria-hidden',String(i!==m));});
 researchStates.forEach((s,i)=>{let d=v-i,alpha=1-smooth(.11,.5,Math.abs(d));s.style.opacity=alpha;s.style.transform='translate3d(0,'+(d*24)+'px,0)';s.setAttribute('aria-hidden',String(i!==m))});
 optic.style.setProperty('--optic-p',p);track.style.setProperty('--research-p',p);
}
function pointerVars(el,e){let r=el.getBoundingClientRect();el.style.setProperty('--px',clamp((e.clientX-r.left)/r.width)*100+'%');el.style.setProperty('--py',clamp((e.clientY-r.top)/r.height)*100+'%')}
optic.addEventListener('pointermove',e=>{if(optic.classList.contains('inspect'))pointerVars(optic,e)},{passive:true});
opticButton.addEventListener('click',()=>{let active=optic.classList.toggle('inspect');opticButton.setAttribute('aria-pressed',String(active));opticButton.innerHTML=active?'Close detail <span>−</span>':'Inspect detail <span>+</span>'});
researchButtons.forEach(b=>b.addEventListener('click',()=>{let i=+b.dataset.optic;if(reduced){setResearch(i/2);return}let y=scrollY+track.getBoundingClientRect().top+(track.offsetHeight-innerHeight)*i/2;if(window.smoothScroll)window.smoothScroll.scrollTo(y,{duration:1.05});else window.scrollTo({top:y,behavior:'smooth'})}));
const statement=$('.statement'),signalButton=$('#signal-toggle'),signal=$('.statement-signal');let pointerPending=false,point=null,pointerActive=false;
function placeSignal(x,y){signal.style.transform='translate3d('+x+'px,'+y+'px,0) translate(-50%,-50%)'}
statement.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;pointerActive=true;point=[e.clientX,e.clientY];if(!pointerPending){pointerPending=true;requestAnimationFrame(()=>{pointerPending=false;const r=statement.getBoundingClientRect();if(pointerActive)placeSignal(point[0]-r.left,point[1]-r.top)})}},{passive:true});
statement.addEventListener('pointerleave',()=>{pointerActive=false;placeSignal(statement.clientWidth*.72,statement.clientHeight*.48)});
signalButton.addEventListener('click',()=>{let active=statement.classList.toggle('signal-active');signalButton.setAttribute('aria-pressed',String(active));signalButton.lastElementChild.textContent=active?'Hide the signal':'Reveal the signal';if(!pointerActive)placeSignal(statement.clientWidth*.72,statement.clientHeight*.48)});
function updateScenes(){
 const h=innerHeight,tr=track.getBoundingClientRect(),sr=statement.getBoundingClientRect(),rr=researchSecond.getBoundingClientRect();
 if(!reduced){
  const p=clamp(-tr.top/Math.max(1,tr.height-h));if(Math.abs(p-lastResearch)>.0001){lastResearch=p;setResearch(p)}
  const second=clamp((h-rr.top)/(h*.8));if(Math.abs(second-lastSecond)>.001){lastSecond=second;researchSecond.style.setProperty('--second-p',smooth(0,1,second))}
  const sp=clamp((h-sr.top)/(h+sr.height));if(Math.abs(sp-lastStatement)>.001){lastStatement=sp;statement.style.setProperty('--statement-p',sp);statement.style.setProperty('--line-one',smooth(.04,.32,sp));statement.style.setProperty('--line-two',smooth(.10,.42,sp));statement.style.setProperty('--statement-body',smooth(.22,.52,sp));if(!pointerActive&&sr.bottom>0&&sr.top<h)placeSignal(statement.clientWidth*(.52+sp*.35),statement.clientHeight*.48)}
 }
}
let sceneRAF=false;function scheduleScenes(){if(!sceneRAF){sceneRAF=true;requestAnimationFrame(()=>{sceneRAF=false;updateScenes()})}}
addEventListener('scroll',scheduleScenes,{passive:true});addEventListener('resize',scheduleScenes);window.smoothScroll?.on('scroll',scheduleScenes);setResearch(0);updateScenes();

}
