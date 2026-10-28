(() => {
 const intro=document.querySelector('#cosmic-intro');if(!intro)return;
 const canvas=intro.querySelector('canvas'),ctx=canvas.getContext('2d');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const skip=intro.querySelector('[data-skip-intro]'),pause=intro.querySelector('[data-pause-intro]');
 let active=false,introPaused=false,remaining=3400,segmentStart=0,pauseAt=0,frame=0,timer=0,cleanup=0,startTime=0,w=0,h=0,dpr=1,returnFocus=null,blocked=[];
 let seed=91;const random=()=>{seed=(seed*16807)%2147483647;return(seed-1)/2147483646;};
 const stars=Array.from({length:260},()=>({x:random(),y:random(),r:.3+random()*1.3,a:.15+random()*.65}));
 const dust=Array.from({length:900},(_,i)=>({r:Math.pow(random(),.65),angle:random()*Math.PI*2,arm:i%3,jitter:(random()-.5)*.75,a:.08+random()*.55}));
 function remember(){try{sessionStorage.setItem('ykv-cosmic-intro-v1','seen');}catch{}}
 function finish(){
  if(!active)return;active=false;clearTimeout(timer);cancelAnimationFrame(frame);intro.classList.add('is-leaving');remember();
  blocked.forEach(([el,wasInert])=>{el.inert=wasInert;});blocked=[];document.body.classList.remove('intro-running');
  if(returnFocus?.isConnected)returnFocus.focus({preventScroll:true});
  cleanup=setTimeout(()=>{intro.hidden=true;intro.classList.remove('is-leaving');},500);
 }
 function resize(){w=innerWidth;h=innerHeight;dpr=Math.min(devicePixelRatio,1.5);canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx?.setTransform(dpr,0,0,dpr,0,0);}
 function planet(x,y,r,t,ring){
  const glow=ctx.createRadialGradient(x-r*.25,y-r*.3,r*.2,x,y,r*1.4);glow.addColorStop(0,'#e09251');glow.addColorStop(.42,'#7b411f');glow.addColorStop(.8,'#1c100a');glow.addColorStop(1,'#08060400');ctx.fillStyle=glow;ctx.beginPath();ctx.arc(x,y,r*1.4,0,Math.PI*2);ctx.fill();
  const sphere=ctx.createRadialGradient(x-r*.45,y-r*.5,r*.03,x+r*.2,y+r*.15,r*1.3);sphere.addColorStop(0,'#ffc887');sphere.addColorStop(.22,'#b96d37');sphere.addColorStop(.60,'#643014');sphere.addColorStop(1,'#0d0805');ctx.fillStyle=sphere;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();
  ctx.save();ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.clip();for(let i=0;i<10;i++){ctx.beginPath();ctx.ellipse(x,y-r+i*r*.22,r*1.2,r*.08,-.25,0,Math.PI*2);ctx.strokeStyle=i%2?'#efab6130':'#28120635';ctx.lineWidth=r*.07;ctx.stroke();}ctx.restore();
  if(ring){ctx.save();ctx.translate(x,y);ctx.rotate(-.35);for(let i=0;i<5;i++){ctx.beginPath();ctx.ellipse(0,0,r*(1.5+i*.09),r*(.30+i*.018),0,0,Math.PI*2);ctx.strokeStyle=`rgba(238,157,87,${.3-i*.035})`;ctx.lineWidth=1.6;ctx.stroke();}ctx.restore();}
 }
 function render(now){
  if(!active||introPaused||!ctx)return;
  const elapsed=(now-startTime)/1000,p=Math.min(1,elapsed/3.4);ctx.clearRect(0,0,w,h);ctx.fillStyle='#080604';ctx.fillRect(0,0,w,h);
  const cx=w*.52,cy=h*.55,radius=Math.max(w,h)*.47,zoom=.82+p*.18;
  const nebula=ctx.createRadialGradient(cx,cy,0,cx,cy,radius);nebula.addColorStop(0,'#e27c2e18');nebula.addColorStop(.35,'#9a451b24');nebula.addColorStop(.7,'#51251313');nebula.addColorStop(1,'#08060400');ctx.fillStyle=nebula;ctx.fillRect(0,0,w,h);
  stars.forEach((s,i)=>{const x=cx+(s.x*w-cx)*(1+p*.09),y=cy+(s.y*h-cy)*(1+p*.09);ctx.globalAlpha=s.a*(.8+.2*Math.sin(elapsed+i));ctx.fillStyle=i%5?'#ffe1bf':'#ff995b';ctx.fillRect(x,y,s.r,s.r);});ctx.globalAlpha=1;
  ctx.save();ctx.translate(cx,cy);ctx.rotate(-.25);ctx.scale(zoom,zoom*.42);
  dust.slice(0,w<650?480:900).forEach(s=>{const angle=s.angle*.2+s.r*7+s.arm*Math.PI*2/3+elapsed*.035,r=s.r*radius;const xx=Math.cos(angle+s.jitter)*r,yy=Math.sin(angle+s.jitter)*r;ctx.fillStyle=`rgba(255,${Math.round(126+s.r*60)},${Math.round(57+s.r*62)},${s.a*(1-s.r*.6)})`;ctx.beginPath();ctx.arc(xx,yy,(1.7-s.r)*1.5,0,Math.PI*2);ctx.fill();});
  const core=ctx.createRadialGradient(0,0,0,0,0,radius*.5);core.addColorStop(0,'#ffedc998');core.addColorStop(.12,'#ffb46b60');core.addColorStop(.45,'#ce621d20');core.addColorStop(1,'#7c2b0900');ctx.fillStyle=core;ctx.fillRect(-radius,-radius,radius*2,radius*2);ctx.restore();
  const rr=Math.min(w,h);planet(w*.16+Math.sin(elapsed*.3)*7,h*.76,rr*.095,elapsed,true);planet(w*.83,h*.24+Math.cos(elapsed*.3)*5,rr*.048,elapsed,false);
  frame=requestAnimationFrame(render);
 }
 function play(force=false){
  if(active)return;clearTimeout(cleanup);
  let seen=false;try{seen=sessionStorage.getItem('ykv-cosmic-intro-v1')==='seen';}catch{}
  if(reduced.matches||(!force&&(seen||location.hash)))return;
  returnFocus=force?document.activeElement:null;blocked=[...document.querySelectorAll('body>header,body>main,body>footer,.study-bar,.site-motion')].map(el=>[el,el.inert]);blocked.forEach(([el])=>{el.inert=true;});
  active=true;intro.hidden=false;intro.classList.remove('is-leaving');document.body.classList.add('intro-running');
  // The exit is independent of canvas drawing and asset loading.
  introPaused=false;remaining=3400;intro.classList.remove('is-paused');pause.textContent='Pause intro';pause.setAttribute('aria-pressed','false');segmentStart=performance.now();
  timer=setTimeout(finish,remaining);skip.focus({preventScroll:true});
  try{resize();startTime=performance.now();if(ctx)frame=requestAnimationFrame(render);}catch{finish();}
 }
 pause.addEventListener('click',()=>{
  if(!active)return;introPaused=!introPaused;intro.classList.toggle('is-paused',introPaused);pause.setAttribute('aria-pressed',String(introPaused));pause.textContent=introPaused?'Resume intro':'Pause intro';
  if(introPaused){pauseAt=performance.now();remaining=Math.max(100,remaining-(pauseAt-segmentStart));clearTimeout(timer);cancelAnimationFrame(frame);}
  else{const now=performance.now();startTime+=now-pauseAt;segmentStart=now;timer=setTimeout(finish,remaining);if(ctx)frame=requestAnimationFrame(render);}
 });
 skip.addEventListener('click',finish);intro.addEventListener('keydown',event=>{if(event.key==='Escape'){event.preventDefault();finish();}else if(event.key==='Tab'){if(!event.shiftKey&&document.activeElement===skip){event.preventDefault();pause.focus();}else if(event.shiftKey&&document.activeElement===pause){event.preventDefault();skip.focus();}}});
 document.querySelectorAll('[data-replay-intro]').forEach(button=>button.addEventListener('click',()=>play(true)));
 addEventListener('resize',()=>{if(active)resize();},{passive:true});
 reduced.addEventListener('change',()=>{if(reduced.matches)finish();});
 play();
})();
