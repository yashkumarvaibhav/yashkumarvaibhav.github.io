// A decorative, animated map of services, distributed data and cooperating agents.
(() => {
 const canvas=document.querySelector('#signal-canvas');if(!canvas)return;
 const ctx=canvas.getContext('2d');if(!ctx)return;
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 let w=0,h=0,dpr=1,visible=true,frame=0,last=0,time=0,dirty=true;
 const pointer={x:0,y:0};
 const nodes=[
  {x:.19,y:.29,label:'API GATEWAY',type:'service'},
  {x:.46,y:.18,label:'EVENT BUS',type:'queue'},
  {x:.78,y:.30,label:'SERVICES',type:'service'},
  {x:.83,y:.53,label:'DATA STORES',type:'data'},
  {x:.45,y:.48,label:'ORCHESTRATOR',type:'hub'},
  {x:.18,y:.66,label:'RESEARCH',type:'agent'},
  {x:.48,y:.80,label:'BUILD',type:'agent'},
  {x:.80,y:.73,label:'VERIFY',type:'agent'}
 ];
 const edges=[[0,1,-.12],[1,2,-.12],[0,4,.06],[2,3,-.06],[3,4,-.08],[4,5,.10],[4,6,-.10],[4,7,-.12],[5,6,.09],[6,7,.08],[7,3,.13],[7,4,-.05]];
 const isPaused=()=>reduce.matches||document.body.classList.contains('motion-paused');
 function resize(){const r=canvas.getBoundingClientRect();w=r.width;h=r.height;dpr=Math.min(devicePixelRatio,1.75);canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);dirty=true;}
 function point(n){return{x:n.x*w+pointer.x*9,y:n.y*h+pointer.y*7};}
 function curve(a,b,bend){const dx=b.x-a.x,dy=b.y-a.y;return{x:(a.x+b.x)/2-dy*bend,y:(a.y+b.y)/2+dx*bend};}
 function onCurve(a,c,b,t){const u=1-t;return{x:u*u*a.x+2*u*t*c.x+t*t*b.x,y:u*u*a.y+2*u*t*c.y+t*t*b.y};}
 function path(a,c,b){ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.quadraticCurveTo(c.x,c.y,b.x,b.y);}
 function rounded(x,y,ww,hh,r){ctx.beginPath();ctx.roundRect(x,y,ww,hh,r);}
 function drawNode(n,i){
  const p=point(n),scale=Math.min(w/650,h/680),r=Math.max(15,27*scale),pulse=.5+.5*Math.sin(time*1.6-i*.8);
  const glow=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,r*3.6);glow.addColorStop(0,`rgba(255,147,77,${.08+pulse*.06})`);glow.addColorStop(1,'rgba(255,147,77,0)');ctx.fillStyle=glow;ctx.fillRect(p.x-r*4,p.y-r*4,r*8,r*8);
  ctx.save();ctx.translate(p.x,p.y);ctx.lineWidth=1;ctx.strokeStyle=`rgba(255,170,108,${.4+pulse*.3})`;ctx.fillStyle='#1c1512';
  if(n.type==='agent'||n.type==='hub'){
   const sides=n.type==='hub'?6:5;ctx.beginPath();for(let j=0;j<=sides;j++){const a=j/sides*Math.PI*2-Math.PI/2;ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r);}ctx.fill();ctx.stroke();
   ctx.strokeStyle='#ffb77f';ctx.beginPath();for(let j=0;j<4;j++){const a=j*Math.PI/2+time*.1;ctx.moveTo(Math.cos(a)*r*.45,Math.sin(a)*r*.45);ctx.lineTo(-Math.cos(a)*r*.45,-Math.sin(a)*r*.45);}ctx.stroke();ctx.beginPath();ctx.arc(0,0,3,0,Math.PI*2);ctx.fillStyle='#ffd6b5';ctx.fill();
  }else if(n.type==='data'){
   ctx.beginPath();ctx.ellipse(0,-r*.6,r*.7,r*.25,0,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(-r*.7,-r*.6);ctx.lineTo(-r*.7,r*.5);ctx.ellipse(0,r*.5,r*.7,r*.25,0,Math.PI,0,true);ctx.lineTo(r*.7,-r*.6);ctx.stroke();ctx.beginPath();ctx.ellipse(0,0,r*.7,r*.25,0,0,Math.PI);ctx.stroke();
  }else{
   for(let j=0;j<3;j++){const yy=(j-1)*r*.42;rounded(-r*.7,yy-r*.16,r*1.4,r*.32,3);ctx.fill();ctx.stroke();ctx.fillStyle='#ffad75';ctx.fillRect(-r*.45,yy-1,3,2);ctx.fillStyle='#1c1512';}
  }
  ctx.restore();ctx.textAlign='center';ctx.font=`${Math.max(7.5,9.5*scale)}px 'DM Mono',monospace`;ctx.fillStyle=i===4?'#ffc59a':'#c7a68e';ctx.fillText(n.label,p.x,p.y+r+19*scale);
 }
 function render(now){
  frame=0;if(!visible||document.hidden)return;
  if(!isPaused())time+=Math.min((now-last)/1000,.05);last=now;
  if(dirty||!isPaused()){
   dirty=false;ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);
   const glow=ctx.createRadialGradient(w*.55,h*.48,0,w*.55,h*.48,w*.5);glow.addColorStop(0,'rgba(154,70,25,.12)');glow.addColorStop(1,'rgba(154,70,25,0)');ctx.fillStyle=glow;ctx.fillRect(0,0,w,h);
   // Fine points in perspective give the service and agent layers a shared field.
   ctx.fillStyle='#dba77d';for(let i=0;i<70;i++){const xx=((i*73)%661)/661*w,yy=((i*127)%733)/733*h;ctx.globalAlpha=.08+(i%4)*.025;ctx.fillRect(xx,yy,1,1);}ctx.globalAlpha=1;
   edges.forEach(([from,to,bend],i)=>{
    const a=point(nodes[from]),b=point(nodes[to]),c=curve(a,b,bend);path(a,c,b);ctx.strokeStyle=i<5?'#ba754642':'#ff9b5738';ctx.lineWidth=1;ctx.stroke();
    const u=(time*(i<5?.18:.13)+i*.173)%1;
    for(let j=0;j<8;j++){const v=(u-j*.009+1)%1,p=onCurve(a,c,b,v);ctx.beginPath();ctx.arc(p.x,p.y,j===0?2.3:1.3,0,Math.PI*2);ctx.fillStyle=`rgba(255,${j===0?'210,171':'156,87'},${(1-j/8)*.85})`;ctx.fill();}
   });
   nodes.forEach(drawNode);
  }
  if(!isPaused())frame=requestAnimationFrame(render);
 }
 function start(){if(!frame){last=performance.now();frame=requestAnimationFrame(render);}}
 new ResizeObserver(()=>{resize();start();}).observe(canvas);
 new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)start();else{cancelAnimationFrame(frame);frame=0;}}).observe(canvas);
 canvas.parentElement.addEventListener('pointermove',event=>{const r=canvas.getBoundingClientRect();pointer.x=(event.clientX-r.left)/Math.max(1,w)-.5;pointer.y=(event.clientY-r.top)/Math.max(1,h)-.5;dirty=true;start();},{passive:true});
 new MutationObserver(()=>{dirty=true;start();}).observe(document.body,{attributes:true,attributeFilter:['class']});
 reduce.addEventListener('change',()=>{dirty=true;start();});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)start();});
 resize();start();
})();
