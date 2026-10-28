const journey=document.querySelector('.scroll-journey');
if(journey){
 const stage=journey.querySelector('.journey-stage'),canvas=journey.querySelector('canvas'),ctx=canvas.getContext('2d');
 const chips=[...journey.querySelectorAll('.journey-chip')],lead=journey.querySelector('.journey-lead'),finish=journey.querySelector('.journey-finish'),progress=journey.querySelector('.journey-progress>span');
 let width=0,height=0,scheduled=false;
 const clamp=(x,min=0,max=1)=>Math.min(max,Math.max(min,x));
 const ease=(x)=>{x=clamp(x);return x*x*(3-2*x);};
 const staticMotion=()=>document.body.classList.contains('motion-paused')||matchMedia('(prefers-reduced-motion: reduce)').matches;
 function drawFunnel(p){
  ctx.clearRect(0,0,width,height);
  const cx=width*.5,holeY=height*(.75-.12*p),maxRadius=width*(.86+.64*p),tube=width<650?18:30;
  const ringPoint=(u,a)=>{
   const radius=tube+maxRadius*Math.pow(u,2.05);
   return [cx+Math.cos(a)*radius,holeY-height*.23*Math.pow(u,1.12)+Math.sin(a)*radius*.25];
  };
  ctx.lineWidth=.7;ctx.strokeStyle=`rgba(214,171,133,${.17+.04*p})`;
  for(let ring=0;ring<=26;ring++){
   const u=ring/26;ctx.beginPath();
   for(let j=0;j<=150;j++){const a=j/150*Math.PI*2;const [x,y]=ringPoint(u,a);if(!j)ctx.moveTo(x,y);else ctx.lineTo(x,y);}
   ctx.stroke();
  }
  for(let line=0;line<38;line++){
   const a=line/38*Math.PI*2+p*.1;ctx.beginPath();
   for(let j=100;j>=0;j--){const [x,y]=ringPoint(j/100,a);if(j===100)ctx.moveTo(x,y);else ctx.lineTo(x,y);}
   ctx.bezierCurveTo(cx+Math.cos(a)*tube*.95,holeY+height*.12,cx+Math.cos(a)*tube*.52,height+70,cx+Math.cos(a)*tube*.5,height+150);ctx.stroke();
  }
  for(let ring=1;ring<11;ring++){
   const y=holeY+ring*height*.045,rx=tube*(1-ring*.045);ctx.beginPath();ctx.ellipse(cx,y,rx,rx*.25,0,0,Math.PI*2);ctx.stroke();
  }
  const glow=ctx.createRadialGradient(cx,holeY,0,cx,holeY,width*.14);glow.addColorStop(0,`rgba(255,142,69,${.035+.09*p})`);glow.addColorStop(1,'rgba(255,142,69,0)');ctx.fillStyle=glow;ctx.fillRect(0,0,width,height);
 }
 function render(){
  scheduled=false;if(!width||!height)return;
  const rect=journey.getBoundingClientRect();
  if(rect.bottom<0||rect.top>innerHeight+100)return;
  const head=innerWidth<=650?72:88;
  let p=clamp((head-rect.top)/Math.max(1,journey.offsetHeight-height));
  if(staticMotion())p=0;
  drawFunnel(p);
  lead.style.opacity=String(1-ease((p-.08)/.3));lead.style.transform=`translateY(${-p*160}px)`;
  chips.forEach((chip,i)=>{
   const travel=clamp((p-.05-i*.012)/.69),a=i/chips.length*Math.PI*2-Math.PI*.5+travel*2.7;
   const radius=Math.pow(1-travel,1.12),rx=width*(width<650?.34:.36),ry=height*.225;
   const x=Math.cos(a)*rx*radius,y=height*(.68-.04*travel)+Math.sin(a)*ry*radius;
   const scale=1-travel*.76,rotation=Math.cos(a)*-26+travel*60;
   chip.style.transform=`translate(-50%,-50%) translate(${x}px,${y}px) rotate(${rotation}deg) scale(${scale})`;
   chip.style.opacity=String(1-ease((travel-.66)/.34));
  });
  const finishProgress=ease((p-.72)/.22);finish.style.opacity=String(finishProgress);finish.style.transform=`translateY(${(1-finishProgress)*32}px)`;finish.classList.toggle('is-visible',finishProgress>.5);finish.inert=finishProgress<=.5;
  progress.style.transform=`scaleX(${p})`;
 }
 function schedule(){if(!scheduled){scheduled=true;requestAnimationFrame(render);}}
 function resize(){const box=stage.getBoundingClientRect();width=box.width;height=box.height;const dpr=Math.min(devicePixelRatio,2);canvas.width=width*dpr;canvas.height=height*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);schedule();}
 new ResizeObserver(resize).observe(stage);addEventListener('scroll',schedule,{passive:true});addEventListener('resize',resize,{passive:true});new MutationObserver(resize).observe(document.body,{attributes:true,attributeFilter:['class']});resize();
}
